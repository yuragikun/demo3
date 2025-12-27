
import React from 'react';
import { motion } from 'framer-motion';

const ServiceDetails: React.FC = () => {
  return (
    <section id="services" className="pt-60 pb-40 bg-white relative overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-6">
        
        {/* --- セクション1: デザイン更新の革新 --- */}
        <div className="mb-60">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mb-24"
          >
            <h2 className="text-sm font-black text-black/30 uppercase tracking-[0.4em] mb-10">Service 01</h2>
            <p className="text-6xl font-black text-black leading-[1.1] mb-10 tracking-tighter">
              デザイン更新を、<br />
              どこよりも速く、安く。
            </p>
            <p className="text-black/50 leading-relaxed text-xl font-medium mb-12">
              「修正に数週間かかる」「見積もりで数万円飛ぶ」そんな業界の常識を破壊します。
              月額の定額サポート内で、最新トレンドに合わせたデザインの微調整やコンテンツ更新を、最短即日で実施します。
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { label: "更新スピード", val: "最短24h以内", desc: "チャット一つで修正完了" },
              { label: "追加コスト", val: "¥0", desc: "何度でも、何箇所でも" },
              { label: "クオリティ", val: "High-End", desc: "常に最新のWebトレンドを反映" }
            ].map((item, i) => (
              <div key={i} className="p-10 border border-black/5 rounded-[40px] bg-slate-50 transition-all hover:bg-white hover:shadow-xl hover:border-transparent">
                <p className="text-[10px] font-black text-black/20 mb-6 tracking-widest">{item.label}</p>
                <p className="text-4xl font-black mb-3 italic">{item.val}</p>
                <p className="text-sm text-black/40 font-bold">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- セクション2: リニューアルの実例 --- */}
        <div className="mb-60">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-24"
          >
            <h2 className="text-sm font-black text-black/30 uppercase tracking-[0.4em] mb-6">The Renewal Path</h2>
            <p className="text-5xl font-black tracking-tighter">「古い・見づらい」が、一瞬で「最高級」に変わる。</p>
          </motion.div>

          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-px bg-black/5 z-0 hidden lg:block"></div>
            
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-12 relative z-10">
              
              {/* --- BEFORE --- */}
              <div className="w-full lg:w-[45%] flex flex-col">
                <div className="flex items-center gap-4 mb-8">
                  <span className="px-6 py-2 bg-black/5 text-black/40 text-[11px] font-black rounded-full border border-black/5">BEFORE</span>
                  <h4 className="text-xl font-black tracking-tighter text-black/30 italic">信頼を損なう「旧世代の残像」</h4>
                </div>
                
                <div className="bg-[#D4D0C8] rounded-[40px] p-6 md:p-12 border border-white/50 shadow-inner overflow-hidden opacity-80 scale-95 origin-right">
                  <div className="bg-[#C0C0C0] border-t-2 border-l-2 border-t-white border-l-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <div className="bg-[#000080] text-white text-[10px] px-2 py-1 flex justify-between items-center mb-1 select-none">
                      <span className="font-serif font-bold italic">誠信商事(株) 公式サイト</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3].map(v => <div key={v} className="w-4 h-4 bg-[#C0C0C0] border border-white text-black text-[9px] flex items-center justify-center font-bold">□</div>)}
                      </div>
                    </div>

                    <div className="bg-white border border-[#808080] p-6 font-serif min-h-[420px]">
                      <div className="text-center border-double border-b-4 border-red-800 pb-4 mb-6">
                        <h3 className="text-xl font-black text-red-900 tracking-tighter mb-1 italic">誠信商事株式会社</h3>
                        <p className="text-[9px] text-gray-600 font-bold italic underline">〜 信頼と実績で未来を創るパートナー 〜</p>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-1/3">
                          <div className="bg-[#EFEFEF] border border-[#808080] p-2 mb-4">
                            <ul className="text-[8px] text-blue-800 underline space-y-2">
                              <li>・トップページ</li>
                              <li>・事業内容案内</li>
                              <li>・会社概要・地図</li>
                              <li>・お問い合わせ</li>
                            </ul>
                          </div>
                          <div className="border border-[#808080] p-2 text-center bg-[#FFFFCC] flex flex-col items-center">
                            <span className="text-[7px]">Counter</span>
                            <span className="text-xs font-mono font-bold">001245</span>
                          </div>
                        </div>
                        <div className="w-2/3">
                          <div className="bg-red-50 border-2 border-red-500 p-2 mb-4">
                            <p className="text-[8px] font-bold text-red-700 underline mb-1">【更新】物流センター開設</p>
                            <p className="text-[7px] text-gray-800">横浜に最新の拠点をオープンしました。</p>
                          </div>
                          <div className="text-[9px] leading-relaxed text-black italic">
                            <p className="font-bold border-b border-gray-400 mb-2">■ 当社の強み</p>
                            <p>・国内海外、どこでも運びます</p>
                            <p>・創業以来の確かな実績</p>
                            <p>・丁寧なコンサルティング</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-12 overflow-hidden whitespace-nowrap border-t border-black/5 pt-4">
                        <motion.div
                          animate={{ x: [0, -400] }}
                          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                          className="text-[8px] text-gray-400 font-bold inline-block"
                        >
                          誠実な取引を心がけております。お電話お待ちしております。Tel: 03-XXXX-XXXX &nbsp;&nbsp;&nbsp;&nbsp; 誠実な取引を心がけております。お電話お待ちしております。Tel: 03-XXXX-XXXX
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* --- 矢印 --- */}
              <div className="flex flex-col items-center justify-center lg:w-[10%]">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  className="relative z-20"
                >
                  <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center shadow-2xl shadow-black/20 mb-6 border-4 border-white">
                    <svg className="w-10 h-10 text-white rotate-90 lg:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </div>
                </motion.div>
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-black text-black tracking-[0.2em] uppercase whitespace-nowrap">Digital Rebirth</span>
                  <div className="h-20 lg:h-52 w-px bg-gradient-to-b from-black/20 via-black to-transparent mt-4"></div>
                </div>
              </div>

              {/* --- AFTER --- */}
              <div className="w-full lg:w-[45%] flex flex-col">
                <div className="flex items-center gap-4 mb-8 justify-end lg:justify-start">
                  <h4 className="text-xl font-black tracking-tighter text-black italic">世界を味方にする「圧倒的信頼感」</h4>
                  <span className="px-6 py-2 bg-black text-white text-[11px] font-black rounded-full shadow-lg">AFTER</span>
                </div>

                <div className="bg-black text-white rounded-[40px] overflow-hidden group border border-white/10 shadow-2xl relative min-h-[520px] scale-105">
                  <div className="absolute inset-0 z-0">
                    <img 
                      src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=1200" 
                      alt="Modern Cargo Ship" 
                      className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                  </div>

                  <div className="relative z-10 flex flex-col h-full p-10 md:p-14">
                    <header className="flex justify-between items-center mb-16">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-black text-lg">S</div>
                        <div className="flex flex-col">
                          <span className="text-xs font-black tracking-tight leading-none mb-1.5 uppercase">誠信商事株式会社</span>
                          <span className="text-[8px] font-bold text-white/30 tracking-[0.3em] uppercase">Seishin Global</span>
                        </div>
                      </div>
                      <div className="w-5 h-5 rounded-full border border-white/20 animate-pulse"></div>
                    </header>

                    <main className="mt-auto">
                      <span className="text-[9px] font-black bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full mb-6 inline-block border border-white/20 uppercase tracking-widest">Premium Logistics</span>
                      <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-[1] mb-8">
                        物流を、<br />
                        <span className="text-white/20 italic">その先へ。</span>
                      </h3>
                      <p className="text-sm text-white/50 font-medium leading-relaxed max-w-[320px] mb-10">
                        1985年から培った伝統を最新のテクノロジーで再定義。私たちは、国境を超えた最適解を創造します。
                      </p>
                      
                      <div className="grid grid-cols-2 gap-8 pt-10 border-t border-white/10">
                        <div>
                          <p className="text-[8px] font-black text-white/20 tracking-widest uppercase mb-2">Hub</p>
                          <p className="text-sm font-black tracking-tight italic">YOKOHAMA HUB</p>
                        </div>
                        <div>
                          <p className="text-[8px] font-black text-white/20 tracking-widest uppercase mb-2">Network</p>
                          <p className="text-sm font-black tracking-tight italic">GLOBAL REACH</p>
                        </div>
                      </div>
                    </main>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* --- セクション3: 成長支援パッケージ --- */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <h2 className="text-sm font-black text-black/30 uppercase tracking-[0.4em] mb-10">Service 02</h2>
            <p className="text-6xl font-black text-black leading-[1.1] mb-10 tracking-tighter">
              HPは、成長の「起点」に過ぎない。
            </p>
            <p className="text-black/50 leading-relaxed text-xl font-medium max-w-4xl">
              サイトを作った後に直面する「人が来ない」「採用できない」という課題。
              私たちはHP制作からシームレスに、採用・SNS・マーケティングのプロが貴社を支援します。
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "採用コンサルティング",
                desc: "Indeedや求人媒体と連携。HPを『採用の最強の武器』に変え、自社採用比率を向上させます。",
                items: ["採用サイト構築", "Indeed/求人広告運用", "スカウト代行"]
              },
              {
                title: "SNS運用代行",
                desc: "Instagram/X/TikTokを活用し、認知を拡大。HPへの安定した流入経路を構築します。",
                items: ["投稿企画・作成", "アカウント分析", "インフルエンサー連携"]
              },
              {
                title: "マーケティング支援",
                desc: "WEB広告からSEO対策まで。HPを『24時間働く営業マン』へ進化させ、成果を最大化します。",
                items: ["リスティング広告", "MEO対策", "LPO(成約率改善)"]
              }
            ].map((pkg, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -15 }}
                className="p-12 border border-black/5 rounded-[50px] bg-slate-50 transition-all hover:shadow-2xl hover:bg-white group"
              >
                <h3 className="text-3xl font-black mb-8 tracking-tight group-hover:underline underline-offset-[12px]">{pkg.title}</h3>
                <p className="text-black/40 text-base leading-relaxed mb-12 font-medium">{pkg.desc}</p>
                <ul className="space-y-4">
                  {pkg.items.map(item => (
                    <li key={item} className="flex items-center text-sm font-black text-black/60">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mr-4"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServiceDetails;
