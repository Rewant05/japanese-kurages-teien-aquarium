import { siteData } from '../config/siteData';

const Terms = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="section-title">利用規約</h1>
        
        <div className="glass-panel" style={{ padding: '40px' }}>
          <p style={{ marginBottom: '40px', fontSize: '0.95rem', color: 'rgba(230, 241, 255, 0.8)' }}>
            この利用規約（以下、「本規約」といいます。）は、{siteData.organizationName}（以下、「当館」といいます。）がこのウェブサイト上で提供するサービスの利用条件を定めるものです。
            <br/><br/>
            <strong>※本サイトは架空の施設のものであり、記載されている条件はデモンストレーション用です。</strong>
          </p>

          {siteData.terms.map((section, index) => (
            <div key={index} style={{ marginBottom: '30px' }}>
              <h2 style={{ color: 'var(--color-cyan)', fontSize: '1.2rem', marginBottom: '10px', paddingBottom: '5px', borderBottom: '1px solid rgba(100, 255, 218, 0.2)' }}>
                第{index + 1}条（{section.title}）
              </h2>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: 'rgba(230, 241, 255, 0.9)' }}>
                {section.content}
              </p>
            </div>
          ))}

          <div style={{ marginTop: '40px', padding: '20px', background: 'rgba(255, 117, 151, 0.05)', borderLeft: '4px solid var(--color-coral)' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-coral)' }}>{siteData.disclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
