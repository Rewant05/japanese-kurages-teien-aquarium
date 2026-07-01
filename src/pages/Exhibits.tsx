import { siteData } from '../config/siteData';

const Exhibits = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
      <h1 className="section-title">展示</h1>
      <p style={{ textAlign: 'center', marginBottom: '60px', opacity: 0.8 }}>
        6つの異なる海の世界をご案内します。それぞれのゾーンで、海の不思議と魅力をご体験ください。
      </p>

      <div className="grid grid-cols-2">
        {siteData.exhibits.map((exhibit) => (
          <div key={exhibit.id} className="glass-panel fade-in" style={{ padding: 0, overflow: 'hidden', animationDelay: '0.2s' }}>
            {exhibit.image && (
              <img className="card-image" src={exhibit.image} alt={exhibit.name} width={900} height={900} loading="lazy" decoding="async" style={{ height: '250px', objectFit: 'cover' }} />
            )}
            <div style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <h2 style={{ color: 'var(--color-cyan)', fontSize: '1.5rem' }}>{exhibit.name}</h2>
                <span style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem' }}>{exhibit.zone}</span>
              </div>
              
              <p style={{ marginBottom: '20px', lineHeight: 1.6 }}>{exhibit.description}</p>
              
              <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.9rem', color: 'rgba(230, 241, 255, 0.8)' }}>
                <li style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--color-pearl)' }}>雰囲気:</strong> {exhibit.mood}</li>
                <li style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--color-pearl)' }}>目安時間:</strong> {exhibit.recommendedTime}</li>
                <li style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--color-pearl)' }}>注目の生きもの:</strong> {exhibit.featuredLife}</li>
                <li style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--color-pearl)' }}>学びのポイント:</strong> {exhibit.learningPoint}</li>
                <li><strong style={{ color: 'var(--color-pearl)' }}>アクセシビリティ:</strong> {exhibit.accessibility}</li>
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Exhibits;
