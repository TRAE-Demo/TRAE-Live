import { useEffect, useState } from 'react';
import { navItems } from '../data/content';
import {
  ArrowRight,
  ChevronDown,
  CloseIcon,
  DownloadIcon,
  LogoMark,
  LogoWordmark,
  MenuIcon,
} from './Icons';

type HeaderProps = {
  bannerVisible: boolean;
  onCloseBanner: () => void;
};

export default function Header({ bannerVisible, onCloseBanner }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [mobileProductOpen, setMobileProductOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setProductOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-menu-open' : ''}`}>
      {bannerVisible && (
        <div className="announcement" aria-label="活动公告">
          <a className="announcement-inner" href="https://www.trae.cn/pricing" target="_blank" rel="noreferrer">
            <span className="announcement-text">双12限时优惠 立享 TRAE 会员权益</span>
            <span className="announcement-link">
              升级权益 <ArrowRight />
            </span>
          </a>
          <button className="announcement-close" type="button" aria-label="关闭活动公告" onClick={onCloseBanner}>
            <CloseIcon />
          </button>
        </div>
      )}

      <div className="header-inner">
        <div className="header-left">
          <a className="brand-link" href="https://www.trae.cn/" aria-label="TRAE 首页">
            <LogoWordmark className="logo-wordmark" />
            <LogoMark className="logo-mark" />
          </a>

          <nav className="desktop-nav" aria-label="主导航">
            <div
              className="product-nav"
              onMouseEnter={() => setProductOpen(true)}
              onMouseLeave={() => setProductOpen(false)}
            >
              <button
                className={`nav-link product-trigger${productOpen ? ' is-open' : ''}`}
                type="button"
                aria-expanded={productOpen}
                onClick={() => setProductOpen((open) => !open)}
              >
                产品 <ChevronDown className="nav-chevron" />
              </button>
              {productOpen && (
                <div className="product-menu">
                  <a className="product-menu-item" href="https://www.trae.cn/" target="_blank" rel="noreferrer">
                    <span className="product-menu-icon">
                      <LogoMark />
                    </span>
                    <span className="product-menu-copy">
                      <span className="product-menu-title">
                        TRAE <span className="product-hot">Hot</span>
                      </span>
                      <span className="product-menu-desc">AI 编程工具</span>
                    </span>
                    <ArrowRight className="product-menu-arrow" />
                  </a>
                  <a
                    className="product-menu-item"
                    href="https://www.trae.cn/plugin"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="product-menu-icon product-menu-icon-plugin">
                      <span>P</span>
                    </span>
                    <span className="product-menu-copy">
                      <span className="product-menu-title">TRAE Plugin</span>
                      <span className="product-menu-desc">AI 编码助手</span>
                    </span>
                    <ArrowRight className="product-menu-arrow" />
                  </a>
                </div>
              )}
            </div>

            {navItems.map((item) => (
              <a key={item.label} className="nav-link" href={item.href} target="_blank" rel="noreferrer">
                {item.label}
                {item.tag && <span className={`nav-tag nav-tag-${item.tag.toLowerCase()}`}>{item.tag}</span>}
              </a>
            ))}
          </nav>
        </div>

        <div className="header-right">
          <a className="login-btn" href="https://www.trae.cn/login" target="_blank" rel="noreferrer">
            登录
          </a>
          <a className="download-btn" href="https://www.trae.cn/download" target="_blank" rel="noreferrer">
            下载中心
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="移动端导航">
          <div className="mobile-menu-inner">
            <div className="mobile-menu-actions">
              <a className="mobile-menu-download" href="https://www.trae.cn/download" target="_blank" rel="noreferrer">
                <DownloadIcon />
                下载中心
              </a>
              <a className="mobile-menu-login" href="https://www.trae.cn/login" target="_blank" rel="noreferrer">
                登录
              </a>
            </div>

            <nav className="mobile-menu-nav" aria-label="移动端主导航">
              <button
                className={`mobile-menu-item${mobileProductOpen ? ' is-open' : ''}`}
                type="button"
                aria-expanded={mobileProductOpen}
                onClick={() => setMobileProductOpen((open) => !open)}
              >
                产品 <ChevronDown />
              </button>
              {mobileProductOpen && (
                <div className="mobile-submenu">
                  <a href="https://www.trae.cn/" target="_blank" rel="noreferrer">
                    TRAE <span className="product-hot">Hot</span>
                  </a>
                  <a href="https://www.trae.cn/plugin" target="_blank" rel="noreferrer">
                    TRAE Plugin
                  </a>
                </div>
              )}
              {navItems.map((item) => (
                <a
                  key={item.label}
                  className="mobile-menu-item"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.label}
                  {item.tag && <span className={`nav-tag nav-tag-${item.tag.toLowerCase()}`}>{item.tag}</span>}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
