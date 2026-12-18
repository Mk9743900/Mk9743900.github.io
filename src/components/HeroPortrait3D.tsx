import React, { useState } from 'react';

export const HeroPortrait3D: React.FC = () => {
  const [tilt, setTilt] = useState({ rx: 4, ry: -10 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 14).toFixed(2)),
      ry: Number((x * 18).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 4, ry: -10 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex h-[320px] w-[260px] items-end justify-center select-none sm:h-[390px] sm:w-[310px]"
      style={{ perspective: '1100px' }}
    >
      {/* 3D Layered Graphic Stage */}
      <div
        className="relative h-[82%] w-full transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Back 3D Crimson Accent Slab */}
        <div
          className="absolute inset-0 rounded-[2rem] bg-[#DC2626] opacity-90"
          style={{
            transform: 'translate3d(16px, -14px, -45px)',
          }}
        />

        {/* Mid 3D Charcoal Chamfered Card */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[2rem] border border-neutral-800 bg-[#1A1A1A] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.45)]"
          style={{
            transform: 'translate3d(0, 0, 0)',
          }}
        >
          {/* Subtle architectural grid lines inside 3D card */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff22 1px, transparent 1px), linear-gradient(to bottom, #ffffff22 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="absolute top-4 left-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
            DATA · AI
          </div>
          <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full border border-[#DC2626]/40" />
        </div>

        {/* Pop-Out Transparent Cutout Breaking Above & Forward in 3D Space */}
        <img
          src="/images/israhar-cutout.png"
          alt="Mohammed Israhar"
          className="pointer-events-none absolute bottom-0 left-1/2 h-[122%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_24px_28px_rgba(0,0,0,0.42)]"
          style={{
            transform: 'translateZ(55px)',
          }}
        />
      </div>
    </div>
  );
};
