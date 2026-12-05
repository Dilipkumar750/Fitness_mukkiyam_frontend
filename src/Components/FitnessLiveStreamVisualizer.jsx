import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FaFire, FaHeartbeat, FaVideo, FaCheckCircle, FaDumbbell } from 'react-icons/fa';

export default function FitnessLiveStreamVisualizer() {
  const containerRef = useRef(null);
  const scannerRef = useRef(null);
  const badge1Ref = useRef(null);
  const badge2Ref = useRef(null);
  const badge3Ref = useRef(null);
  const pulseDotRef = useRef(null);
  const ecgLineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Scanning Laser Beam animation (Coach Pose Tracking)
      gsap.to(scannerRef.current, {
        y: 260,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });

      // 2. Pulse Dot Breathing
      gsap.to(pulseDotRef.current, {
        scale: 1.6,
        opacity: 0.3,
        duration: 0.9,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
      });

      // 3. Floating HUD Badges with staggered floating motion
      const badges = [badge1Ref.current, badge2Ref.current, badge3Ref.current];
      badges.forEach((badge, index) => {
        gsap.to(badge, {
          y: -10,
          duration: 1.8 + index * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: index * 0.3,
        });
      });

      // 4. ECG Pulse Waveform Stroke Animation
      if (ecgLineRef.current) {
        gsap.fromTo(
          ecgLineRef.current,
          { strokeDashoffset: 400 },
          {
            strokeDashoffset: 0,
            duration: 2.4,
            repeat: -1,
            ease: 'linear',
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-lg mx-auto bg-gradient-to-b from-[#1a1a1a] via-[#111111] to-[#000000] rounded-3xl p-6 border border-[#333333] shadow-2xl shadow-[#ff6600]/20 overflow-hidden"
    >
      {/* Background radial gradient glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-br from-[#ff6600]/30 via-[#ff3b00]/10 to-transparent rounded-full blur-2xl pointer-events-none" />

      {/* Live Stream Header Strip */}
      <div className="flex items-center justify-between border-b border-[#333333] pb-3 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span
              ref={pulseDotRef}
              className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"
            />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600" />
          </span>
          <span className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
            <FaVideo className="text-[#ff6600]" />
            2-Way Live Stream • Zoom HD
          </span>
        </div>
        <span className="px-3 py-1 bg-gradient-to-r from-red-600/30 to-[#ff6600]/30 text-[#ff6600] border border-[#ff6600]/40 rounded-full text-[10px] font-black uppercase tracking-widest">
          Coach Form Check ON
        </span>
      </div>

      {/* Virtual Interactive HUD Screen */}
      <div className="relative aspect-[4/3] rounded-2xl bg-gradient-to-b from-[#0a0a0a] to-[#141414] border border-[#2a2a2a] p-4 flex flex-col justify-between overflow-hidden shadow-inner">
        {/* Animated Scanner Laser Beam */}
        <div
          ref={scannerRef}
          className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff6600] to-transparent shadow-[0_0_12px_#ff6600] z-20 pointer-events-none"
        />

        {/* Pose Guidance HUD Overlay Corner Brackets */}
        <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#ff6600] rounded-tl-lg pointer-events-none" />
        <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#ff6600] rounded-tr-lg pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#ff6600] rounded-bl-lg pointer-events-none" />
        <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#ff6600] rounded-br-lg pointer-events-none" />

        {/* Center Live Session Coach Visual */}
        <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center space-y-2">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#ff6600] via-[#ff3b00] to-amber-400 p-0.5 shadow-xl shadow-[#ff6600]/25">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
              <FaDumbbell className="text-3xl text-[#ff6600] transform -rotate-12" />
            </div>
          </div>
          <div>
            <h4 className="text-sm font-black text-white tracking-wide">
              Morning Power HIIT &amp; Strength
            </h4>
            <p className="text-[11px] text-gray-400">
              Live Coach correcting knee &amp; back alignment in real-time
            </p>
          </div>
        </div>

        {/* Floating HUD Badge 1 (Top Left) */}
        <div
          ref={badge1Ref}
          className="absolute top-4 left-4 z-20 bg-black/85 backdrop-blur border border-[#ff6600]/60 px-3 py-1.5 rounded-full text-[11px] font-bold text-white flex items-center gap-1.5 shadow-lg shadow-black/80"
        >
          <FaCheckCircle className="text-emerald-400 text-xs" />
          <span>Form 100% Corrected</span>
        </div>

        {/* Floating HUD Badge 2 (Top Right) */}
        <div
          ref={badge2Ref}
          className="absolute top-4 right-4 z-20 bg-black/85 backdrop-blur border border-red-500/60 px-3 py-1.5 rounded-full text-[11px] font-bold text-red-400 flex items-center gap-1.5 shadow-lg shadow-black/80"
        >
          <FaHeartbeat className="text-red-500 text-xs animate-pulse" />
          <span>142 BPM • Peak Burn</span>
        </div>

        {/* Floating HUD Badge 3 (Bottom Center) */}
        <div
          ref={badge3Ref}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 bg-gradient-to-r from-black/90 via-[#1a1a1a]/95 to-black/90 backdrop-blur border border-[#ff6600]/50 px-4 py-1.5 rounded-full text-[11px] font-black text-[#ff6600] flex items-center gap-2 shadow-xl whitespace-nowrap"
        >
          <FaFire className="text-[#ff6600]" />
          <span>Burn Target: 520 kcal / session</span>
        </div>
      </div>

      {/* Real-time ECG Audio/Heart Rate Waveform */}
      <div className="mt-4 pt-3 border-t border-[#333333] flex items-center justify-between text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">
            Cardio Rhythm
          </span>
          <svg className="w-28 h-6 overflow-visible" viewBox="0 0 100 20">
            <polyline
              ref={ecgLineRef}
              fill="none"
              stroke="#ff6600"
              strokeWidth="2"
              strokeDasharray="400"
              strokeDashoffset="0"
              points="0,10 20,10 28,10 32,2 36,18 40,5 44,14 48,10 70,10 75,4 79,16 83,10 100,10"
            />
          </svg>
        </div>
        <div className="text-right">
          <span className="text-white font-black text-sm">30,000+</span>
          <span className="text-[10px] text-gray-400 block -mt-0.5">Trained Live</span>
        </div>
      </div>
    </div>
  );
}

