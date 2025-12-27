
import React from 'react';
import { motion } from 'framer-motion';

const ServiceFlow: React.FC = () => {
  const steps = [
    { title: "Day 01", sub: "ヒアリング・戦略定義", desc: "貴社の強みと価格競争力を整理。即座に構成案へ落とし込みます。" },
    { title: "Day 02-03", sub: "高速デザイン・監修", desc: "AIを活用し、複数のデザインパターンを提案。その場で調整を完了。" },
    { title: "Day 04-06", sub: "スマート実装", desc: "最新のコンポーネントライブラリを使用し、バグのない堅牢なコードを構築。" },
    { title: "Day 07", sub: "プレビュー・公開", desc: "最終確認後、即座に納品。オンラインでの戦いがここから始まります。" },
    { title: "After Launch", sub: "無制限アップデート", desc: "公開後の修正、写真差し替え、テキスト変更は何度でも無料です。" }
  ];

  return (
    <section id="workflow" className="py-32 bg-white scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-24">
          <div className="lg:w-1/3 lg:sticky lg:top-32">
            <h2 className="text-sm font-bold text-black/20 uppercase tracking-[0.4em] mb-6">Execution Flow</h2>
            <p className="text-3xl font-black text-black mb-8 tracking-tighter leading-tight">
              1週間の<br /><span className="italic stroke-text text-black/10">デジタル・シフト</span>
            </p>
            <p className="text-black/40 leading-relaxed font-bold text-sm max-w-sm">
              従来の「打ち合わせだけで1ヶ月」を破壊。アウトプットに全リソースを集中させる独自の高速フローです。
            </p>
          </div>
          
          <div className="lg:w-2/3 w-full">
            <div className="border-t border-black/5">
              {steps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative flex flex-col md:flex-row items-start md:items-center py-8 md:py-10 border-b border-black/5 hover:bg-slate-50/50 transition-colors duration-500"
                >
                  {/* アニメーション用ライン */}
                  <div className="absolute left-0 bottom-[-1px] w-0 h-[1px] bg-black transition-all duration-700 group-hover:w-full z-10"></div>
                  
                  <div className="md:w-36 mb-4 md:mb-0 shrink-0">
                    <span className="text-xl font-black text-black/20 group-hover:text-black transition-colors tracking-tighter italic">
                      {step.title}
                    </span>
                  </div>
                  
                  <div className="flex-1 md:pr-12">
                    <h4 className="text-lg font-black text-black mb-1 tracking-tight">
                      {step.sub}
                    </h4>
                    <p className="text-black/40 text-[13px] leading-relaxed font-bold italic">
                      {step.desc}
                    </p>
                  </div>

                  <div className="mt-6 md:mt-0 flex items-center justify-center">
                    <div className="w-10 h-10 border border-black/5 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white group-hover:border-black transition-all duration-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                      </svg>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-12 flex items-center gap-4 text-[10px] font-black tracking-widest text-black/20 uppercase italic">
              <div className="w-8 h-px bg-black/10"></div>
              <span>End to End Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceFlow;
