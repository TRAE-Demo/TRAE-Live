import { securityCards } from '../data/content';
import { SecurityIcon } from './Icons';

export default function SecuritySection() {
  return (
    <section className="security-section" aria-labelledby="security-title">
      <div className="security-header">
        <h2 className="section-title" id="security-title">
          隐私与安全
        </h2>
        <p className="section-description">
          我们始终致力于保护用户的隐私与数据安全，坚持“本地优先”和“最小化数据收集” 的原则。
        </p>
      </div>

      <div className="security-cards">
        {securityCards.map((card) => (
          <article className="security-card" key={card.title}>
            <div className="security-card-body">
              <h3 className="security-card-title">{card.title}</h3>
              <p className="security-card-description">{card.description}</p>
            </div>
            <span className="security-card-icon">
              <SecurityIcon name={card.icon} />
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
