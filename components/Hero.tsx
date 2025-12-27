
import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, Variants, useMotionValue } from 'framer-motion';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // マウス位置のトラッキング
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      // -0.5 to 0.5 の範囲に正規化
      mouseX.set((clientX / innerWidth) - 0.5);
      mouseY.set((clientY / innerHeight) - 0.5);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // スプリング設定（動きを滑らかに）
  const springConfig = { damping: 30, stiffness: 100 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // マウス連動パララックス
  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-5, 5]);
  const translateX = useTransform(smoothMouseX, [-0.5, 0.5], [-20, 20]);
  const translateY = useTransform(smoothMouseY, [-0.5, 0.5], [-20, 20]);

  // スクロール連動パララックス
  const scrollYOffset = useTransform(scrollY, [0, 800], [0, -100]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 800], [1, 0.98]);

  const sentence: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.05,
      },
    },
  };

  const letter: Variants = {
    hidden: { opacity: 0, y: 40, rotateX: -45, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1]
      },
    },
  };

  return (
    <div ref={containerRef} className="relative min-h-[110vh] flex items-center justify-center px-6 bg-transparent perspective-1000 overflow-hidden pt-20 pb-32">
      <motion.div 
        style={{ 
          rotateX, 
          rotateY, 
          x: translateX, 
          y: translateY,
          opacity, 
          scale,
          translateY: scrollYOffset,
          transformStyle: 'preserve-3d'
        }}
        className="container mx-auto relative z-10"
      >
        <div className="flex flex-col items-center text-center">
          {/* ラベル部分 - 浮遊アニメーション */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ 
              opacity: 1, 
              y: [0, -10, 0],
            }}
            transition={{ 
              opacity: { duration: 1 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            className="px-6 py-2.5 rounded-full border border-black/5 bg-white/40 backdrop-blur-md text-[9px] font-black tracking-[0.5em] text-black/40 mb-12 uppercase shadow-sm"
          >
            Evolutionary Digital Presence
          </motion.div>
          
          {/* メインコピー */}
          <motion.h1 
            variants={sentence}
            initial="hidden"
            animate="visible"
            className="relative text-[8.5vw] md:text-[5.8vw] font-black leading-[1.05] tracking-tighter mb-10 text-black select-none"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="flex flex-wrap justify-center overflow-hidden py-1">
              {Array.from("ビジネスを、").map((char, index) => (
                <motion.span key={index} variants={letter} className="inline-block origin-bottom">
                  {char}
                </motion.span>
              ))}
            </div>
            <div className="flex flex-wrap justify-center overflow-hidden py-1">
              {Array.from("最速でカタチにする。").map((char, index) => (
                <motion.span 
                  key={index} 
                  variants={letter} 
                  className={`inline-block origin-bottom ${index >= 0 ? 'italic stroke-text' : ''}`}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 mb-16"
          >
            <p className="text-lg md:text-2xl font-black text-black/80 tracking-tighter italic">
              「不可能」を「1週間」で。
            </p>
            <p className="text-black/40 max-w-xl mx-auto leading-relaxed font-bold text-xs md:text-sm px-4">
              AIとプロフェッショナルの融合が実現する、圧倒的な制作スピード。<br className="hidden md:block" />
              私たちは、貴社の事業を拡張するクリエイティブ・エンジニア集団です。
            </p>
          </motion.div>

          {/* CTA & Stats - 個別に少し浮遊させる */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-12 items-center"
          >
            <a 
              href="#contact" 
              className="group relative px-16 py-6 bg-black text-white font-black rounded-full overflow-hidden transition-all hover:scale-110 active:scale-95 shadow-[0_25px_50px_rgba(0,0,0,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <span className="relative z-10 text-[10px] tracking-[0.3em] uppercase">無料相談を開始する</span>
            </a>
            
            <div className="flex gap-10">
              {[
                { label: "DELIVERY", val: "7 DAYS", drift: -15 },
                { label: "PRICE", val: "¥50K~", drift: 15 }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  animate={{ y: [0, item.drift, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                  className="flex flex-col items-start border-l border-black/5 pl-6"
                >
                  <span className="text-[8px] font-black text-black/20 tracking-[0.2em] mb-0.5">{item.label}</span>
                  <span className="text-2xl font-black text-black italic tracking-tighter">{item.val}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
      
      {/* 背景のスクロールインジケーター - 動きをより滑らかに */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] font-black text-black/10 tracking-[0.8em] uppercase vertical-text">Scroll</span>
        <div className="w-px h-20 bg-black/5 overflow-hidden">
          <motion.div 
            animate={{ y: [-80, 80] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-black/20"
          />
        </div>
      </motion.div>

      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(200%) skewX(-15deg); }
        }
      `}</style>
    </div>
  );
};

export default Hero;
