import { siteData } from '../config/siteData';

const MarineLife = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
      <h1 className="section-title">生きもの図鑑</h1>
      <p style={{ textAlign: 'center', marginBottom: '60px', opacity: 0.8 }}>
        海月庭園で出会える多様な生きものたち。それぞれの不思議な生態を観察してみましょう。
      </p>

      <div className="grid grid-cols-3">
        {siteData.marineLife.map((life) => (
          <div key={life.id} className="glass-panel fade-in" style={{ padding: 0, overflow: 'hidden' }}>
            {life.image && (
              <img className="card-image" src={life.image} alt={life.name} width={900} height={900} loading="lazy" decoding="async" style={{ height: '220px', objectFit: 'cover' }} />
            )}
            <div style={{ padding: '2rem' }}>
              <span style={{ display: 'inline-block', color: 'var(--color-abyss-blue)', background: 'var(--color-cyan)', padding: '2px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '10px' }}>
                {life.category}
              </span>
              <h3 style={{ color: 'var(--color-lavender)', fontSize: '1.3rem', marginBottom: '15px' }}>{life.name}</h3>
              
              <p style={{ fontSize: '0.95rem', marginBottom: '20px', lineHeight: 1.6 }}>{life.description}</p>
              
              <div style={{ fontSize: '0.85rem', color: 'rgba(230, 241, 255, 0.7)' }}>
                <p style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--color-pearl)' }}>特徴:</strong> {life.characteristic}</p>
                <p style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--color-pearl)' }}>生息地:</strong> {life.habitat}</p>
                <p style={{ marginBottom: '8px' }}><strong style={{ color: 'var(--color-pearl)' }}>観察のヒント:</strong> {life.observationTip}</p>
                <p style={{ color: 'var(--color-coral)' }}><strong style={{ color: 'var(--color-pearl)' }}>環境メモ:</strong> {life.conservationNote}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarineLife;
