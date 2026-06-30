const logos = [
  "QuantumCore",
  "NeuraGrid",
  "Photon Labs",
  "Helix AI",
  "Cryo Systems",
  "Entangle",
  "DeepQubit",
  "Aurora Compute",
];

export function LogoCloud() {
  return (
    <section className="relative border-y border-white/[0.06] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-14">
            {[...logos, ...logos].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap text-lg font-semibold tracking-tight text-white/30 transition-colors hover:text-white/60"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
