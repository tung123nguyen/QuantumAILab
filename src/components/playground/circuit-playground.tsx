"use client";

import { useMemo, useState } from "react";
import {
  amplitudes,
  formatAngle,
  formatComplex,
  isMultiGate,
  isRotationGate,
  MULTI_GATES,
  ROTATION_GATES,
  simulate,
  SINGLE_GATES,
  type GateType,
  type Op,
} from "@/lib/quantum";
import { PRESETS } from "@/lib/circuit-presets";
import { cn, uid } from "@/lib/utils";

const MIN_QUBITS = 1;
const MAX_QUBITS = 6;
const DEFAULT_ANGLE = Math.PI / 2;
const ANGLE_PRESETS: Array<[string, number]> = [
  ["π/4", Math.PI / 4],
  ["π/2", Math.PI / 2],
  ["π", Math.PI],
  ["3π/2", (3 * Math.PI) / 2],
  ["2π", 2 * Math.PI],
];

const GATE_STYLE: Record<GateType, string> = {
  H: "bg-brand-500/15 text-brand-100 border-brand-400/50",
  X: "bg-cyan-500/15 text-cyan-100 border-cyan-400/50",
  Y: "bg-sky-500/15 text-sky-100 border-sky-400/50",
  Z: "bg-indigo-500/15 text-indigo-100 border-indigo-400/50",
  S: "bg-blue-500/15 text-blue-100 border-blue-400/50",
  T: "bg-teal-500/15 text-teal-100 border-teal-400/50",
  Rx: "bg-cyan-500/15 text-cyan-100 border-cyan-400/50",
  Ry: "bg-sky-500/15 text-sky-100 border-sky-400/50",
  Rz: "bg-indigo-500/15 text-indigo-100 border-indigo-400/50",
  CNOT: "bg-brand-500/15 text-brand-100 border-brand-400/50",
  CZ: "bg-brand-500/15 text-brand-100 border-brand-400/50",
  SWAP: "bg-brand-500/15 text-brand-100 border-brand-400/50",
};

const GATE_DESC: Record<GateType, string> = {
  H: "Hadamard — tạo chồng chập",
  X: "Pauli-X — cổng NOT lượng tử",
  Y: "Pauli-Y",
  Z: "Pauli-Z — đảo pha",
  S: "Pha π/2",
  T: "Pha π/4",
  Rx: "Quay quanh trục X một góc θ",
  Ry: "Quay quanh trục Y một góc θ",
  Rz: "Quay quanh trục Z một góc θ",
  CNOT: "Controlled-NOT (điều khiển → đích)",
  CZ: "Controlled-Z",
  SWAP: "Hoán đổi 2 qubit",
};

type Pending = { column: number; qubit: number } | null;

