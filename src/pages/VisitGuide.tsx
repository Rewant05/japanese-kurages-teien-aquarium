import { siteData } from '../config/siteData';
import { Clock, MapPin, Map, Baby, Accessibility, VolumeX, CloudRain } from 'lucide-react';

const icons = [Clock, MapPin, Map, Baby, Accessibility, VolumeX, CloudRain];

const VisitGuide = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
      <h1 className="section-title">来館ガイド</h1>
      <p style={{ textAlign: 'center', marginBottom: '60px', opacity: 0.8 }}>
        皆様が快適に海の学びを体験できるよう、ご来館に関する情報をご案内します。<br/>
        ※本サイトは架空の施設のため、実際のチケット購入等は行えません。
      </p>

      <div className="grid grid-cols-2">
        {siteData.visitGuide.map((guide, index) => {
          const Icon = icons[index % icons.length];
          return (
            <div key={index} className="glass-panel fade-in">
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                <Icon size={24} color="var(--color-cyan)" />
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{guide.title}</h3>
              </div>
              <p style={{ whiteSpace: 'pre-line', fontSize: '0.95rem', color: 'rgba(230, 241, 255, 0.8)' }}>
                {guide.content}
              </p>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '60px', textAlign: 'center' }}>
        <p style={{ color: 'var(--color-coral)', fontSize: '0.9rem' }}>{siteData.disclaimer}</p>
      </div>
    </div>
  );
};

export default VisitGuide;
