import { useEffect, useRef, useState } from 'react';

const row1Images = [
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095849/287.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095855/281.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095856/282.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095888/283.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095889/285.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095855/trieu1.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095856/trieu2.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095849/286.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095853/coinbuddy2.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095852/coinbuddy3.jpg',
];

const row2Images = [
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095849/chillgym1.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095849/chillgym4.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095851/chillgym2.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095850/chillgym3.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095852/chillgym5.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095851/cybercoin1.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095852/cybercoin2.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095853/cybercoin3.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095853/cybercoin4.jpg',
  'https://res.cloudinary.com/khlhsgxm/image/upload/v1788095857/cybercoin6.jpg',
];

const TILE_WIDTH = 420;
const TILE_HEIGHT = 270;

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.offsetTop;
      const raw = window.scrollY - sectionTop + window.innerHeight;
      setOffset(raw * 0.3);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const row1Transform = `translateX(${offset - 200}px)`;
  const row2Transform = `translateX(${-(offset - 200)}px)`;

  const renderTiles = (images: string[]) =>
    [...images, ...images, ...images].map((src, i) => (
      <img
        key={i}
        src={src}
        alt=""
        loading="lazy"
        className="shrink-0 rounded-2xl object-cover"
        style={{ width: TILE_WIDTH, height: TILE_HEIGHT }}
        draggable={false}
      />
    ));

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 pb-10 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3"
          style={{ transform: row1Transform, willChange: 'transform' }}
        >
          {renderTiles(row1Images)}
        </div>
        <div
          className="flex gap-3"
          style={{ transform: row2Transform, willChange: 'transform' }}
        >
          {renderTiles(row2Images)}
        </div>
      </div>
    </section>
  );
}
