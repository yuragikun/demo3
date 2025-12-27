
import React from 'react';
import { motion } from 'framer-motion';

const ScopeSection: React.FC = () => {
  const scopeItems = [
    { label: "HP全体構成設計・戦略立案", included: true },
    { label: "最新トレンドに基くビジュアルデザイン", included: true },
    { label: "レスポンシブ・コーディング（PC/SP）", included: true },
    { label: "WordPress用オリジナルテーマ開発", included: true },
    { label: "全コードデータの完全譲渡（Zip/GitHub）", included: true },
    { label: "ドメイン・サーバーの月額保守管理", included: false },
    { label: "ドメイン移管等の複雑な契約手続き", included: false },
    { label: "長期間の保守運用契約の縛り", included: false },
    { label: "大規模なDB基幹システム開発", included: false },
    { label: "24時間365日の有人監視体制", included: false },
  ];

  const advantages = [
    {
      title: "既存環境を活かすリニューアル",
      desc: "既に他社とサーバー契約があっても問題ありません。サーバー移管などの面倒な工程を一切挟まず、デザインデータのみを「差し替える」形で納品可能です。"
    },
    {
      title: "資産の完全な自由（No Lock-in）",
      desc: "「解約するとサイトが消える」といった月額保守契約による縛りは一切ありません。納品したコードは100%貴社の資産となり、自由に改修・引越しが可能です。"
    },
    {
      title: "デザインのみのスポット依頼",
      desc: "「管理会社は変えられないが、デザインだけ今風にしたい」というご要望に最適です。既存の管理会社様へ渡すための実装済みデータをご用意します。"
    }
  ];

  return (
    <section id="scope" className="py-32 bg-slate-50 text-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-start mb-24">
          <div className="lg:w-1/2 lg:sticky lg:top-32">
            <h2 className="text-sm font-bold text-black/30 uppercase tracking-[0.4em] mb-6">Asset & Ownership</h2>
            <p className="text-4xl font-black mb-8 tracking-tighter leading-tight">
              人質にしない、<br />縛り付けないWeb制作。
            </p>
            <p className="text-black/50 leading-relaxed mb-10 font-medium">
              私たちは、あえて「サーバー管理・保守」を行いません。それは、お客様のWebサイトを特定の制作会社に依存させず、常に自由な選択肢を持っていただきたいからです。
            </p>
            
            <div className="space-y-4">
              {advantages.map((adv, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 rounded-[24px] border border-black/5 shadow-sm hover:border-black/20 transition-all group"
                >
                  <h4 className="text-sm font-black mb-2 flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                    {adv.title}
                  </h4>
                  <p className="text-[12px] text-black/40 leading-relaxed font-bold italic">
                    {adv.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <div className="bg-white p-10 md:p-14 rounded-[40px] shadow-2xl shadow-black/5 border border-black/10 relative">
              <div className="absolute -top-4 -right-4 bg-black text-white text-[10px] font-black px-6 py-2 rounded-full tracking-widest uppercase">Checklist</div>
              <h3 className="font-black text-xl mb-12 tracking-tight border-b border-black/5 pb-6">対応項目リスト</h3>
              <ul className="space-y-6">
                {scopeItems.map((item, i) => (
                  <li key={i} className="flex items-center justify-between py-1 group">
                    <span className={`text-sm transition-colors ${item.included ? 'text-black font-black' : 'text-black/20 font-medium line-through group-hover:text-black/40'}`}>
                      {item.label}
                    </span>
                    <span className="shrink-0 ml-4">
                      {item.included ? (
                        <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center shadow-lg shadow-black/20">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M5 13l4 4L19 7"></path>
                          </svg>
                        </div>
                      ) : (
                        <div className="w-6 h-6 border-2 border-black/10 rounded-full flex items-center justify-center group-hover:border-black/20 transition-colors">
                          <span className="text-[10px] font-black text-black/10 group-hover:text-black/30">×</span>
                        </div>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-14 p-8 bg-black/[0.02] rounded-[30px] border border-dashed border-black/10">
                <p className="text-[10px] font-black text-black/30 uppercase tracking-widest mb-4">Delivery Format</p>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-white border border-black/10 rounded-xl flex items-center justify-center mb-2">
                      <span className="text-[10px] font-black italic">ZIP</span>
                    </div>
                    <span className="text-[8px] font-bold text-black/40 uppercase tracking-tighter">Package</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-white border border-black/10 rounded-xl flex items-center justify-center mb-2">
                      <span className="text-[10px] font-black italic">GIT</span>
                    </div>
                    <span className="text-[8px] font-bold text-black/40 uppercase tracking-tighter">History</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-white border border-black/10 rounded-xl flex items-center justify-center mb-2">
                      <span className="text-[10px] font-black italic">WP</span>
                    </div>
                    <span className="text-[8px] font-bold text-black/40 uppercase tracking-tighter">Theme</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-12 py-12 border-y border-black/5 opacity-20 filter grayscale hover:grayscale-0 transition-all duration-700">
          <div className="flex items-center gap-2"><span className="text-xs font-black italic tracking-widest">SERVER-AGNOSTIC</span></div>
          <div className="flex items-center gap-2"><span className="text-xs font-black italic tracking-widest">CMS-READY</span></div>
          <div className="flex items-center gap-2"><span className="text-xs font-black italic tracking-widest">ASSET-BACKED</span></div>
          <div className="flex items-center gap-2"><span className="text-xs font-black italic tracking-widest">NO-FRICTION</span></div>
        </div>
      </div>
    </section>
  );
};

export default ScopeSection;
