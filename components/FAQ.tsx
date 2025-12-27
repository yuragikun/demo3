
import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "なぜ5〜10万円という驚きの低価格なのですか？",
      answer: "最新のAI開発フローと独自のモジュール化技術により、従来の制作現場で発生していた『無駄な手作業』を80%以上カットしました。品質は落とさず、圧倒的な効率化によってこの価格を実現しています。"
    },
    {
      question: "「デザイン更新し放題」は本当にずっと無料ですか？",
      answer: "はい。テキストの修正、画像の差し替え、新しいバナーの追加、レイアウトの微調整などはすべて月額プラン内で回数無制限で対応します。サイトを常に『最新の状態』に保つことが、私たちのミッションです。"
    },
    {
      question: "採用支援やSNS運用はどのような効果がありますか？",
      answer: "HPは『受け皿』です。そこに優秀な人材や見込み客を集めるための『入り口』を作るのが採用・SNS支援です。自社サイトとSNSが連携することで、広告費を抑えながら継続的な成果を生み出す仕組みが整います。"
    },
    {
      question: "ITの知識が全くなくても大丈夫ですか？",
      answer: "もちろんです。難しい専門用語は一切使いません。貴社のビジネスの強みを伺い、最適な構成案からドメイン、サーバーの相談までプロフェッショナルがフルサポートいたします。"
    }
  ];

  return (
    <section id="faq" className="py-40 bg-white scroll-mt-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row gap-20">
          <div className="md:w-1/3">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">よくあるご質問</h2>
            <p className="text-4xl font-black text-slate-900 leading-tight tracking-tighter">不安を解消し、<br />一歩先へ。</p>
          </div>
          
          <div className="md:w-2/3 space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-slate-100 pb-8">
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full text-left py-4 font-bold text-xl text-slate-900 flex justify-between items-center group"
                >
                  <span className="group-hover:translate-x-2 transition-transform duration-300">{faq.question}</span>
                  <div className={`w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center transition-transform duration-300 ${openIndex === i ? 'rotate-45 bg-slate-900 text-white' : ''}`}>
                    <span className="text-xl">+</span>
                  </div>
                </button>
                {openIndex === i && (
                  <div className="py-4 text-slate-500 leading-relaxed font-medium pr-12">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
