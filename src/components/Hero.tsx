import { useEffect, useState } from 'react';
import { heroPromos } from '../data/content';
import { ArrowRight, DownloadIcon } from './Icons';

export default function Hero() {
  const [promoIndex, setPromoIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPromoIndex((index) => (index + 1) % heroPromos.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const promo = heroPromos[promoIndex];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-mobile-bg" aria-hidden="true" />

      <div className="hero-container">
        <div className="hero-promo" aria-live="polite">
          <div className="promo-slide" key={promoIndex}>
            <span className="promo-badge">{promo.badge}</span>
            <span className="promo-text">{promo.text}</span>
            <a className="promo-link" href={promo.href} target="_blank" rel="noreferrer">
              {promo.linkLabel} <ArrowRight />
            </a>
          </div>
        </div>

        <div className="hero-copy">
          <div className="hero-heading">
            <h1 className="hero-title" id="hero-title">
              <span className="hero-brand">TRAE</span>
              <span className="hero-separator">：</span>
              <span className="hero-tagline">你的 AI 开发工程师</span>
            </h1>
            <p className="hero-description">
              从需求拆解、方案生成到产物交付，帮你高效把任务推进到结果
            </p>
          </div>

          <div className="hero-actions">
            <a className="hero-download" href="https://www.trae.cn/download" target="_blank" rel="noreferrer">
              <DownloadIcon />
              下载桌面端
            </a>
            <a className="hero-web" href="https://www.trae.cn/ide" target="_blank" rel="noreferrer">
              使用网页端
            </a>
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-window">
            <img src="/images/hero-demo.png" alt="TRAE 桌面端 Build With TRAE 产品界面演示" />
          </div>
        </div>
      </div>
    </section>
  );
}
