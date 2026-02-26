import { useState, useEffect, useRef } from 'react'
import {
  Smile,
  Menu,
  X,
  Shield,
  Clock,
  Heart,
  Sparkles,
  Check,
  Star,
  ChevronDown,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Calendar,
  FileCheck,
} from 'lucide-react'

const navLinks = [
  { href: '#features', label: 'Услуги' },
  { href: '#how', label: 'Как мы работаем' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#pricing', label: 'Цены' },
  { href: '#faq', label: 'FAQ' },
]

const features = [
  {
    icon: Shield,
    title: 'Безопасность и стерильность',
    desc: 'Европейские протоколы дезинфекции и одноразовые расходники для вашего спокойствия.',
  },
  {
    icon: Clock,
    title: 'Запись онлайн 24/7',
    desc: 'Выберите удобное время на сайте — подтверждение за минуту, без звонков.',
  },
  {
    icon: Heart,
    title: 'Безболезненное лечение',
    desc: 'Современная анестезия и бережный подход. Лечим так, чтобы вы улыбались.',
  },
  {
    icon: Sparkles,
    title: 'Эстетика и импланты',
    desc: 'Виниры, отбеливание, имплантация — возвращаем красоту и функцию улыбки.',
  },
]

const stats = [
  { value: 15, suffix: 'K+', label: 'Довольных пациентов' },
  { value: 98, suffix: '%', label: 'Рекомендуют нас' },
  { value: 12, suffix: '+', label: 'Лет на рынке' },
  { value: 4.9, suffix: '', label: 'Рейтинг клиники' },
]

const steps = [
  {
    icon: Calendar,
    title: 'Запишитесь онлайн',
    desc: 'Выберите услугу и удобное время в один клик.',
  },
  {
    icon: FileCheck,
    title: 'Консультация и план',
    desc: 'Осмотр, диагностика и прозрачный план лечения.',
  },
  {
    icon: Smile,
    title: 'Здоровая улыбка',
    desc: 'Лечение и рекомендации. Вы — наш лучший отзыв.',
  },
]

const testimonials = [
  { name: 'Анна К.', role: 'Пациент', quote: 'Наконец-то нашла клинику, где не страшно. Всё объяснили, сделали аккуратно. Рекомендую!', rating: 5, color: 'from-cyan-500 to-teal-500' },
  { name: 'Михаил В.', role: 'Пациент', quote: 'Ставил импланты — процесс прозрачный, результат отличный. Цены адекватные.', rating: 5, color: 'from-emerald-500 to-cyan-500' },
  { name: 'Елена С.', role: 'Пациент', quote: 'Детский приём на высоте. Ребёнок больше не боится стоматолога. Спасибо команде!', rating: 5, color: 'from-teal-500 to-emerald-500' },
]

const plans = [
  {
    name: 'Базовый',
    desc: 'Профилактика и лечение',
    monthly: 2990,
    yearly: 2490,
    features: ['Осмотр и консультация', 'Профессиональная гигиена', 'Лечение кариеса', 'Рентген-диагностика'],
    popular: false,
  },
  {
    name: 'Про',
    desc: 'Расширенный уход',
    monthly: 5990,
    yearly: 4990,
    features: ['Всё из Базового', 'Отбеливание зубов', 'Лечение каналов', 'Пародонтология', 'Скидка 10% на импланты'],
    popular: true,
  },
  {
    name: 'Семейный',
    desc: 'Для всей семьи',
    monthly: 9990,
    yearly: 7990,
    features: ['Всё из Про', 'Детская стоматология', 'Ортодонтия', 'Имплантация', 'Рассрочка 0%'],
    popular: false,
  },
]

const faqItems = [
  { q: 'Как записаться на приём?', a: 'Через форму на сайте или по телефону. Онлайн-запись доступна 24/7 — мы перезвоним для подтверждения.' },
  { q: 'Используете ли вы обезболивание?', a: 'Да. Применяем современную анестезию, подбираем индивидуально. Лечение проходит комфортно.' },
  { q: 'Есть ли рассрочка?', a: 'Да. Рассрочка 0% на имплантацию и ортодонтию до 12 месяцев без переплат.' },
  { q: 'Работаете с детьми?', a: 'Да. У нас есть детский стоматолог и адаптированный приём, чтобы ребёнок не боялся.' },
  { q: 'Какие гарантии на лечение?', a: 'Гарантия на пломбы и работы — до 2 лет. На импланты — по договору (от 5 лет).' },
  { q: 'Как подготовиться к первому визиту?', a: 'Достаточно прийти в назначенное время. Если есть снимки или выписки — возьмите с собой.' },
]

const footerNav = [
  { title: 'Услуги', links: ['Лечение', 'Имплантация', 'Отбеливание', 'Дети'] },
  { title: 'Клиника', links: ['О нас', 'Врачи', 'Лицензии', 'Контакты'] },
  { title: 'Пациентам', links: ['Запись', 'Цены', 'Отзывы', 'FAQ'] },
  { title: 'Документы', links: ['Политика', 'Оферта', 'Cookie'] },
]

function AnimatedCounter({ value, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
          const isFloat = typeof value === 'number' && value % 1 !== 0
          const end = isFloat ? value : Math.round(value)
          const start = 0
          const startTime = performance.now()
          const step = (now) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(start + (end - start) * eased)
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, duration, started])

  return (
    <span ref={ref}>
      {typeof value === 'number' && value % 1 !== 0 ? count.toFixed(1) : Math.round(count)}{suffix}
    </span>
  )
}

