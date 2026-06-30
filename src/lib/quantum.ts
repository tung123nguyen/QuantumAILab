// Trình mô phỏng mạch lượng tử bằng statevector (thuần TypeScript).
// Quy ước: qubit q tương ứng bit thứ q của chỉ số trạng thái cơ sở.
// Chuỗi ket hiển thị q0 ở ngoài cùng bên trái: |q0 q1 q2 ...⟩.

export type Complex = { re: number; im: number };

export type SingleGate = "H" | "X" | "Y" | "Z" | "S" | "T";
export type RotationGate = "Rx" | "Ry" | "Rz";
export type MultiGate = "CNOT" | "CZ" | "SWAP";
export type GateType = SingleGate | RotationGate | MultiGate;

export type Op = {
  id: string;
  type: GateType;
  column: number;
  // single-qubit: [q]; CNOT: [control, target]; CZ/SWAP: [a, b]
  targets: number[];
  // Góc quay (radian) cho cổng Rx/Ry/Rz
  angle?: number;
};

export const SINGLE_GATES: SingleGate[] = ["H", "X", "Y", "Z", "S", "T"];
export const ROTATION_GATES: RotationGate[] = ["Rx", "Ry", "Rz"];
export const MULTI_GATES: MultiGate[] = ["CNOT", "CZ", "SWAP"];

export function isMultiGate(type: GateType): type is MultiGate {
  return type === "CNOT" || type === "CZ" || type === "SWAP";
}

export function isRotationGate(type: GateType): type is RotationGate {
  return type === "Rx" || type === "Ry" || type === "Rz";
}

const R = Math.SQRT1_2;
const c = (re: number, im = 0): Complex => ({ re, im });

// Ma trận 2x2 dạng [a, b, c, d] = [[a, b], [c, d]]
const MATRICES: Record<SingleGate, [Complex, Complex, Complex, Complex]> = {
  H: [c(R), c(R), c(R), c(-R)],
  X: [c(0), c(1), c(1), c(0)],
  Y: [c(0), c(0, -1), c(0, 1), c(0)],
  Z: [c(1), c(0), c(0), c(-1)],
  S: [c(1), c(0), c(0), c(0, 1)],
  T: [c(1), c(0), c(0), c(Math.cos(Math.PI / 4), Math.sin(Math.PI / 4))],
};

export type StateVector = { re: Float64Array; im: Float64Array; n: number };

export function simulate(n: number, ops: Op[]): StateVector {
  const size = 1 << n;
  const re = new Float64Array(size);
  const im = new Float64Array(size);
  re[0] = 1; // |00...0⟩

  const ordered = [...ops].sort((a, b) => a.column - b.column);
  for (const op of ordered) applyOp(re, im, n, op);

  return { re, im, n };
}

function applyOp(re: Float64Array, im: Float64Array, n: number, op: Op) {
  if (isMultiGate(op.type)) {
    const [a, b] = op.targets;
    if (op.type === "CNOT") applyCNOT(re, im, n, a, b);
    else if (op.type === "CZ") applyCZ(re, im, n, a, b);
    else applySWAP(re, im, n, a, b);
    return;
  }
  const m = isRotationGate(op.type)
    ? rotationMatrix(op.type, op.angle ?? 0)
    : MATRICES[op.type];
  applySingle(re, im, n, op.targets[0], m);
}

function rotationMatrix(
  type: RotationGate,
  angle: number,
): [Complex, Complex, Complex, Complex] {
  const ch = Math.cos(angle / 2);
  const sh = Math.sin(angle / 2);
  // Rx(θ) = [[cos, -i·sin], [-i·sin, cos]]
  if (type === "Rx") return [c(ch), c(0, -sh), c(0, -sh), c(ch)];
  // Ry(θ) = [[cos, -sin], [sin, cos]]
  if (type === "Ry") return [c(ch), c(-sh), c(sh), c(ch)];
  // Rz(θ) = [[e^{-iθ/2}, 0], [0, e^{iθ/2}]]
  return [c(ch, -sh), c(0), c(0), c(ch, sh)];
}

