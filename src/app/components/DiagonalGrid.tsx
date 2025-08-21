"use client";

export default function DiagonalGrid() {
  return (
    <div
      className="relative min-h-screen w-full flex items-center justify-center bg-black bg-center bg-cover"
      style={{
        backgroundImage: `
          linear-gradient(
            to top left,
            rgba(128, 0, 128, 1) 0%,
            rgba(128, 0, 128, 0) 70%
          )
        `,
      }}
    >
      <h1 className="relative z-10 text-center text-4xl font-bold text-slate-300">
        Diagonal Grid
      </h1>
    </div>
  );
}
