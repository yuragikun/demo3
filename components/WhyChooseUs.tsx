
import React from 'react';
import { motion } from 'framer-motion';

const WhyChooseUs: React.FC = () => {
  const plans = [
    {
      name: "Light",
      price: "30,000",
      pages: "3枚",
      revisions: "1回まで",
      desc: "スモールスタートに最適。まずは名刺代わりの1枚を。",
      highlight: false
    },
    {
      name: "Basic",
      price: "50,000",
      pages: "5枚",
      revisions: "無制限",
      desc: "標準的なビジネスサイトに。最も選ばれる推奨プラン。",
      highlight: true
    },
    {
      name: "Premium",
      price: "100,000",
      pages: "10枚",
      revisions: "無制限",
      desc: "情報量の多い本格的なコーポレートサイト向け。",
      highlight: false
    }
  ];

  const points = [
    {
      title: "超速1週間",
      label: "機会損失をゼロに",
      desc: "ヒアリングから公開まで最短1週間。独自のAI開発フローにより、他社の1/8の期間でビジネスを始動させます。"
    },
    {
      title: "初期費用5万円〜",
      label: "圧倒的なコストメリット",
      desc: "数十万円〜数百万円が当たり前の業界で、5〜10万円という破壊的な価格設定を実現。余剰資金を広告や採用へ回せます。"
    },
    {
      title: "更新無制限",
      label: "進化し続けるサイト",
      desc: "デザイン修正・写真差し替え・バナー追加。すべて回数無制限。常に最新の情報を発信し続けることが可能です。"
    }
  ];

  const comparisonData = [
    { label: "初期費用", a: "¥0", b: "¥0", our: "¥50,000" },
    { label: "月額費用", a: "¥10,000", b: "¥50,000", our: "¥0" },
    { label: "最低契約期間", a: "36ヶ月", b: "36ヶ月", our: "なし" },
    { label: "制作期間", a: "2ヶ月", b: "3ヶ月", our: "1週間" },
    { label: "トータルコスト", a: "¥360,000", b: "¥1,800,000", our: "¥50,000", highlight: true },
  ];

  return (
    <section id="philosophy" className="py-40 bg-white relative scroll-mt-24">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* --- Price Plans Section --- */}
        <div className="mb-40">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-sm font-bold text-black/40 uppercase tracking-[0.5em] mb-6">Price Plans</h2>
            <p className="text-4xl font-black tracking-tighter">目的に合わせた3つの選択肢</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative p-10 rounded-[40px] border transition-all duration-500 flex flex-col ${
                  plan.highlight 
                  ? 'bg-black text-white border-black shadow-2xl scale-105 z-10' 
                  : 'bg-slate-50/50 text-black border-black/10 hover:border-black/30'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-black px-4 py-1 rounded-full border border-black uppercase tracking-tighter">Best Value</div>
                )}
                <div className="mb-8">
                  <p className={`text-[10px] font-black tracking-widest uppercase mb-2 ${plan.highlight ? 'text-white/50' : 'text-black/40'}`}>
                    {plan.name} Plan
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-[14px] font-black">¥</span>
                    <span className="text-5xl font-black tracking-tighter italic">{plan.price}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-10 flex-1">
                  <div className={`flex items-center justify-between py-3 border-b ${plan.highlight ? 'border-white/10' : 'border-black/10'}`}>
                    <span className={`text-xs font-bold ${plan.highlight ? 'opacity-70' : 'text-black/60'}`}>制作ページ数</span>
                    <span className="text-sm font-black italic">{plan.pages}</span>
                  </div>
                  <div className={`flex items-center justify-between py-3 border-b ${plan.highlight ? 'border-white/10' : 'border-black/10'}`}>
                    <span className={`text-xs font-bold ${plan.highlight ? 'opacity-70' : 'text-black/60'}`}>修正回数</span>
                    <span className="text-sm font-black italic">{plan.revisions}</span>
                  </div>
                </div>

                <p className={`text-[11px] leading-relaxed font-bold mb-8 ${plan.highlight ? 'text-white/60' : 'text-black/50'}`}>
                  {plan.desc}
                </p>

                <div className={`mt-auto text-center py-4 rounded-full text-[10px] font-black tracking-[0.2em] uppercase transition-all ${
                  plan.highlight ? 'bg-white text-black hover:bg-slate-100' : 'bg-black text-white hover:bg-slate-800'
                }`}>
                  Select {plan.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- Market Comparison Section --- */}
        <div className="text-center mb-32">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-black/40 uppercase tracking-[0.5em] mb-12"
          >
            Market Comparison
          </motion.h2>

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <div className="min-w-[800px] grid grid-cols-4 gap-4 pb-12">
              {/* Header Row */}
              <div className="col-start-2 text-center p-4">
                <p className="text-[10px] font-black text-black/30 tracking-widest mb-2 uppercase">Company A</p>
                <p className="text-sm font-black text-black/50">サブスク型A社</p>
              </div>
              <div className="text-center p-4">
                <p className="text-[10px] font-black text-black/30 tracking-widest mb-2 uppercase">Company B</p>
                <p className="text-sm font-black text-black/50">コンサル型B社</p>
              </div>
              <div className="bg-black rounded-t-[30px] text-center p-6 flex flex-col justify-center items-center relative">
                <div className="absolute -top-4 bg-white text-black text-[9px] font-black px-4 py-1 rounded-full border border-black uppercase tracking-tighter">Reasonable</div>
                <p className="text-[10px] font-black text-white/50 tracking-widest mb-1 uppercase">Strategy & Code</p>
                <p className="text-sm font-black text-white italic">Our Service</p>
              </div>

              {/* Data Rows */}
              {comparisonData.map((row, i) => (
                <React.Fragment key={i}>
                  <div className={`flex items-center p-6 border-b border-black/10 ${i % 2 === 0 ? 'bg-slate-50/30' : ''} ${row.highlight ? 'pt-10' : ''}`}>
                    <span className={`text-xs font-black tracking-tighter ${row.highlight ? 'text-lg text-black' : 'text-black/60'}`}>
                      {row.label}
                    </span>
                  </div>
                  <div className={`flex items-center justify-center p-6 border-b border-black/10 ${i % 2 === 0 ? 'bg-slate-50/30' : ''} ${row.highlight ? 'pt-10' : ''}`}>
                    <span className={`font-bold text-slate-400 ${row.highlight ? 'text-xl line-through decoration-slate-300' : 'text-sm'}`}>{row.a}</span>
                  </div>
                  <div className={`flex items-center justify-center p-6 border-b border-black/10 ${i % 2 === 0 ? 'bg-slate-50/30' : ''} ${row.highlight ? 'pt-10' : ''}`}>
                    <span className={`font-bold text-slate-400 ${row.highlight ? 'text-xl line-through decoration-slate-300' : 'text-sm'}`}>{row.b}</span>
                  </div>
                  <div className={`flex items-center justify-center p-6 ${row.highlight ? 'bg-black text-white rounded-b-[30px] pb-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)]' : 'bg-black text-white border-b border-white/10'} transition-all duration-500`}>
                    <span className={`font-black italic ${row.highlight ? 'text-4xl text-white underline underline-offset-8' : 'text-lg'}`}>
                      {row.our}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
          
          <div className="mt-12 flex justify-center items-center gap-12 text-black/30">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full border-2 border-black/20"></div>
              <span className="text-[10px] font-black tracking-widest uppercase italic">Transparent Pricing</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full border-2 border-black/20"></div>
              <span className="text-[10px] font-black tracking-widest uppercase italic">No Long-term Contract</span>
            </div>
          </div>
        </div>

        {/* --- Why Choose Us Points --- */}
        <div className="grid md:grid-cols-3 gap-8">
          {points.map((point, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-12 bg-white border border-black/10 rounded-[40px] hover:border-black/30 transition-all duration-500 group"
            >
              <h4 className="text-xl font-black mb-6 text-black">{point.title}</h4>
              <p className="text-black/60 text-sm leading-relaxed mb-10 font-bold">{point.desc}</p>
              <div className="text-[10px] font-black tracking-[0.2em] uppercase text-black/40 border-t border-black/10 pt-6">
                {point.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
