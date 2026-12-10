import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import {
  Menu,
  X,
  Phone,
  MapPin,
  CheckCircle2,
  FileCheck2,
  Landmark,
  DraftingCompass,
  HardHat,
  ClipboardCheck,
  ArrowRight,
  Flame,
  Send,
  MessageCircle,
  Users,
  ChevronRight,
} from 'lucide-react';
import RequestModal from '@/components/RequestModal';
import CostCalculator, { type CalculatorResult } from '@/components/CostCalculator';
import Reveal from '@/components/Reveal';
import {
  PHONE,
  PHONE_HREF,
  ADDRESS,
  LOGO_URL,
  YANDEX_MAP_EMBED,
  YANDEX_MAP_LINK,
  SOCIALS,
  NAV_LINKS,
  DIRECTIONS,
  SERVICES,
  PROJECTS,
  PROJECT_CATEGORIES,
  WORK_STEPS,
  SOFTWARE,
  NEWS,
  ADVANTAGES,
  STATS,
  CLIENTS,
  HERO_IMAGE,
  ABOUT_IMAGE,
} from '@/data/content';

const SERVICE_ICONS = [DraftingCompass, FileCheck2, HardHat, Landmark, Flame];

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <span className="flex items-center rounded-lg bg-navy-800 px-3 py-1.5">
        <img src={LOGO_URL} alt="ПБ БАЗИС — проектное бюро" className="h-8 w-auto sm:h-9" />
      </span>
    </a>
  );
}

