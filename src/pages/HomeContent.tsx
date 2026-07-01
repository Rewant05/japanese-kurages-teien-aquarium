import { Link } from '../router';
import { homeExhibits, homeMarineLife } from '../config/homeData';

const HomeContent = () => {
  return (
    <>
      <section className="section container">
        <h2 className="section-title">展示エリア</h2>
        <div className="grid grid-cols-3">
          {homeExhibits.map((exhibit) => (
            <div key={exhibit.id} className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
              {exhibit.image && (
                <img className="card-image" src={exhibit.image} alt={exhibit.name} width={900} height={900} loading="lazy" decoding="async" style={{ height: '200px', objectFit: 'cover' }} />
              )}
              <div style={{ padding: '2rem' }}>
                <h3 style={{ color: 'var(--color-cyan)', marginBottom: '10px' }}>{exhibit.name}</h3>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '15px' }}>{exhibit.description}</p>
                <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>
                  <p><strong>注目の生きもの:</strong> {exhibit.featuredLife}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/exhibits" className="btn btn-secondary">すべての展示を見る</Link>
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title">生きもの図鑑</h2>
        <div className="grid grid-cols-4">
          {homeMarineLife.map((life) => (
            <div key={life.id} className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
              {life.image && (
                <img className="card-image" src={life.image} alt={life.name} width={900} height={900} loading="lazy" decoding="async" style={{ height: '180px', objectFit: 'cover' }} />
              )}
              <div style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--color-lavender)', marginBottom: '5px' }}>{life.name}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-cyan)', marginBottom: '10px' }}>{life.category}</p>
                <p style={{ fontSize: '0.85rem' }}>{life.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/marine-life" className="btn btn-secondary">生きもの図鑑へ</Link>
        </div>
      </section>
      
      <section className="section container" style={{ background: 'var(--color-deep-ocean)', borderRadius: '24px', padding: '60px' }}>
        <h2 className="section-title">海を守る取り組み</h2>
        <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 40px', lineHeight: 1.8 }}>
          海月庭園は、美しさを見るだけでなく、海の環境課題について学ぶ場でもあります。<br/>
          プラスチックごみ問題やサンゴの白化現象など、私たちが直面している海の今を知り、未来へつなぐ一歩を提案しています。
        </p>
        <div style={{ textAlign: 'center' }}>
          <Link to="/conservation" className="btn btn-primary">詳しく知る</Link>
        </div>
      </section>
    </>
  );
};

export default HomeContent;
