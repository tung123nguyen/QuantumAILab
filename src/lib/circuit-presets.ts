import type { Op } from "@/lib/quantum";
import { uid } from "@/lib/utils";

export type Preset = {
  id: string;
  name: string;
  description: string;
  n: number;
  build: () => Op[];
};

function op(type: Op["type"], column: number, targets: number[]): Op {
  return { id: uid("op"), type, column, targets };
}

export const PRESETS: Preset[] = [
  {
    id: "bell",
    name: "Bell state",
    description: "Vướng víu 2 qubit: (|00⟩ + |11⟩)/√2",
    n: 2,
    build: () => [op("H", 0, [0]), op("CNOT", 1, [0, 1])],
  },
  {
    id: "ghz",
    name: "GHZ state",
    description: "Vướng víu 3 qubit: (|000⟩ + |111⟩)/√2",
    n: 3,
    build: () => [op("H", 0, [0]), op("CNOT", 1, [0, 1]), op("CNOT", 2, [1, 2])],
  },
  {
    id: "superposition",
    name: "Chồng chập đều",
    description: "Hadamard lên mọi qubit → 8 trạng thái đồng xác suất",
    n: 3,
    build: () => [op("H", 0, [0]), op("H", 0, [1]), op("H", 0, [2])],
  },
  {
    id: "phase-kickback",
    name: "Phase kickback",
    description: "Cơ chế cốt lõi của nhiều thuật toán lượng tử",
    n: 2,
    build: () => [
      op("X", 0, [1]),
      op("H", 1, [0]),
      op("H", 1, [1]),
      op("CNOT", 2, [0, 1]),
      op("H", 3, [0]),
    ],
  },
];