function useScrollTrigger(threshold = 0.1) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, visible }
}

export default function App() {
  const [scrollY, setScrollY] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [pricingYearly, setPricingYearly] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const [email, setEmail] = useState('')
  const heroRef = useRef(null)
  const heroVisible = useRef(true)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navScrolled = scrollY > 50

  const section1 = useScrollTrigger(0.08)
  const section2 = useScrollTrigger(0.08)
  const section3 = useScrollTrigger(0.08)
  const section4 = useScrollTrigger(0.08)
  const section5 = useScrollTrigger(0.08)
  const section6 = useScrollTrigger(0.08)
  const section7 = useScrollTrigger(0.08)
  const section8 = useScrollTrigger(0.08)
  const section9 = useScrollTrigger(0.08)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#08080f] text-white antialiased" style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}>
      <style>{`
        :root {
          --bg-primary: #08080f;
          --accent-from: #06b6d4;
          --accent-to: #10b981;
          --card-bg: rgba(255,255,255,0.05);
          --border: rgba(255,255,255,0.12);
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-25px, -25px); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
        @keyframes grid-pulse {
          0%, 100% { opacity: 0.03; }
          50% { opacity: 0.08; }
        }
        .hero-anim { animation: fadeInUp 0.8s ease-out forwards; }
        .hero-anim-1 { animation-delay: 0.1s; opacity: 0; }
        .hero-anim-2 { animation-delay: 0.25s; opacity: 0; }
        .hero-anim-3 { animation-delay: 0.4s; opacity: 0; }
        .hero-anim-4 { animation-delay: 0.55s; opacity: 0; }
        .hero-anim-5 { animation-delay: 0.7s; opacity: 0; }
        .blob-float { animation: float 15s ease-in-out infinite; }
        .blob-float-2 { animation: float2 18s ease-in-out infinite; }
        .blob-pulse { animation: pulse-glow 8s ease-in-out infinite; }
        .grid-bg { animation: grid-pulse 4s ease-in-out infinite; }
        .section-reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.7s ease-out, transform 0.7s ease-out;
        }
        .section-reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .btn-glow:hover {
          transform: scale(1.05);
          box-shadow: 0 0 30px rgba(6, 182, 212, 0.5), 0 0 60px rgba(16, 185, 129, 0.3);
        }
        .card-hover:hover {
          transform: scale(1.03) translateY(-4px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(6, 182, 212, 0.2);
        }
        .accordion-content {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s ease-out;
        }
        .accordion-content.open { max-height: 500px; }
        .accordion-chevron { transition: transform 0.3s ease; }
        .accordion-chevron.open { transform: rotate(180deg); }
        .drawer-enter { animation: fadeInUp 0.3s ease-out; }
      `}</style>

      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          navScrolled ? 'bg-[#08080f]/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-white font-bold text-lg">
            <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center">
              <Smile className="w-5 h-5 text-white" />
            </span>
            DentaCare
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href.slice(1))}
                className="text-sm text-white/80 hover:text-white transition"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="hidden md:block">
            <button
              onClick={() => scrollTo('pricing')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold text-sm btn-glow transition shadow-lg"
            >
              Записаться
            </button>
          </div>
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Меню"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-[#08080f]/95 backdrop-blur-xl border-b border-white/10 drawer-enter">
            <div className="px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href.slice(1))}
                  className="text-left py-3 text-white/90 hover:text-white"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo('pricing')}
                className="mt-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold"
              >
                Записаться
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 gap-px max-w-6xl mx-auto opacity-[0.04] grid-bg" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)' }} />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/20 blob-float blob-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-emerald-500/20 blob-float-2 blob-pulse" style={{ animationDelay: '-5s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-teal-500/15 blob-float" style={{ animationDelay: '-10s' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="hero-anim hero-anim-1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
              Улыбка, которой
            </span>
            <br />
            <span className="text-white">можно гордиться</span>
          </h1>
          <p className="hero-anim hero-anim-2 mt-6 text-lg sm:text-xl text-white/70 max-w-2xl mx-auto">
            Современная стоматология без страха и боли. Запись онлайн, прозрачные цены и забота о каждом пациенте.
          </p>
          <div className="hero-anim hero-anim-3 mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollTo('pricing')}
              className="min-h-[44px] px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold btn-glow transition shadow-lg"
            >
              Записаться на приём
            </button>
            <button
              onClick={() => scrollTo('how')}
              className="min-h-[44px] px-8 py-3 rounded-xl border border-white/20 text-white/90 hover:bg-white/5 hover:border-white/30 transition"
            >
              Как мы работаем
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className={`section-reveal ${section1.visible ? 'visible' : ''}`} ref={section1.ref}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Почему выбирают нас</h2>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">Комфорт, безопасность и результат — в каждой детали.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-white/10 bg-white/5 card-hover transition-all duration-300"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16">
        <div className="absolute inset-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent top-0" />
        <div className={`section-reveal ${section2.visible ? 'visible' : ''}`} ref={section2.ref}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute inset-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent bottom-0" />
      </section>

      {/* How it works */}
      <section id="how" className={`section-reveal ${section3.visible ? 'visible' : ''}`} ref={section3.ref}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Как это работает</h2>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">Три простых шага до здоровой улыбки.</p>
          </div>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 md:gap-4 relative">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col md:flex-1 items-center text-center md:flex-row md:justify-center md:gap-4">
                <div className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {i + 1}
                  </div>
                  <div className="mt-4 w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto">
                    <step.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-white/60 text-sm max-w-xs">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block self-center flex-shrink-0 w-12 lg:w-20 h-px bg-gradient-to-r from-cyan-500/50 to-emerald-500/50 rounded" aria-hidden />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className={`section-reveal ${section4.visible ? 'visible' : ''}`} ref={section4.ref}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Отзывы пациентов</h2>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">Тысячи довольных улыбок.</p>
          </div>
          <div className="overflow-x-auto pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:overflow-visible">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-w-0 md:min-w-full" style={{ minWidth: 'min(100%, 320px * 3 + 2rem)' }}>
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[min(100%,320px)] md:w-auto p-6 rounded-2xl border border-white/10 bg-white/5 card-hover transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold`}>
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-sm text-white/60">{t.role}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-white/80 text-sm italic">&ldquo;{t.quote}&rdquo;</p>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={`section-reveal ${section5.visible ? 'visible' : ''}`} ref={section5.ref}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Тарифы и абонементы</h2>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">Выберите удобный формат — платите выгоднее при годовой оплате.</p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <span className={`text-sm ${!pricingYearly ? 'text-white' : 'text-white/50'}`}>Месяц</span>
              <button
                onClick={() => setPricingYearly(!pricingYearly)}
                className={`relative w-12 h-6 rounded-full transition ${pricingYearly ? 'bg-gradient-to-r from-cyan-500 to-emerald-500' : 'bg-white/20'}`}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition left-1 ${pricingYearly ? 'left-7' : ''}`} />
              </button>
              <span className={`text-sm ${pricingYearly ? 'text-white' : 'text-white/50'}`}>Год <span className="text-cyan-400 text-xs">−17%</span></span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative p-6 rounded-2xl border transition-all duration-300 card-hover ${
                  plan.popular
                    ? 'border-cyan-500/50 bg-gradient-to-b from-cyan-500/10 to-transparent scale-100 md:scale-105 shadow-xl shadow-cyan-500/10'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 text-xs font-semibold text-white">
                    Популярный
                  </span>
                )}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-sm text-white/60 mt-1">{plan.desc}</p>
                <p className="mt-4 text-3xl font-bold text-white">
                  {(pricingYearly ? plan.yearly : plan.monthly).toLocaleString('ru-RU')} ₽
                  <span className="text-sm font-normal text-white/50">/мес</span>
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-white/80">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`mt-6 w-full py-3 rounded-xl font-semibold transition min-h-[44px] ${
                    plan.popular
                      ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-white btn-glow'
                      : 'border border-white/20 text-white hover:bg-white/5'
                  }`}
                >
                  Выбрать
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`section-reveal ${section6.visible ? 'visible' : ''}`} ref={section6.ref}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Частые вопросы</h2>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">Ответы на то, что вы хотели спросить.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {faqItems.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/10 bg-white/5 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left"
                >
                  <span className="font-medium text-white pr-4">{item.q}</span>
                  <ChevronDown className={`w-5 h-5 text-white/60 flex-shrink-0 accordion-chevron ${openFaq === i ? 'open' : ''}`} />
                </button>
                <div className={`accordion-content ${openFaq === i ? 'open' : ''}`}>
                  <p className="px-5 pb-4 text-sm text-white/60">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section id="cta" className={`section-reveal ${section7.visible ? 'visible' : ''}`} ref={section7.ref}>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-cyan-600/90 via-teal-600/90 to-emerald-600/90 p-8 sm:p-12 lg:p-16">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3" />
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Готовы к здоровой улыбке?
              </h2>
              <p className="mt-4 text-white/90">
                Оставьте email — пришлём памятку по уходу и скидку 10% на первый приём.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 min-h-[44px] px-4 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-3 rounded-xl bg-white text-cyan-800 font-semibold hover:bg-white/95 transition"
                >
                  Подписаться
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`section-reveal ${section8.visible ? 'visible' : ''}`} ref={section8.ref}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <a href="#" className="flex items-center gap-2 text-white font-bold text-lg mb-4">
                <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center">
                  <Smile className="w-5 h-5 text-white" />
                </span>
                DentaCare
              </a>
              <p className="text-sm text-white/60 max-w-xs">
                Современная стоматология с заботой о каждом пациенте. Здоровые зубы — счастливая улыбка.
              </p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-cyan-500/50 transition" aria-label="Github"><Github className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-cyan-500/50 transition" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-cyan-500/50 transition" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-cyan-500/50 transition" aria-label="Instagram"><Instagram className="w-5 h-5" /></a>
              </div>
            </div>
            {footerNav.map((col, i) => (
              <div key={i}>
                <h4 className="font-semibold text-white mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-white/60 hover:text-white transition">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/50">
            © {new Date().getFullYear()} DentaCare. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  )
}
