import { siteData } from '../config/siteData';

const About = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
      <h1 className="section-title">私たちについて</h1>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div className="glass-panel">
          <h2 style={{ color: 'var(--color-cyan)', marginBottom: '20px' }}>コンセプト</h2>
          <p style={{ lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '20px' }}>
            「{siteData.tagline}」
          </p>
          <p style={{ lineHeight: 1.8, color: 'rgba(230, 241, 255, 0.8)' }}>
            海月庭園は、都会の喧騒を離れ、静かな海の世界へと潜り込むような体験を提供する都市型アクアリウムです。
            私たちは、美しく神秘的な海の生きものたちを通して、命の尊さと自然環境の保護について考えるきっかけを提供します。
          </p>
        </div>

        <div className="glass-panel">
          <h2 style={{ color: 'var(--color-cyan)', marginBottom: '20px' }}>教育と体験</h2>
          <p style={{ lineHeight: 1.8, color: 'rgba(230, 241, 255, 0.8)' }}>
            お子様から大人まで、あらゆる世代が海について学べるよう、館内はバリアフリーで落ち着いた空間設計となっています。
            特に、次世代を担う子どもたちに向けた学習プログラム（架空）を充実させ、身近な海への関心を高める活動を行っています。
          </p>
        </div>

        <div style={{ padding: '20px', borderLeft: '4px solid var(--color-coral)', background: 'rgba(255, 117, 151, 0.05)' }}>
          <h3 style={{ color: 'var(--color-coral)', marginBottom: '10px', fontSize: '1.1rem' }}>重要なお知らせ</h3>
          <p style={{ fontSize: '0.9rem', color: 'rgba(230, 241, 255, 0.7)' }}>
            {siteData.aboutDisclaimer}<br />
            当サイトはデザインおよびフロントエンド開発のデモンストレーションとして作成された架空のプロジェクトです。
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
