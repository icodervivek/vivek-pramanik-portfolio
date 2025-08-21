"use client"

import ThreeDCard from "./ThreeDCard";

export default function AdvCard() {
  return (
    <ThreeDCard
      maxRotation={15}
      glowOpacity={0.3}
      shadowBlur={40}
      parallaxOffset={60}
      transitionDuration="0.8s"
      enableGlow={true}
      enableShadow={true}
      enableParallax={true}
      className="
        w-full 
        max-w-[800px] 
        mx-auto
      "
    >
      <div className="flex justify-center items-center w-full h-full">
        <img
          src="https://icodervivek.github.io/vcode/images/img.jpg"
          alt="Description"
          className="rounded-2xl max-w-full max-h-full block"
          style={{
            filter: "blur(2px)",
          }}
        />
      </div>
    </ThreeDCard>
  );
}
