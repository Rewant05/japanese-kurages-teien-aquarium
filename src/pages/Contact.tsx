import { siteData } from '../config/siteData';

const Contact = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
      <h1 className="section-title">お問い合わせ</h1>
      
      <div className="grid grid-cols-2" style={{ maxWidth: '1000px', margin: '0 auto', alignItems: 'start' }}>
        <div className="glass-panel">
          <h2 style={{ color: 'var(--color-cyan)', marginBottom: '20px', fontSize: '1.5rem' }}>お問い合わせフォーム</h2>
          <p style={{ fontSize: '0.9rem', marginBottom: '30px', color: 'rgba(230, 241, 255, 0.7)' }}>
            ご質問やご意見がございましたら、以下のフォーム（デモ用）よりお問い合わせください。<br/>
            ※実際に送信されることはありません。
          </p>
          
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="name" style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>お名前</label>
              <input type="text" id="name" style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-glass-border)', background: 'rgba(2, 12, 27, 0.5)', color: 'white' }} required />
            </div>
            <div>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>メールアドレス</label>
              <input type="email" id="email" style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-glass-border)', background: 'rgba(2, 12, 27, 0.5)', color: 'white' }} required />
            </div>
            <div>
              <label htmlFor="type" style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>お問い合わせ種別</label>
              <select id="type" style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-glass-border)', background: 'rgba(2, 12, 27, 0.5)', color: 'white' }}>
                <option value="exhibit">展示について</option>
                <option value="visit">来館について</option>
                <option value="school">学校・団体見学について</option>
                <option value="media">取材・掲載について</option>
                <option value="other">その他</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>メッセージ</label>
              <textarea id="message" rows={5} style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-glass-border)', background: 'rgba(2, 12, 27, 0.5)', color: 'white', resize: 'vertical' }} required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>送信する（デモ）</button>
            <p style={{ fontSize: '0.8rem', color: 'rgba(230, 241, 255, 0.5)', textAlign: 'center' }}>
              ご入力いただいた情報はプライバシーポリシーに基づき適切に（架空として）処理されます。
            </p>
          </form>
        </div>

        <div>
          <div className="glass-panel" style={{ marginBottom: '20px' }}>
            <h3 style={{ color: 'var(--color-cyan)', marginBottom: '15px' }}>基本情報</h3>
            <p style={{ marginBottom: '10px' }}><strong>名称:</strong> {siteData.organizationName}</p>
            <p style={{ marginBottom: '10px' }}><strong>住所:</strong> {siteData.address}</p>
            <p style={{ marginBottom: '10px' }}><strong>メール:</strong> {siteData.email}</p>
            <p style={{ marginBottom: '10px' }}><strong>営業時間:</strong> {siteData.businessHours}</p>
          </div>
          
          <div className="glass-panel">
            <h3 style={{ color: 'var(--color-cyan)', marginBottom: '15px' }}>SNS</h3>
            <p style={{ fontSize: '0.9rem', color: 'rgba(230, 241, 255, 0.8)' }}>
              最新の展示情報や生きものの様子はInstagramでも発信しています。<br/>
              <a href={siteData.instagram} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', marginTop: '10px' }}>Instagramを見る</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
