import { siteData } from '../config/siteData';

const Conservation = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
      <h1 className="section-title">海を守る取り組み</h1>
      
      <div style={{ maxWidth: '800px', margin: '0 auto 60px', textAlign: 'center', lineHeight: 1.8 }}>
        <p>
          海月庭園では、海の美しさを展示するだけでなく、海が直面している課題を知っていただくための教育活動にも力を入れています。（※架空の設定です）
        </p>
      </div>

      <div className="grid grid-cols-2">
        {siteData.conservation.map((item, index) => (
          <div key={index} className="glass-panel fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <h3 style={{ color: 'var(--color-cyan)', fontSize: '1.2rem', marginBottom: '15px' }}>{item.title}</h3>
            <p style={{ fontSize: '0.95rem', color: 'rgba(230, 241, 255, 0.8)', lineHeight: 1.7 }}>
              {item.content}
            </p>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '60px', padding: '40px', background: 'rgba(255, 117, 151, 0.1)', borderRadius: '16px', border: '1px solid rgba(255, 117, 151, 0.2)', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--color-coral)', marginBottom: '15px', fontSize: '1.5rem' }}>小さな行動から、海を豊かに</h2>
        <p style={{ fontSize: '0.95rem' }}>マイボトルの持参、ゴミの分別、身近な自然を観察すること。一人ひとりの選択が、大きな海を守る力になります。</p>
      </div>
    </div>
  );
};

export default Conservation;