function applySingle(
  re: Float64Array,
  im: Float64Array,
  n: number,
  q: number,
  m: [Complex, Complex, Complex, Complex],
) {
  const [a, b, cc, d] = m;
  const step = 1 << q;
  const size = 1 << n;
  for (let i = 0; i < size; i++) {
    if ((i & step) === 0) {
      const j = i | step;
      const x0r = re[i], x0i = im[i], x1r = re[j], x1i = im[j];
      // new0 = a*x0 + b*x1
      re[i] = a.re * x0r - a.im * x0i + b.re * x1r - b.im * x1i;
      im[i] = a.re * x0i + a.im * x0r + b.re * x1i + b.im * x1r;
      // new1 = c*x0 + d*x1
      re[j] = cc.re * x0r - cc.im * x0i + d.re * x1r - d.im * x1i;
      im[j] = cc.re * x0i + cc.im * x0r + d.re * x1i + d.im * x1r;
    }
  }
}

function applyCNOT(
  re: Float64Array,
  im: Float64Array,
  n: number,
  control: number,
  target: number,
) {
  const cb = 1 << control;
  const tb = 1 << target;
  const size = 1 << n;
  for (let i = 0; i < size; i++) {
    if ((i & cb) !== 0 && (i & tb) === 0) {
      const j = i | tb;
      const tr = re[i]; re[i] = re[j]; re[j] = tr;
      const ti = im[i]; im[i] = im[j]; im[j] = ti;
    }
  }
}

function applyCZ(
  re: Float64Array,
  im: Float64Array,
  n: number,
  a: number,
  b: number,
) {
  const ab = 1 << a;
  const bb = 1 << b;
  const size = 1 << n;
  for (let i = 0; i < size; i++) {
    if ((i & ab) !== 0 && (i & bb) !== 0) {
      re[i] = -re[i];
      im[i] = -im[i];
    }
  }
}

function applySWAP(
  re: Float64Array,
  im: Float64Array,
  n: number,
  a: number,
  b: number,
) {
  const ab = 1 << a;
  const bb = 1 << b;
  const size = 1 << n;
  for (let i = 0; i < size; i++) {
    const bitA = (i & ab) !== 0;
    const bitB = (i & bb) !== 0;
    if (bitA !== bitB) {
      const j = i ^ ab ^ bb;
      if (i < j) {
        const tr = re[i]; re[i] = re[j]; re[j] = tr;
        const ti = im[i]; im[i] = im[j]; im[j] = ti;
      }
    }
  }
}

export type Amplitude = {
  index: number;
  ket: string;
  prob: number;
  re: number;
  im: number;
};

export function toBasisString(index: number, n: number): string {
  let s = "";
  for (let q = 0; q < n; q++) s += (index >> q) & 1;
  return s;
}

/** Trả về các biên độ khác 0, sắp xếp theo xác suất giảm dần. */
export function amplitudes(state: StateVector, eps = 1e-9): Amplitude[] {
  const { re, im, n } = state;
  const out: Amplitude[] = [];
  for (let i = 0; i < re.length; i++) {
    const prob = re[i] * re[i] + im[i] * im[i];
    if (prob > eps) {
      out.push({ index: i, ket: toBasisString(i, n), prob, re: re[i], im: im[i] });
    }
  }
  out.sort((a, b) => b.prob - a.prob || a.index - b.index);
  return out;
}

export function formatComplex(re: number, im: number, digits = 3): string {
  const r = round(re, digits);
  const i = round(im, digits);
  if (Math.abs(i) < 1e-9) return `${r}`;
  if (Math.abs(r) < 1e-9) return `${i}i`;
  return `${r} ${i >= 0 ? "+" : "−"} ${Math.abs(i)}i`;
}

function round(x: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(x * f) / f;
}

/** Hiển thị góc (radian) theo bội của π, ưu tiên các phân số đẹp. */
export function formatAngle(rad: number): string {
  const x = rad / Math.PI;
  const common: Array<[number, string]> = [
    [0, "0"],
    [0.25, "π/4"],
    [1 / 3, "π/3"],
    [0.5, "π/2"],
    [2 / 3, "2π/3"],
    [0.75, "3π/4"],
    [1, "π"],
    [1.25, "5π/4"],
    [1.5, "3π/2"],
    [1.75, "7π/4"],
    [2, "2π"],
  ];
  for (const [v, s] of common) if (Math.abs(x - v) < 1e-3) return s;
  return `${x.toFixed(2)}π`;
}
