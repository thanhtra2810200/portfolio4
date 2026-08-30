import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '@/components/FadeIn';
import LiveProjectButton from '@/components/LiveProjectButton';

type Project = {
  number: string;
  category: string;
  name: string;
  video: string;
  poster: string;
  liveUrl: string;
};

const projects: Project[] = [
  {
    number: '01',
    category: 'Client',
    name: '287',
    video: 'https://res.cloudinary.com/khlhsgxm/video/upload/v1788098066/28web.mp4',
    poster: 'https://res.cloudinary.com/khlhsgxm/video/upload/so_0,f_jpg,q_auto,w_800/v1788098066/28web.jpg',
    liveUrl: 'https://2eight-salon-demo2.pages.dev/',
  },
  {
    number: '02',
    category: 'Personal',
    name: 'Trieu Portfolio',
    video: 'https://res.cloudinary.com/khlhsgxm/video/upload/v1788098064/Trieu2web.mp4',
    poster: 'https://res.cloudinary.com/khlhsgxm/video/upload/so_0,f_jpg,q_auto,w_800/v1788098064/Trieu2web.jpg',
    liveUrl: 'https://trieutocdep-demo2.pages.dev/',
  },
  {
    number: '03',
    category: 'Gym',
    name: 'Chill Gym',
    video: 'https://res.cloudinary.com/khlhsgxm/video/upload/v1788098087/Chillgymweb.mp4',
    poster: 'https://res.cloudinary.com/khlhsgxm/video/upload/so_0,f_jpg,q_auto,w_800/v1788098087/Chillgymweb.jpg',
    liveUrl: 'https://chillgym.pages.dev/',
  },
  {
    number: '04',
    category: 'Crypto',
    name: 'Cyber Coin',
    video: 'https://res.cloudinary.com/khlhsgxm/video/upload/v1788098074/Cybercoinweb.mp4',
    poster: 'https://res.cloudinary.com/khlhsgxm/video/upload/so_0,f_jpg,q_auto,w_800/v1788098074/Cybercoinweb.jpg',
    liveUrl: 'https://cybercoins.netlify.app/',
  },
  {
    number: '05',
    category: 'Crypto',
    name: 'Buddy Coin',
    video: 'https://res.cloudinary.com/khlhsgxm/video/upload/v1788098063/Buddycoinweb.mp4',
    poster: 'https://res.cloudinary.com/khlhsgxm/video/upload/so_0,f_jpg,q_auto,w_800/v1788098063/Buddycoinweb.jpg',
    liveUrl: 'https://buddycoins.netlify.app/',
  },
  {
    number: '06',
    category: 'Crypto',
    name: 'Pepe Coin',
    video: 'https://res.cloudinary.com/khlhsgxm/video/upload/v1788098066/Pepeweb.mp4',
    poster: 'https://res.cloudinary.com/khlhsgxm/video/upload/so_0,f_jpg,q_auto,w_800/v1788098066/Pepeweb.jpg',
    liveUrl: 'https://pepecoins.netlify.app/',
  },
];

const totalCards = projects.length;

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="mt-16 sm:mt-20 md:mt-28">
        {projects.map((project, index) => (
          <ProjectCard key={project.number} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={containerRef} className="h-[85vh]" style={{ top: `${index * 28}px` }}>
      <motion.div
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="sticky top-24 md:top-32"
      >
        <div className="rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8">
          {/* Top row */}
          <div className="mb-4 flex flex-wrap items-start justify-between gap-4 sm:mb-6">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <span
                className="font-black leading-none text-[#D7E2EA]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {project.number}
              </span>
              <div className="flex flex-col gap-1">
                <span
                  className="uppercase tracking-widest text-[#D7E2EA]/60"
                  style={{ fontSize: 'clamp(0.7rem, 1.2vw, 0.95rem)' }}
                >
                  {project.category}
                </span>
                <h3
                  className="font-medium uppercase text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {project.name}
                </h3>
              </div>
            </div>
            <LiveProjectButton href={project.liveUrl} />
          </div>

          {/* Project video, 16:9, poster-first lazy mount */}
          <ProjectVideo project={project} />
        </div>
      </motion.div>
    </div>
  );
}

function ProjectVideo({ project }: { project: Project }) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Same idea as the video showcase reference: no play/pause state to manage.
  // The video element only exists in the DOM while its card is near the
  // viewport - mounting it starts autoplay, unmounting it stops everything.
  // While it's off-screen we show the lightweight poster <img> instead, so
  // the user always sees something instantly even on a slow connection.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setMounted(entry.isIntersecting);
        }
      },
      { threshold: 0.1, rootMargin: '300px 0px 300px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden rounded-[40px] bg-[#141414] sm:rounded-[50px] md:rounded-[60px]"
      style={{ aspectRatio: '16 / 9' }}
    >
      {mounted ? (
        <video
          src={project.video}
          poster={project.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          className="h-full w-full object-cover"
        />
      ) : (
        <img
          src={project.poster}
          alt={project.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
