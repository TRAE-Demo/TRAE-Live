import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { valueCards } from '../data/content';

const MOBILE_QUERY = '(max-width: 743px)';
const TABLET_QUERY = '(min-width: 744px) and (max-width: 1279px)';
const HEADER_HEIGHT = 64;

export default function ValueSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [shift, setShift] = useState(0);

  useEffect(() => {
    const mobileQuery = window.matchMedia(MOBILE_QUERY);
    const tabletQuery = window.matchMedia(TABLET_QUERY);
    const update = () => {
      setIsMobile(mobileQuery.matches);
      setIsTablet(tabletQuery.matches);
    };
    update();
    mobileQuery.addEventListener('change', update);
    tabletQuery.addEventListener('change', update);
    return () => {
      mobileQuery.removeEventListener('change', update);
      tabletQuery.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const content = contentRef.current;
    if (!track || !content) return;

    const measure = () => {
      const trackWidth = track.scrollWidth;
      const nextShift = isMobile
        ? Math.max(0, trackWidth - content.clientWidth)
        : isTablet
          ? trackWidth + 4
          : Math.max(0, trackWidth - Math.min(632, content.clientWidth));
      setShift(nextShift);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(content);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [isMobile, isTablet]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const start = window.scrollY + wrapper.getBoundingClientRect().top - HEADER_HEIGHT;
      const progress = shift > 0 ? Math.min(1, Math.max(0, (window.scrollY - start) / shift)) : 0;
      const offset = -progress * shift;

      if (isMobile) {
        if (trackRef.current) trackRef.current.style.transform = `translate3d(${offset}px, 0, 0)`;
        if (contentRef.current) contentRef.current.style.transform = 'none';
      } else {
        if (contentRef.current) contentRef.current.style.transform = `translate3d(${offset}px, 0, 0)`;
        if (trackRef.current) trackRef.current.style.transform = 'none';
      }

      wrapper.style.setProperty('--value-progress', String(progress));
    };

    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isMobile, shift]);

  const wrapperStyle = {
    height: `calc(100svh - ${HEADER_HEIGHT}px + ${shift}px)`,
  } as CSSProperties;

  return (
    <div className="value-wrapper" ref={wrapperRef} style={wrapperStyle}>
      <section className="value-section" aria-labelledby="value-title">
        <div className="value-content" ref={contentRef}>
          <h2 className="value-heading" id="value-title">
            TRAE 为你解锁
            <br />
            全新可能
          </h2>

          <div className="value-track" ref={trackRef}>
            {valueCards.map((card) => (
              <div className="value-card-number" key={`${card.number}-number`}>
                {card.number}
              </div>
            ))}
            {valueCards.map((card) => (
              <h3 className="value-card-title" key={`${card.number}-title`}>
                {card.title}
              </h3>
            ))}
            {valueCards.map((card) => (
              <div className="value-card-media" key={`${card.number}-media`}>
                <img src={card.image} alt={card.alt} />
              </div>
            ))}
            {valueCards.map((card) => (
              <p className="value-card-description" key={`${card.number}-description`}>
                {card.description}
              </p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
