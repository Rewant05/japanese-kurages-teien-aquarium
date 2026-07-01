import { siteData } from '../config/siteData';

const PrivacyPolicy = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="section-title">プライバシーポリシー</h1>
        
        <div className="glass-panel" style={{ padding: '40px' }}>
          <p style={{ marginBottom: '40px', fontSize: '0.95rem', color: 'rgba(230, 241, 255, 0.8)' }}>
            {siteData.organizationName}（以下、「当館」といいます。）は、本ウェブサイト上で提供するサービスにおける、ユーザーの個人情報の取扱いについて、以下のとおりプライバシーポリシーを定めます。
            <br/><br/>
            <strong>※本サイトは架空の施設のものであり、実際の個人情報の収集や利用を目的としたものではありません。</strong>
          </p>

          {siteData.privacyPolicy.map((section, index) => (
            <div key={index} style={{ marginBottom: '30px' }}>
              <h2 style={{ color: 'var(--color-cyan)', fontSize: '1.2rem', marginBottom: '10px', paddingBottom: '5px', borderBottom: '1px solid rgba(100, 255, 218, 0.2)' }}>
                {index + 1}. {section.title}
              </h2>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: 'rgba(230, 241, 255, 0.9)' }}>
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
