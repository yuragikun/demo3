
import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section id="contact" className="pt-60 pb-96 bg-white overflow-hidden relative border-t border-black/5">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-6xl md:text-[8vw] font-black text-black leading-[1] tracking-tighter mb-24">
            あなたの事業に、<br />
            加速を。
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12 mb-32 text-left border border-black/5 p-16 rounded-[60px] bg-slate-50 shadow-sm">
            <div>
              <p className="text-[11px] font-black text-black/30 uppercase tracking-widest mb-6">初期費用</p>
              <p className="text-5xl font-black text-black italic tracking-tighter">¥50,000〜</p>
            </div>
            <div>
              <p className="text-[11px] font-black text-black/30 uppercase tracking-widest mb-6">制作期間</p>
              <p className="text-5xl font-black text-black italic tracking-tighter">7 DAYS</p>
            </div>
            <div>
              <p className="text-[11px] font-black text-black/30 uppercase tracking-widest mb-6">デザイン更新</p>
              <p className="text-5xl font-black text-black italic tracking-tighter underline underline-offset-[12px]">無制限</p>
            </div>
          </div>

          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:hello@strategy-code.com"
            className="inline-block bg-black text-white text-2xl font-black px-20 py-10 rounded-full shadow-[0_30px_60px_rgba(0,0,0,0.2)] hover:bg-slate-800 transition-all tracking-widest"
          >
            無料相談・お見積もりはこちら
          </motion.a>
          
          <p className="mt-16 text-black/20 font-bold text-[11px] tracking-[0.6em] uppercase">
            Start Your Digital Shift Today
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
