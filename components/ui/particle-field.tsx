"use client";

const particles = Array.from({ length: 34 }, (_, index) => {
  const left = (index * 13) % 100;
  const top = (index * 29) % 100;
  const delay = (index % 7) * 0.45;
  const duration = 4 + (index % 8) * 0.8;
  const size = 1 + (index % 3);

  return {
    id: index,
    left: `${left}%`,
    top: `${top}%`,
    delay: `${delay}s`,
    duration: `${duration}s`,
    size: `${size}px`
  };
});

export function ParticleField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-cyan-300/60 blur-[1px]"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animation: `float ${p.duration} ease-in-out ${p.delay} infinite`
          }}
        />
      ))}
    </div>
  );
}
