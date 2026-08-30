import FadeIn from '@/components/FadeIn';
import Magnet from '@/components/Magnet';
import ContactButton from '@/components/ContactButton';
import { Zap, DollarSign, Clock3, ShieldCheck } from 'lucide-react';

const navLinks = ['About', 'Projects', 'Contact'];

const decorativeIcons = [
  {
    icon: Zap,
    className: '-left-2 top-[2%] sm:-left-4 md:-left-6',
    fadeIn: { delay: 0.35, x: -40, y: -20, duration: 0.8 },
  },
  {
    icon: DollarSign,
    className: '-right-1 top-[14%] sm:right-0 md:right-2',
    fadeIn: { delay: 0.45, x: 40, y: -20, duration: 0.8 },
  },
  {
    icon: Clock3,
    className: '-left-3 bottom-[18%] sm:-left-6 md:-left-10',
    fadeIn: { delay: 0.55, x: -40, y: 20, duration: 0.8 },
  },
  {
    icon: ShieldCheck,
    className: '-right-2 bottom-[4%] sm:-right-4 md:-right-8',
    fadeIn: { delay: 0.65, x: 40, y: 20, duration: 0.8 },
  },
];

export default function HeroSection() {
  return (
    <section className="relative flex h-screen flex-col overflow-x-clip">
      {/* Navbar */}
      <FadeIn delay={0} y={-20} className="w-full">
        <nav className="flex justify-between px-6 pt-6 md:px-10 md:pt-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] opacity-100 transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {link}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Hero Heading */}
      <FadeIn
        delay={0.15}
        y={40}
        className="mt-6 w-full overflow-hidden sm:mt-4 md:-mt-5"
      >
        <h1 className="hero-heading w-full whitespace-nowrap text-[14vw] font-black uppercase leading-none tracking-tight sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
          Hi, i&apos;m Kay
        </h1>
      </FadeIn>

      {/* Mobile-only tagline, right under the heading */}
      <FadeIn delay={0.25} y={20} className="mt-4 px-6 sm:hidden">
        <p
          className="max-w-[280px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA]"
          style={{ fontSize: 'clamp(0.75rem, 3.6vw, 0.95rem)' }}
        >
          websites built fast, from $100, live in 24 hours. see the demo first, pay only if you love it
        </p>
      </FadeIn>

      {/* Bottom bar */}
      <div className="mt-auto flex items-end justify-between px-6 pb-7 sm:px-8 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          {/* Desktop/tablet: full tagline, same spot as before */}
          <p
            className="hidden max-w-[220px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:block md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            websites built fast, from $100, live in 24 hours. see the demo first, pay only if you love it
          </p>
          {/* Mobile: short closing line, tagline already moved up top */}
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:hidden"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            let&apos;s build yours next
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      {/* Hero Portrait */}
      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:translate-y-0"
      >
        <div className="relative">
          {/* Glow behind the portrait so the black background isn't flat */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[420px] sm:w-[420px] md:h-[520px] md:w-[520px] lg:h-[600px] lg:w-[600px]"
            style={{
              background:
                'radial-gradient(circle, rgba(182,0,168,0.55) 0%, rgba(118,33,176,0.4) 42%, rgba(190,76,0,0.22) 65%, transparent 76%)',
            }}
          />

          {/* Floating icon badges around the portrait */}
          {decorativeIcons.map(({ icon: Icon, className, fadeIn }, i) => (
            <FadeIn
              key={i}
              delay={fadeIn.delay}
              x={fadeIn.x}
              y={fadeIn.y}
              duration={fadeIn.duration}
              className={`absolute z-20 ${className}`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7E2EA]/40 bg-[#0C0C0C]/70 text-[#D7E2EA] backdrop-blur-sm sm:h-11 sm:w-11 md:h-12 md:w-12">
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
              </div>
            </FadeIn>
          ))}

          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src="https://res.cloudinary.com/khlhsgxm/image/upload/v1788096242/kay-removebg-preview.png"
              alt="Kay portrait"
              className="w-[280px] select-none object-contain sm:w-[360px] md:w-[440px] lg:w-[520px]"
              draggable={false}
            />
          </Magnet>
        </div>
      </FadeIn>
    </section>
  );
}
