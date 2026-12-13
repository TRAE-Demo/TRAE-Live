import { useState, type CSSProperties } from 'react';
import { featureSlides } from '../data/content';
import { ArrowLeft, ArrowRight, DownloadIcon } from './Icons';

export default function PlatformSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const style = { '--slide-index': activeIndex } as CSSProperties;

  return (
    <section className="platform-section" aria-labelledby="platform-title">
      <div className="platform-header">
        <h2 className="section-title" id="platform-title">
          TRAE，你的全链路 AI 开发平台
        </h2>
        <p className="section-description">
          全新 Agent 模式现已上线，双端融合，实现一个窗口统筹多项目、多 Agent，推动想法到代码、文档、设计的全链路交付，并可随时切换 IDE 模式精细修改与调试。
        </p>
        <a className="platform-download" href="https://www.trae.cn/download" target="_blank" rel="noreferrer">
          <DownloadIcon />
          下载 TRAE
        </a>
      </div>

      <div className="feature-carousel">
        <div className="carousel-toolbar">
          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-button carousel-button-prev"
              aria-label="上一个功能"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((index) => Math.max(0, index - 1))}
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              className="carousel-button carousel-button-next"
              aria-label="下一个功能"
              disabled={activeIndex === featureSlides.length - 1}
              onClick={() => setActiveIndex((index) => Math.min(featureSlides.length - 1, index + 1))}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="carousel-divider" />

        <div className="carousel-viewport">
          <div className="carousel-track" style={style}>
            {featureSlides.map((slide, index) => (
              <article
                key={slide.title.join('')}
                className={`feature-slide${index === activeIndex ? ' is-active' : ''}`}
                aria-hidden={index !== activeIndex}
              >
                <div className="feature-media">
                  <img src={slide.image} alt={slide.alt} />
                </div>
                <div className="feature-extra">
                  <h3 className="feature-title">
                    {slide.title[0]}
                    <br />
                    {slide.title[1]}
                  </h3>
                  <p className="feature-description">{slide.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
