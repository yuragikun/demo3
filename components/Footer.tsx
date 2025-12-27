
import React from 'react';

const Footer: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { label: 'サービス', href: '#services' },
    { label: '他社比較', href: '#philosophy' },
    { label: '制作の流れ', href: '#workflow' },
    { label: 'FAQ', href: '#faq' },
    { label: 'お見積もり', href: '#contact' }
  ];

  return (
    <footer className="bg-white pt-40 pb-20 border-t border-black/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24">
          <div className="mb-16 md:mb-0">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-8 h-8 bg-black rounded-full"></div>
              <span className="text-2xl font-black tracking-tighter text-black uppercase">Re:</span>
            </div>
            <p className="text-base text-black/40 font-medium max-w-sm leading-relaxed">
              最短1週間、5万円からの次世代HP制作代行。<br />採用・SNS・マーケティングまで一気通貫で支援。
            </p>
          </div>
          
          <nav className="grid grid-cols-2 md:grid-cols-3 gap-x-20 gap-y-6">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="text-sm font-bold text-black/50 hover:text-black transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        
        <div className="pt-16 border-t border-black/5 flex flex-col md:flex-row justify-between items-center text-[11px] font-bold text-black/20 tracking-widest uppercase">
          <p>© {new Date().getFullYear()} Re: Inc. / Tokyo, Japan</p>
          <div className="flex space-x-10 mt-8 md:mt-0">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Legal Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
