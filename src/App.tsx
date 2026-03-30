import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronDown, Mail, MessageCircle, Phone, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from './i18n';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, lang, setLang } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-milky/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="font-serif text-xl tracking-wide text-graphite">
          {t('nav.practice')}
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-light text-graphite/80">
          <a href="#expertise" className="hover:text-sage transition-colors">{t('nav.expertise')}</a>
          <a href="#process" className="hover:text-sage transition-colors">{t('nav.process')}</a>
          <a href="#about" className="hover:text-sage transition-colors">{t('nav.about')}</a>
          <a href="#format" className="hover:text-sage transition-colors">{t('nav.format')}</a>
          <a href="#faq" className="hover:text-sage transition-colors">{t('nav.faq')}</a>
        </nav>
        
        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => setLang(lang === 'ru' ? 'ka' : 'ru')}
            className="text-sm font-medium text-graphite/60 hover:text-sage transition-colors uppercase tracking-widest"
          >
            {lang === 'ru' ? 'KA' : 'RU'}
          </button>
          <a href="#contact" className="text-sm uppercase tracking-wider font-medium text-graphite hover:text-sage transition-colors">
            {t('nav.contact')}
          </a>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={() => setLang(lang === 'ru' ? 'ka' : 'ru')}
            className="text-sm font-medium text-graphite/60 hover:text-sage transition-colors uppercase tracking-widest"
          >
            {lang === 'ru' ? 'KA' : 'RU'}
          </button>
          <button className="text-graphite" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-milky border-t border-graphite/10 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 space-y-4 text-graphite/80 font-light">
              <a href="#expertise" onClick={() => setMobileMenuOpen(false)}>{t('nav.expertise')}</a>
              <a href="#process" onClick={() => setMobileMenuOpen(false)}>{t('nav.process')}</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>{t('nav.about')}</a>
              <a href="#format" onClick={() => setMobileMenuOpen(false)}>{t('nav.format')}</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>{t('nav.faq')}</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-sage font-medium">{t('nav.contact')}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-sage-light/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-deepblue/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-[1.1] tracking-tight text-graphite mb-8"
          >
            {t('hero.title1')}<span className="italic text-sage">{t('hero.title2')}</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-graphite/80 max-w-2xl mb-12 font-light leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 bg-graphite text-milky rounded-full hover:bg-deepblue transition-colors duration-300 text-sm uppercase tracking-wider font-medium">
              {t('hero.btn.book')}
            </a>
            <a href="#process" className="inline-flex items-center justify-center px-8 py-4 border border-graphite/20 text-graphite rounded-full hover:bg-graphite/5 transition-colors duration-300 text-sm uppercase tracking-wider font-medium">
              {t('hero.btn.process')}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  const { t } = useLanguage();
  
  const items = [
    t('expertise.1'),
    t('expertise.2'),
    t('expertise.3'),
    t('expertise.4'),
    t('expertise.5'),
    t('expertise.6'),
    t('expertise.7'),
    t('expertise.8')
  ];

  return (
    <section id="expertise" className="py-24 md:py-32 bg-white/50">
      <div className="container mx-auto px-6">
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-serif font-light text-graphite mb-4">{t('expertise.title')}</h2>
          <div className="w-12 h-[1px] bg-sage" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-milky border border-graphite/5 hover:border-sage/30 transition-colors duration-300"
            >
              <div className="w-8 h-8 rounded-full bg-sage-light flex items-center justify-center mb-6 text-sage font-serif italic text-sm">
                0{i + 1}
              </div>
              <h3 className="text-lg font-medium text-graphite leading-snug">{item}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const { t } = useLanguage();

  const steps = [
    { title: t('process.step1.title'), desc: t('process.step1.desc') },
    { title: t('process.step2.title'), desc: t('process.step2.desc') },
    { title: t('process.step3.title'), desc: t('process.step3.desc') },
    { title: t('process.step4.title'), desc: t('process.step4.desc') }
  ];

  return (
    <section id="process" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
            <h2 className="text-3xl md:text-5xl font-serif font-light text-graphite mb-6">{t('process.title')}</h2>
            <p className="text-graphite/70 font-light mb-8">
              {t('process.subtitle')}
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 text-sage hover:text-deepblue transition-colors font-medium text-sm uppercase tracking-wider">
              {t('process.btn')} <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          
          <div className="lg:col-span-8">
            <div className="space-y-12">
              {steps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative pl-8 md:pl-0"
                >
                  <div className="md:grid md:grid-cols-12 md:gap-8 items-start">
                    <div className="md:col-span-3 mb-4 md:mb-0">
                      <span className="text-4xl md:text-5xl font-serif italic text-sage/40">0{i + 1}</span>
                    </div>
                    <div className="md:col-span-9">
                      <h3 className="text-xl font-medium text-graphite mb-3">{step.title}</h3>
                      <p className="text-graphite/70 font-light leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                  {i !== 3 && <div className="hidden md:block absolute left-[10%] top-16 bottom-[-3rem] w-[1px] bg-graphite/10" />}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const { t } = useLanguage();

  const tags = [
    t('about.tag1'),
    t('about.tag2'),
    t('about.tag3'),
    t('about.tag4'),
    t('about.tag5')
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-deepblue text-milky">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-white/5"
          >
            <img 
              src="https://i.imgur.com/frhHXkZ.jpeg" 
              alt="Фотография психолога" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-sage/20 to-transparent mix-blend-overlay pointer-events-none" />
          </motion.div>
          
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-light mb-8">{t('about.title')}</h2>
            <div className="space-y-6 text-milky/80 font-light leading-relaxed text-lg">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-3">
              {tags.map((tag, i) => (
                <span key={i} className="px-4 py-2 rounded-full border border-milky/20 text-sm font-light text-milky/90">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  const { t } = useLanguage();

  return (
    <section className="py-24 md:py-32 border-b border-graphite/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-sm uppercase tracking-widest text-sage font-medium mb-8">{t('edu.title')}</h3>
            <div className="p-8 border border-graphite/10 rounded-2xl bg-white/30">
              <div className="text-2xl font-serif mb-2">{t('edu.school')}</div>
              <div className="text-graphite/70 mb-6">{t('edu.program')}</div>
              <div className="flex gap-6 text-sm text-graphite/50 mb-8">
                <span>{t('edu.hours')}</span>
                <span>{t('edu.year')}</span>
              </div>
              <div className="rounded-xl overflow-hidden border border-graphite/10">
                <img 
                  src="https://i.imgur.com/NW6WGQx.jpeg" 
                  alt="Сертификат" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm uppercase tracking-widest text-sage font-medium mb-8">{t('edu.approach')}</h3>
            <ul className="space-y-6">
              {[
                t('edu.method1'),
                t('edu.method2'),
                t('edu.method3'),
                t('edu.method4')
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-sage mt-2.5 shrink-0" />
                  <span className="text-lg text-graphite/80 font-light">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Format() {
  const { t } = useLanguage();

  return (
    <section id="format" className="py-24 md:py-32 bg-sage-light/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-light text-graphite mb-6">{t('format.title')}</h2>
          <p className="text-graphite/70 font-light">
            {t('format.subtitle')}
          </p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto bg-milky rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white"
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-8 pb-8 border-b border-graphite/10">
            <div>
              <h3 className="text-2xl font-serif mb-2">{t('format.card.title')}</h3>
              <div className="text-graphite/60 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sage" /> {t('format.card.online')}
              </div>
            </div>
            <div className="text-left md:text-right">
              <div className="text-2xl md:text-3xl font-light text-graphite">{t('format.card.price')}</div>
              <div className="text-sm text-graphite/50 mt-1">{t('format.card.time')}</div>
            </div>
          </div>
          
          <div className="text-sm text-graphite/60 font-light mb-4">
            {t('format.card.payment')}
          </div>
          
          <div className="text-sm text-graphite/60 font-light mb-8 bg-sage-light/30 p-4 rounded-xl">
            {t('format.card.note')}
          </div>
          
          <a href="#contact" className="block w-full py-4 bg-graphite text-milky text-center rounded-full hover:bg-deepblue transition-colors text-sm uppercase tracking-wider font-medium">
            {t('format.btn')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const faqs = [
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: t('faq.a3') },
    { q: t('faq.q4'), a: t('faq.a4') },
    { q: t('faq.q5'), a: t('faq.a5') },
    { q: t('faq.q6'), a: t('faq.a6') }
  ];

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-serif font-light text-graphite mb-12 text-center">{t('faq.title')}</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-graphite/10">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
              >
                <span className="text-lg font-medium text-graphite pr-8">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-graphite/50 transition-transform duration-300 shrink-0 ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-graphite/70 font-light leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [method, setMethod] = useState('');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !method) return;

    const phone = '995557448161';
    const text = `Здравствуйте! Меня зовут ${name}.
Удобный способ связи: ${method}.
Моя ситуация: ${desc}`;
    
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${phone}?text=${encodedText}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-deepblue text-milky relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sage/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-light mb-6 leading-tight">
              {t('contact.title1')}<span className="italic text-sage-light">{t('contact.title2')}</span>
            </h2>
            <p className="text-xl text-milky/70 font-light mb-12 max-w-md">
              {t('contact.subtitle')}
            </p>
            
            <div className="space-y-6">
              <a href="https://t.me/st0rm1she" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-milky/80 hover:text-milky transition-colors group">
                <div className="w-12 h-12 rounded-full border border-milky/20 flex items-center justify-center group-hover:border-sage transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <span className="font-light tracking-wide">Telegram: @st0rm1she</span>
              </a>
              <a href="https://wa.me/995557448161" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-milky/80 hover:text-milky transition-colors group">
                <div className="w-12 h-12 rounded-full border border-milky/20 flex items-center justify-center group-hover:border-sage transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="font-light tracking-wide">WhatsApp: +995 557 44 81 61</span>
              </a>
              <a href="mailto:seekerauthor@gmail.com" className="flex items-center gap-4 text-milky/80 hover:text-milky transition-colors group">
                <div className="w-12 h-12 rounded-full border border-milky/20 flex items-center justify-center group-hover:border-sage transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="font-light tracking-wide">Email: seekerauthor@gmail.com</span>
              </a>
            </div>
          </div>
          
          <div className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm">
            <h3 className="text-2xl font-serif mb-8">{t('contact.form.title')}</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-light text-milky/60 mb-2">{t('contact.form.name')}</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border-b border-milky/20 py-3 text-milky focus:outline-none focus:border-sage transition-colors" 
                  placeholder={t('contact.form.name.ph')} 
                />
              </div>
              <div>
                <label className="block text-sm font-light text-milky/60 mb-2">{t('contact.form.method')}</label>
                <input 
                  type="text" 
                  required
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full bg-transparent border-b border-milky/20 py-3 text-milky focus:outline-none focus:border-sage transition-colors" 
                  placeholder={t('contact.form.method.ph')} 
                />
              </div>
              <div>
                <label className="block text-sm font-light text-milky/60 mb-2">{t('contact.form.desc')}</label>
                <textarea 
                  rows={3} 
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full bg-transparent border-b border-milky/20 py-3 text-milky focus:outline-none focus:border-sage transition-colors resize-none" 
                  placeholder={t('contact.form.desc.ph')} 
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-milky text-deepblue rounded-full hover:bg-sage-light transition-colors text-sm uppercase tracking-wider font-medium mt-4"
              >
                {t('contact.form.btn')}
              </button>
              <p className="text-xs text-milky/40 font-light text-center mt-4">
                {t('contact.form.note')}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-8 border-t border-graphite/10 text-center text-sm text-graphite/40 font-light">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>{t('footer.copy')}</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-graphite transition-colors">{t('footer.privacy')}</a>
          <a href="#" className="hover:text-graphite transition-colors">{t('footer.terms')}</a>
        </div>
      </div>
    </footer>
  );
}

function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <a href="#contact" className="flex items-center gap-3 bg-sage text-milky px-6 py-4 rounded-full shadow-xl hover:bg-deepblue transition-colors duration-300">
            <span className="text-sm uppercase tracking-wider font-medium">{t('sticky.btn')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-milky selection:bg-sage/20 selection:text-graphite">
      <Header />
      <main>
        <Hero />
        <Expertise />
        <Process />
        <About />
        <Education />
        <Format />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