function SocialIcon({ id }: { id: string }) {
  if (id === 'telegram') return <Send size={18} />;
  if (id === 'whatsapp') return <MessageCircle size={18} />;
  return <Users size={18} />;
}

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const openModal = useCallback(() => {
    setMenuOpen(false);
    setModalOpen(true);
  }, []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <div className="min-h-screen bg-white font-sans text-navy-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-6 xl:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-stone-600 transition-colors hover:text-navy-900"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 text-sm font-semibold transition-colors hover:text-accent-600"
            >
              <Phone size={16} className="text-accent-600" />
              {PHONE}
            </a>
            <button
              onClick={openModal}
              className="rounded-lg bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-700"
            >
              Рассчитать стоимость
            </button>
          </div>
          <button
            className="lg:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Меню"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-stone-200 bg-white px-4 pb-6 pt-2 lg:hidden">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-base font-medium text-stone-700"
              >
                {l.label}
              </a>
            ))}
            <a href={PHONE_HREF} className="mt-2 flex items-center gap-2 py-2.5 font-semibold">
              <Phone size={16} className="text-accent-600" /> {PHONE}
            </a>
            <button
              onClick={openModal}
              className="mt-3 w-full rounded-lg bg-accent-600 px-5 py-3 font-semibold text-white"
            >
              Рассчитать стоимость
            </button>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden bg-navy-900">
          <img
            src={HERO_IMAGE}
            alt="Строительная площадка"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/85 to-navy-900/40" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-400">
                Проектное бюро · Санкт-Петербург
              </p>
              <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Проектирование зданий и сооружений
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-300">
                Комплексный подход для инвесторов и застройщиков — реализуем проекты любой
                сложности и масштаба, от концепции до ввода в эксплуатацию.
              </p>
              <ul className="mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
                {[
                  'Работаем по договору',
                  'Гарантия 5 лет',
                  'Соблюдаем сроки',
                  'Лицензия Минкультуры РФ',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-stone-100">
                    <CheckCircle2 size={18} className="shrink-0 text-accent-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-4">
                <button
                  onClick={openModal}
                  className="rounded-lg bg-accent-600 px-7 py-3.5 font-semibold text-white transition-all hover:bg-accent-700 hover:shadow-lg hover:shadow-accent-600/25"
                >
                  Рассчитать стоимость
                </button>
                <a
                  href="#projects"
                  className="rounded-lg border border-stone-400/60 px-7 py-3.5 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Смотреть объекты
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-stone-200 bg-stone-50">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="text-center">
                  <div className="font-heading text-3xl font-bold text-accent-600 sm:text-4xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm text-stone-600">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Reveal>
              <div>
                <SectionTitle eyebrow="О компании" title="Полный цикл «под ключ»" />
                <p className="mt-6 leading-relaxed text-stone-600">
                  Компания «ПБ БАЗИС» работает на рынке инженерных изысканий, проектирования и
                  строительства более двадцати лет. Мы реализовали свыше 200 проектов — от
                  небольших частных домов до крупных промышленных комплексов и объектов
                  культурного наследия.
                </p>
                <p className="mt-4 leading-relaxed text-stone-600">
                  Главный принцип нашей работы — полный цикл «под ключ»: от первых геологических
                  изысканий на участке до финального акта ввода объекта в эксплуатацию. Заказчику
                  не нужно координировать нескольких подрядчиков — с нами он получает единую точку
                  ответственности.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {['СРО: допуск к проектным работам', 'Лицензия Минкультуры РФ', 'НОПРИЗ, НОСТРОЙ'].map(
                    (badge) => (
                      <span
                        key={badge}
                        className="rounded-full border border-stone-300 bg-stone-50 px-4 py-1.5 text-sm font-medium text-stone-700"
                      >
                        {badge}
                      </span>
                    )
                  )}
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="relative">
                <img
                  src={ABOUT_IMAGE}
                  alt="Проектировщик за работой"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
                />
                <div className="absolute -bottom-6 -left-6 hidden rounded-xl bg-navy-900 p-6 text-white shadow-lg sm:block">
                  <div className="font-heading text-3xl font-bold text-accent-400">200+</div>
                  <div className="mt-1 text-sm text-stone-300">реализованных проектов</div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Directions */}
        <section className="bg-stone-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Направления" title="Основные направления деятельности" center />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {DIRECTIONS.map((d, i) => (
                <Reveal key={d.title} delay={(i % 3) * 100}>
                  <div className="group h-full rounded-xl border border-stone-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-accent-600/40 hover:shadow-lg">
                    <h3 className="font-heading text-lg font-semibold">{d.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600">{d.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Услуги" title="Что мы делаем" center />
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {SERVICES.map((s, i) => {
                const Icon = SERVICE_ICONS[i];
                return (
                  <Reveal key={s.num} delay={(i % 2) * 100}>
                    <div className="group relative h-full overflow-hidden rounded-xl border border-stone-200 bg-white p-8 transition-all hover:border-accent-600/40 hover:shadow-lg">
                      <span className="pointer-events-none absolute -right-2 -top-4 font-heading text-7xl font-bold text-stone-100 transition-colors group-hover:text-accent-100">
                        {s.num}
                      </span>
                      <div className="relative flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-accent-400">
                          <Icon size={22} />
                        </span>
                        <div>
                          <h3 className="font-heading text-xl font-semibold">{s.title}</h3>
                          <ul className="mt-4 space-y-2">
                            {s.items.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2.5 text-sm leading-relaxed text-stone-600"
                              >
                                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent-600" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Fire safety */}
        {/* Projects with tabs */}
        <ProjectsSection />

        {/* Advantages */}
        <section id="advantages" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Преимущества" title="Почему выбирают ПБ БАЗИС" center />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ADVANTAGES.map((a, i) => (
                <Reveal key={a.num} delay={i * 80}>
                  <div className="h-full rounded-xl border border-stone-200 bg-white p-7 transition-all hover:border-accent-600/40 hover:shadow-lg">
                    <span className="font-heading text-sm font-bold tracking-widest text-accent-600">
                      {a.num}
                    </span>
                    <h3 className="mt-3 font-heading text-lg font-semibold leading-snug">{a.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600">{a.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Work steps */}
        <section className="bg-stone-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Как мы работаем" title="Пять шагов до результата" center />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {WORK_STEPS.map((step, i) => (
                <Reveal key={step.num} delay={i * 90}>
                  <div className="relative h-full rounded-xl border border-stone-200 bg-white p-6">
                    <span className="font-heading text-2xl font-bold text-accent-600">{step.num}</span>
                    <h3 className="mt-3 font-heading text-base font-semibold leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-stone-500">
                Мы используем современное ПО: {SOFTWARE}
              </p>
            </Reveal>
          </div>
        </section>

        {/* News */}
        <section id="news" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Блог" title="Новости компании" center />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {NEWS.map((n, i) => (
                <Reveal key={n.title} delay={i * 80}>
                  <article className="group flex h-full flex-col rounded-xl border border-stone-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-accent-600/40 hover:shadow-lg">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="rounded-full bg-accent-600/10 px-3 py-1 font-semibold text-accent-700">
                        {n.tag}
                      </span>
                      <span className="text-stone-400">{n.date}</span>
                    </div>
                    <h3 className="mt-4 font-heading text-base font-semibold leading-snug">
                      {n.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">{n.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Clients */}
        <section className="border-y border-stone-200 bg-stone-50 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-heading text-2xl font-semibold">Наши заказчики</h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {CLIENTS.map((c) => (
                <span
                  key={c}
                  className="font-heading text-base font-semibold uppercase tracking-wide text-stone-400 transition-colors hover:text-navy-900"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Calculator */}
        <section id="calculator" className="scroll-mt-20 bg-stone-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle eyebrow="Расчёт стоимости" title="Предварительный расчёт проекта" center />
            <Reveal>
              <div className="mx-auto mt-12 max-w-3xl rounded-2xl bg-white p-6 shadow-lg sm:p-10">
                <CalculatorBlock />
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA / Contact */}
        <section id="contacts" className="scroll-mt-20 bg-navy-900 py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Reveal>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-400">
                  Бесплатная консультация
                </p>
                <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
                  Обсудим ваш объект?
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-stone-300">
                  Оставьте заявку на бесплатную консультацию. Мы свяжемся с вами, ответим на
                  вопросы и рассчитаем стоимость проекта.
                </p>
                <div className="mt-8 space-y-4">
                  <a
                    href={PHONE_HREF}
                    className="flex items-center gap-3 text-lg font-semibold text-white transition-colors hover:text-accent-400"
                  >
                    <Phone size={20} className="text-accent-400" />
                    {PHONE}
                  </a>
                  <p className="flex items-start gap-3 text-stone-300">
                    <MapPin size={20} className="mt-0.5 shrink-0 text-accent-400" />
                    {ADDRESS}
                  </p>
                </div>
                <div className="mt-8 flex gap-3">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      title={s.label}
                      className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-stone-300 transition-all hover:border-accent-400 hover:bg-accent-600/10 hover:text-accent-400"
                    >
                      <SocialIcon id={s.id} />
                    </a>
                  ))}
                </div>
                <div className="mt-8 overflow-hidden rounded-xl border border-white/10">
                  <iframe
                    src={YANDEX_MAP_EMBED}
                    width="100%"
                    height="260"
                    loading="lazy"
                    title="ПБ БАЗИС на карте"
                    className="block w-full"
                  />
                  <a
                    href={YANDEX_MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-white/5 py-2.5 text-sm text-stone-300 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    Открыть в Яндекс.Картах
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-2xl bg-white p-8 shadow-xl sm:p-10">
                <ContactForm onSuccess={openModal} />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-stone-50 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:px-8">
          <Logo />
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-stone-600 transition-colors hover:text-navy-900"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            {SOCIALS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-stone-400 transition-colors hover:text-navy-900"
              >
                <SocialIcon id={s.id} />
              </a>
            ))}
            <span className="text-sm text-stone-500">{PHONE}</span>
          </div>
        </div>
      </footer>

      {/* Mobile CTA bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 p-3 backdrop-blur sm:hidden">
        <button
          onClick={openModal}
          className="w-full rounded-lg bg-accent-600 px-6 py-3 font-semibold text-white"
        >
          Бесплатная консультация
        </button>
      </div>

      <RequestModal open={modalOpen} onClose={closeModal} />
    </div>
  );
}

function ProjectsSection() {
  const [active, setActive] = useState('Все');
  const filtered = active === 'Все' ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="projects" className="scroll-mt-20 bg-stone-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Портфолио" title="Реализованные объекты" center />
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                active === cat
                  ? 'border-navy-900 bg-navy-900 text-white shadow-md'
                  : 'border-stone-300 bg-white text-stone-600 hover:border-stone-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 80}>
              <article className="group h-full overflow-hidden rounded-xl border border-stone-200 bg-white transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {p.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm text-stone-600">{p.place}</p>
                  <p className="mt-1 text-sm font-semibold text-accent-600">{p.area}</p>
                  <p className="mt-3 border-t border-stone-100 pt-3 text-sm leading-relaxed text-stone-600">
                    {p.scope}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactForm({ onSuccess }: { onSuccess: () => void }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [calc, setCalc] = useState<CalculatorResult | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('contact_requests').insert({
      name: name.trim(),
      phone: phone.trim(),
      message: message.trim() || null,
      ...(calc && {
        service_type: calc.serviceType,
        object_type: calc.objectType,
        area_sqm: calc.areaSqm,
        stages: calc.stages || null,
        estimate_min: calc.estimateMin,
        estimate_max: calc.estimateMax,
      }),
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    onSuccess();
  };

  if (status === 'success') {
    return (
      <div className="py-8 text-center">
        <ClipboardCheck size={40} className="mx-auto text-accent-600" />
        <h3 className="mt-4 font-heading text-xl font-semibold">Заявка отправлена</h3>
        <p className="mt-2 text-sm text-stone-600">
          Мы свяжемся с вами в ближайшее время.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <h3 className="font-heading text-xl font-semibold">Оставьте заявку</h3>
      {calc && (
        <p className="rounded-lg bg-stone-50 px-4 py-3 text-sm text-stone-600">
          Ваш расчёт: {calc.serviceType}, {calc.objectType}, {calc.areaSqm} м² —{" "}
          {new Intl.NumberFormat('ru-RU').format(calc.estimateMin)} —{" "}
          {new Intl.NumberFormat('ru-RU').format(calc.estimateMax)} ₽
        </p>
      )}
      <input
        type="text"
        required
        placeholder="Ваше имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none transition focus:border-accent-600 focus:ring-2 focus:ring-accent-100"
      />
      <input
        type="tel"
        required
        placeholder="Телефон"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none transition focus:border-accent-600 focus:ring-2 focus:ring-accent-100"
      />
      <textarea
        placeholder="Опишите вашу задачу (необязательно)"
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full resize-none rounded-lg border border-stone-300 px-4 py-3 outline-none transition focus:border-accent-600 focus:ring-2 focus:ring-accent-100"
      />
      {status === 'error' && (
        <p className="text-sm text-error">
          Не удалось отправить заявку. Позвоните нам: {PHONE}.
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-700 disabled:opacity-60"
      >
        {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
        <ArrowRight size={18} />
      </button>
      <p className="text-xs leading-relaxed text-stone-400">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
      </p>
    </form>
  );
}

function CalculatorBlock() {
  const [calc, setCalc] = useState<CalculatorResult | null>(null);

  return (
    <div className="space-y-6">
      <CostCalculator value={calc} onChange={setCalc} />
      <a
        href="#contacts"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-700"
      >
        Оставить заявку с этим расчётом
        <ArrowRight size={18} />
      </a>
      <p className="text-center text-xs leading-relaxed text-stone-400">
        Расчёт носит справочный характер. Точная стоимость — после изучения исходных данных.
      </p>
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  center,
}: {
  eyebrow: string;
  title: string;
  center?: boolean;
}) {
  return (
    <Reveal>
      <div className={center ? 'text-center' : ''}>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-600">{eyebrow}</p>
        <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">{title}</h2>
      </div>
    </Reveal>
  );
}

export default App;
