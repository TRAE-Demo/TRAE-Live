import { footerColumns, legalLines } from '../data/content';
import { ArrowRight, ArrowUp, DownloadIcon, LogoMark, PoliceBadge } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <h2 className="footer-cta-title">
          <span>TRAE</span>
          <span className="footer-cta-subtitle">先一步体验未来</span>
        </h2>
        <a className="footer-cta-button" href="https://www.trae.cn/download" target="_blank" rel="noreferrer">
          <DownloadIcon />
          下载 TRAE
          <ArrowRight className="footer-cta-arrow" />
        </a>
      </div>

      <div className="footer-divider" />

      <div className="footer-main">
        <a className="footer-logo" href="https://www.trae.cn/" aria-label="TRAE 首页">
          <LogoMark />
        </a>

        {footerColumns.map((column, index) => (
          <div className={`footer-column footer-column-${index + 1}`} key={column.title}>
            <a className="footer-column-title" href={column.href} target="_blank" rel="noreferrer">
              {column.title}
            </a>
            {column.links.map((link) => (
              <a
                className="footer-column-link"
                href={link.href}
                key={link.label}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>
        ))}

        <div className="footer-copyright">
          <div className="copyright-line">{legalLines[0]}</div>
          <div className="copyright-line">
            <PoliceBadge className="police-badge" />
            {legalLines[1]}
          </div>
          <div className="copyright-line">{legalLines[2]}</div>
          <div className="copyright-line">{legalLines[3]}</div>
          <div className="copyright-line">{legalLines[4]}</div>
        </div>

        <button className="back-to-top" type="button" onClick={scrollToTop}>
          <span>回到顶部</span>
          <span className="back-to-top-icon">
            <ArrowUp />
          </span>
        </button>

        <div className="footer-qr">
          <div className="qr-item">
            <span>关注微信公众号</span>
            <img src="/images/qr-wechat.png" alt="TRAE 微信公众号二维码" />
          </div>
          <div className="qr-item">
            <span>下载 TRAE 移动端</span>
            <img src="/images/qr-mobile.png" alt="TRAE 移动端下载二维码" />
          </div>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        <picture>
          <source media="(max-width: 743px)" srcSet="/images/footer-wordmark-mobile.png" />
          <img src="/images/footer-wordmark.png" alt="" />
        </picture>
      </div>
    </footer>
  );
}