export function CircuitPlayground() {
  const [numQubits, setNumQubits] = useState(2);
  const [ops, setOps] = useState<Op[]>(() => PRESETS[0].build());
  const [selected, setSelected] = useState<GateType>("H");
  const [pending, setPending] = useState<Pending>(null);
  const [angle, setAngle] = useState(DEFAULT_ANGLE);
  const [selectedOpId, setSelectedOpId] = useState<string | null>(null);

  const selectedOp =
    ops.find((o) => o.id === selectedOpId && isRotationGate(o.type)) ?? null;

  const maxColUsed = ops.reduce((m, o) => Math.max(m, o.column), 0);
  const cols = Math.min(14, Math.max(7, maxColUsed + 3));

  const state = useMemo(() => simulate(numQubits, ops), [numQubits, ops]);
  const amps = useMemo(() => amplitudes(state), [state]);

  function endpointAt(q: number, c: number): Op | undefined {
    return ops.find((o) => o.column === c && o.targets.includes(q));
  }

  function spanAt(q: number, c: number): Op | undefined {
    return ops.find((o) => {
      if (o.column !== c || !isMultiGate(o.type)) return false;
      const lo = Math.min(...o.targets);
      const hi = Math.max(...o.targets);
      return q >= lo && q <= hi;
    });
  }

  function isOccupied(q: number, c: number): boolean {
    return Boolean(endpointAt(q, c) || spanAt(q, c));
  }

  function deleteOp(id: string) {
    setOps((prev) => prev.filter((o) => o.id !== id));
    if (selectedOpId === id) setSelectedOpId(null);
    setPending(null);
  }

  function setOpAngle(id: string, value: number) {
    setOps((prev) => prev.map((o) => (o.id === id ? { ...o, angle: value } : o)));
  }

  function handleCell(q: number, c: number) {
    const existing = endpointAt(q, c);
    if (existing) {
      // Cổng quay: click để chọn và chỉnh góc, không xoá.
      if (isRotationGate(existing.type)) {
        if (selectedOpId === existing.id) {
          setSelectedOpId(null);
        } else {
          setSelectedOpId(existing.id);
          setSelected(existing.type);
          setAngle(existing.angle ?? DEFAULT_ANGLE);
        }
        setPending(null);
        return;
      }
      deleteOp(existing.id);
      return;
    }

    if (!isMultiGate(selected)) {
      if (spanAt(q, c)) return; // bị dây nối 2-qubit chắn ngang
      const newId = uid("op");
      const isRot = isRotationGate(selected);
      setOps((prev) => [
        ...prev,
        {
          id: newId,
          type: selected,
          column: c,
          targets: [q],
          ...(isRot ? { angle } : {}),
        },
      ]);
      setSelectedOpId(isRot ? newId : null);
      return;
    }

    // Cổng 2 qubit: click 1 = điều khiển/qubit A, click 2 = đích/qubit B
    if (!pending) {
      if (!isOccupied(q, c)) setPending({ column: c, qubit: q });
      return;
    }
    if (pending.column === c && pending.qubit === q) {
      setPending(null);
      return;
    }
    if (pending.column === c && pending.qubit !== q && !isOccupied(q, c)) {
      setOps((prev) => [
        ...prev,
        { id: uid("op"), type: selected, column: c, targets: [pending.qubit, q] },
      ]);
      setPending(null);
      return;
    }
    setPending({ column: c, qubit: q });
  }

  function addQubit() {
    setNumQubits((n) => Math.min(MAX_QUBITS, n + 1));
  }
  function removeQubit() {
    setNumQubits((n) => {
      const next = Math.max(MIN_QUBITS, n - 1);
      if (next < n) {
        const removed = n - 1;
        setOps((prev) => prev.filter((o) => !o.targets.includes(removed)));
        setPending(null);
        setSelectedOpId(null);
      }
      return next;
    });
  }
  function clearAll() {
    setOps([]);
    setPending(null);
    setSelectedOpId(null);
  }
  function loadPreset(id: string) {
    const preset = PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setNumQubits(preset.n);
    setOps(preset.build());
    setPending(null);
    setSelectedOpId(null);
  }

  function selectGate(g: GateType) {
    setSelected(g);
    setPending(null);
    setSelectedOpId(null);
  }

  // Bộ chỉnh θ áp dụng cho cổng đang chọn (nếu có), nếu không thì cho góc mặc định.
  const angleValue = selectedOp ? selectedOp.angle ?? DEFAULT_ANGLE : angle;
  function changeAngle(value: number) {
    if (selectedOp) setOpAngle(selectedOp.id, value);
    else setAngle(value);
  }
  const showAngleEditor = isRotationGate(selected) || selectedOp !== null;

  return (
    <div className="space-y-6">
      {/* Palette + presets */}
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-5">
        <div className="flex flex-wrap items-start gap-x-8 gap-y-4">
          <div>
            <div className="mb-2 text-xs font-medium uppercase tracking-wide text-white/40">
              Cổng 1 qubit
            </div>
            <div className="flex flex-wrap gap-2">
              {SINGLE_GATES.map((g) => (
                <GateButton
                  key={g}
                  gate={g}
                  active={selected === g}
                  onClick={() => selectGate(g)}
                />
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 text-xs font-medium uppercase tracking-wide text-white/40">
              Cổng quay (θ)
            </div>
            <div className="flex flex-wrap gap-2">
              {ROTATION_GATES.map((g) => (
                <GateButton
                  key={g}
                  gate={g}
                  active={selected === g && !selectedOp}
                  onClick={() => selectGate(g)}
                />
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 text-xs font-medium uppercase tracking-wide text-white/40">
              Cổng 2 qubit
            </div>
            <div className="flex flex-wrap gap-2">
              {MULTI_GATES.map((g) => (
                <GateButton
                  key={g}
                  gate={g}
                  active={selected === g}
                  onClick={() => selectGate(g)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* θ editor */}
        {showAngleEditor && (
          <div className="mt-4 rounded-xl border border-brand-400/20 bg-brand-500/[0.06] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm text-white/75">
                {selectedOp ? (
                  <>
                    Chỉnh θ cho{" "}
                    <strong className="text-brand-200">{selectedOp.type}</strong> tại
                    q{selectedOp.targets[0]}, cột {selectedOp.column + 1}
                  </>
                ) : (
                  <>
                    Góc θ cho cổng{" "}
                    <strong className="text-brand-200">{selected}</strong> sắp đặt
                  </>
                )}
              </div>
              <span className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-sm text-brand-100">
                θ = {formatAngle(angleValue)}
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={2 * Math.PI}
              step={Math.PI / 12}
              value={angleValue}
              onChange={(e) => changeAngle(Number(e.target.value))}
              className="mt-3 w-full accent-brand-500"
              aria-label="Góc quay θ"
            />

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {ANGLE_PRESETS.map(([label, val]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => changeAngle(val)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 font-mono text-xs transition-colors",
                    Math.abs(angleValue - val) < 1e-3
                      ? "border-brand-400/50 bg-brand-500/20 text-brand-100"
                      : "border-white/[0.1] bg-white/[0.02] text-white/60 hover:text-white",
                  )}
                >
                  {label}
                </button>
              ))}
              {selectedOp && (
                <button
                  type="button"
                  onClick={() => deleteOp(selectedOp.id)}
                  className="ml-auto rounded-full border border-white/[0.1] px-2.5 py-1 text-xs text-white/60 transition-colors hover:border-red-400/40 hover:text-red-200"
                >
                  Xoá cổng
                </button>
              )}
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
          <span className="text-xs font-medium uppercase tracking-wide text-white/40">
            Mạch mẫu
          </span>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              title={p.description}
              onClick={() => loadPreset(p.id)}
              className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs text-white/65 transition-colors hover:border-brand-400/40 hover:text-white"
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Hint */}
      <div className="flex items-center gap-2 text-sm text-white/55">
        <span className="grid size-5 place-items-center rounded-full bg-brand-500/15 text-xs text-brand-200">
          ?
        </span>
        {pending ? (
          <span>
            Đang đặt <strong className="text-brand-200">{selected}</strong>: chọn
            qubit thứ hai trong cùng cột (q{pending.qubit}, cột {pending.column + 1}).
          </span>
        ) : isMultiGate(selected) ? (
          <span>
            Chọn <strong className="text-brand-200">{selected}</strong> trên 2
            qubit cùng cột. Click vào cổng để xoá.
          </span>
        ) : isRotationGate(selected) ? (
          <span>
            Click ô trống để đặt <strong className="text-brand-200">{selected}</strong>
            ; click cổng quay để chỉnh θ. Chuột phải để xoá.
          </span>
        ) : (
          <span>
            Click ô trống để đặt cổng{" "}
            <strong className="text-brand-200">{selected}</strong>; click cổng để
            xoá.
          </span>
        )}
      </div>

      {/* Circuit grid */}
      <div className="rounded-2xl border border-white/[0.07] bg-[#070a14]/60 p-4 sm:p-6">
        <div className="overflow-x-auto pb-2">
          <div className="inline-flex flex-col">
            {Array.from({ length: numQubits }).map((_, q) => (
              <div key={q} className="flex items-stretch">
                {/* Label */}
                <div className="flex w-16 shrink-0 items-center justify-end pr-3 font-mono text-sm text-white/55">
                  |q{q}⟩
                </div>
                {/* Cells */}
                {Array.from({ length: cols }).map((__, col) => {
                  const ep = endpointAt(q, col);
                  return (
                    <Cell
                      key={col}
                      q={q}
                      c={col}
                      endpoint={ep}
                      span={spanAt(q, col)}
                      pending={pending}
                      isSelected={Boolean(ep && ep.id === selectedOpId)}
                      onClick={() => handleCell(q, col)}
                      onContext={(e) => {
                        e.preventDefault();
                        if (ep) deleteOp(ep.id);
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-4">
          <div className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.02] p-1">
            <button
              type="button"
              onClick={removeQubit}
              disabled={numQubits <= MIN_QUBITS}
              className="grid size-7 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/[0.06] disabled:opacity-30"
              aria-label="Bớt qubit"
            >
              −
            </button>
            <span className="px-1 font-mono text-sm text-white/70">
              {numQubits} qubit
            </span>
            <button
              type="button"
              onClick={addQubit}
              disabled={numQubits >= MAX_QUBITS}
              className="grid size-7 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/[0.06] disabled:opacity-30"
              aria-label="Thêm qubit"
            >
              +
            </button>
          </div>
          <span className="font-mono text-xs text-white/40">
            {ops.length} cổng
          </span>
          <button
            type="button"
            onClick={clearAll}
            className="ml-auto rounded-full border border-white/[0.08] px-3 py-1.5 text-xs text-white/65 transition-colors hover:border-red-400/40 hover:text-red-200"
          >
            Xoá tất cả
          </button>
        </div>
      </div>

      {/* Results */}
      <Results amps={amps} n={numQubits} />
    </div>
  );
}

function GateButton({
  gate,
  active,
  onClick,
}: {
  gate: GateType;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={GATE_DESC[gate]}
      className={cn(
        "h-9 min-w-9 rounded-lg border px-2.5 text-sm font-semibold transition-all",
        active
          ? cn(GATE_STYLE[gate], "ring-2 ring-brand-400/60 ring-offset-2 ring-offset-background")
          : "border-white/[0.1] bg-white/[0.02] text-white/70 hover:border-white/25 hover:text-white",
      )}
    >
      {gate}
    </button>
  );
}

function Cell({
  q,
  c,
  endpoint,
  span,
  pending,
  isSelected,
  onClick,
  onContext,
}: {
  q: number;
  c: number;
  endpoint?: Op;
  span?: Op;
  pending: Pending;
  isSelected: boolean;
  onClick: () => void;
  onContext: (e: React.MouseEvent) => void;
}) {
  const isPending = pending?.column === c && pending?.qubit === q;

  let connector: React.ReactNode = null;
  if (span) {
    const lo = Math.min(...span.targets);
    const hi = Math.max(...span.targets);
    const top = q === lo ? "top-1/2" : "top-0";
    const bottom = q === hi ? "bottom-1/2" : "bottom-0";
    connector = (
      <span
        className={cn(
          "absolute left-1/2 w-px -translate-x-1/2 bg-brand-400/70",
          top,
          bottom,
        )}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onContextMenu={onContext}
      className={cn(
        "relative grid size-14 shrink-0 place-items-center transition-colors",
        isPending && "bg-brand-500/10",
        "hover:bg-white/[0.03]",
      )}
    >
      {/* Wire */}
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/15" />
      {connector}
      {endpoint && <GateSymbol op={endpoint} q={q} isSelected={isSelected} />}
      {isPending && !endpoint && (
        <span className="relative size-3.5 rounded-full border border-brand-300/80 bg-brand-500/20" />
      )}
    </button>
  );
}

function GateSymbol({
  op,
  q,
  isSelected,
}: {
  op: Op;
  q: number;
  isSelected: boolean;
}) {
  if (isRotationGate(op.type)) {
    return (
      <span
        className={cn(
          "relative flex h-9 min-w-9 flex-col items-center justify-center rounded-lg border px-1 leading-none",
          GATE_STYLE[op.type],
          isSelected &&
            "ring-2 ring-brand-400/70 ring-offset-2 ring-offset-[#070a14]",
        )}
      >
        <span className="text-[0.8rem] font-semibold">{op.type}</span>
        <span className="mt-0.5 font-mono text-[9px] opacity-80">
          {formatAngle(op.angle ?? 0)}
        </span>
      </span>
    );
  }

  if (!isMultiGate(op.type)) {
    return (
      <span
        className={cn(
          "relative grid size-9 place-items-center rounded-lg border text-sm font-semibold",
          GATE_STYLE[op.type],
        )}
      >
        {op.type}
      </span>
    );
  }

  const role = op.targets.indexOf(q);

  if (op.type === "CNOT") {
    return role === 0 ? <ControlDot /> : <CnotTarget />;
  }
  if (op.type === "CZ") return <ControlDot />;
  return <SwapMark />; // SWAP
}

function ControlDot() {
  return <span className="relative size-3.5 rounded-full bg-brand-300" />;
}

function CnotTarget() {
  return (
    <span className="relative grid size-7 place-items-center rounded-full border-2 border-brand-300">
      <span className="absolute h-0.5 w-4 bg-brand-300" />
      <span className="absolute h-4 w-0.5 bg-brand-300" />
    </span>
  );
}

function SwapMark() {
  return (
    <span className="relative grid size-6 place-items-center">
      <span className="absolute h-0.5 w-6 rotate-45 bg-brand-300" />
      <span className="absolute h-0.5 w-6 -rotate-45 bg-brand-300" />
    </span>
  );
}

function Results({
  amps,
  n,
}: {
  amps: ReturnType<typeof amplitudes>;
  n: number;
}) {
  const shown = amps.slice(0, 16);
  const hidden = amps.length - shown.length;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Probabilities */}
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">Xác suất đo</h3>
          <span className="font-mono text-xs text-white/40">
            {amps.length} trạng thái
          </span>
        </div>
        <div className="mt-4 space-y-2.5">
          {shown.map((a) => (
            <div key={a.index} className="flex items-center gap-3">
              <span className="w-20 shrink-0 font-mono text-xs text-white/60">
                |{a.ket}⟩
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-400 transition-[width] duration-300"
                  style={{ width: `${Math.max(a.prob * 100, 0.5)}%` }}
                />
              </div>
              <span className="w-12 shrink-0 text-right font-mono text-xs text-white/55">
                {(a.prob * 100).toFixed(1)}%
              </span>
            </div>
          ))}
          {hidden > 0 && (
            <p className="pt-1 text-xs text-white/40">
              + {hidden} trạng thái khác
            </p>
          )}
        </div>
      </div>

      {/* Statevector */}
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">Statevector</h3>
          <span className="font-mono text-xs text-white/40">{n} qubit</span>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.06]">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.02] font-mono text-xs text-white/40">
              <tr>
                <th className="px-3 py-2 font-medium">Trạng thái</th>
                <th className="px-3 py-2 font-medium">Biên độ</th>
                <th className="px-3 py-2 text-right font-medium">Xác suất</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {shown.map((a) => (
                <tr key={a.index} className="border-t border-white/[0.05]">
                  <td className="px-3 py-2 text-brand-200">|{a.ket}⟩</td>
                  <td className="px-3 py-2 text-white/70">
                    {formatComplex(a.re, a.im)}
                  </td>
                  <td className="px-3 py-2 text-right text-white/55">
                    {a.prob.toFixed(3)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {hidden > 0 && (
          <p className="mt-3 text-xs text-white/40">+ {hidden} trạng thái khác</p>
        )}
      </div>
    </div>
  );
}
