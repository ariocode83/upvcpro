import { useState } from 'react';

const noiseReferences = [
  { label: 'Berbisik',       db: 30,  color: '#639922' },
  { label: 'Perpustakaan',   db: 40,  color: '#639922' },
  { label: 'Obrolan normal', db: 60,  color: '#BA7517' },
  { label: 'Jalan raya',     db: 75,  color: '#D85A30' },
  { label: 'Kereta api',     db: 90,  color: '#A32D2D' },
  { label: 'Konser musik',   db: 100, color: '#A32D2D' },
];

const glassOptions = [
  { label: '4mm (standar)',         db: 25 },
  { label: '5mm',                   db: 30 },
  { label: '6mm',                   db: 33 },
  { label: '8mm double glazing',    db: 42 },
];

const materialComparisons = [
  { label: 'Kayu biasa',   reduction: 18 },
  { label: 'Aluminium',    reduction: 22 },
];

function getVerdict(dbInside: number): { text: string; color: string } {
  if (dbInside <= 35) return { text: 'Sangat nyaman — setara perpustakaan. Tidur pun tidak terganggu.', color: '#639922' };
  if (dbInside <= 45) return { text: 'Nyaman untuk hunian — percakapan normal tidak terdengar dari luar.', color: '#639922' };
  if (dbInside <= 55) return { text: 'Cukup tenang — sedikit terasa bising di saat hening. Pertimbangkan kaca lebih tebal.', color: '#BA7517' };
  return { text: 'Masih terdengar jelas — pertimbangkan kaca lebih tebal atau double glazing.', color: '#A32D2D' };
}

interface SimulasiSuaraProps {
  waNumber?: string;
}

export default function SimulasiSuara({ waNumber = '6281200000000' }: SimulasiSuaraProps) {
  const [outsideDb, setOutsideDb] = useState(75);
  const [glassIdx, setGlassIdx] = useState(2);

  const glass = glassOptions[glassIdx];
  const dbInside = Math.max(0, outsideDb - glass.db);
  const verdict = getVerdict(dbInside);
  const maxDb = 100;

  const waMsg = encodeURIComponent(
    `Halo, saya sudah coba simulasi peredaman suara dan ingin konsultasi solusi terbaik untuk rumah saya`
  );
  const waUrl = `https://wa.me/${waNumber}?text=${waMsg}`;

  const currentNoise = noiseReferences.find(n => n.db === outsideDb) ?? noiseReferences[3];

  return (
    <div className="sim">
      {/* Slider kebisingan luar */}
      <div className="sim__section">
        <label className="sim__label" htmlFor="outside-db">
          Tingkat kebisingan di luar rumah Anda
        </label>
        <div className="sim__noise-refs">
          {noiseReferences.map(n => (
            <button
              key={n.db}
              className={`sim__noise-btn ${outsideDb === n.db ? 'sim__noise-btn--active' : ''}`}
              onClick={() => setOutsideDb(n.db)}
              style={{ '--dot-color': n.color } as React.CSSProperties}
            >
              {n.label}
              <span className="sim__noise-db">{n.db} dB</span>
            </button>
          ))}
        </div>
        <input
          id="outside-db"
          type="range"
          className="sim__slider"
          min="30"
          max="100"
          step="5"
          value={outsideDb}
          onChange={e => setOutsideDb(Number(e.target.value))}
          aria-label={`Kebisingan luar: ${outsideDb} dB`}
        />
        <div className="sim__slider-val" style={{ color: currentNoise.color }}>
          {outsideDb} dB — {noiseReferences.find(n => n.db === outsideDb)?.label ?? 'Kustom'}
        </div>
      </div>

      {/* Pilih kaca */}
      <div className="sim__section">
        <p className="sim__label">Pilih ketebalan kaca UPVC</p>
        <div className="sim__glass-opts">
          {glassOptions.map((g, i) => (
            <button
              key={i}
              className={`sim__glass-btn ${glassIdx === i ? 'sim__glass-btn--active' : ''}`}
              onClick={() => setGlassIdx(i)}
            >
              {g.label}
              <span className="sim__glass-red">−{g.db} dB</span>
            </button>
          ))}
        </div>
      </div>

      {/* Hasil */}
      <div className="sim__result" aria-live="polite">
        <p className="sim__result-label">Estimasi kebisingan di dalam ruangan</p>
        <div className="sim__bars">
          {/* Luar */}
          <div className="sim__bar-row">
            <span className="sim__bar-tag">Luar</span>
            <div className="sim__bar-track">
              <div
                className="sim__bar-fill sim__bar-fill--outside"
                style={{ width: `${(outsideDb / maxDb) * 100}%` }}
              />
            </div>
            <span className="sim__bar-num">{outsideDb} dB</span>
          </div>

          {/* Pembanding material lain */}
          {materialComparisons.map(m => {
            const dbM = Math.max(0, outsideDb - m.reduction);
            return (
              <div key={m.label} className="sim__bar-row">
                <span className="sim__bar-tag">{m.label}</span>
                <div className="sim__bar-track">
                  <div
                    className="sim__bar-fill sim__bar-fill--other"
                    style={{ width: `${(dbM / maxDb) * 100}%` }}
                  />
                </div>
                <span className="sim__bar-num">{dbM} dB</span>
              </div>
            );
          })}

          {/* UPVC */}
          <div className="sim__bar-row sim__bar-row--highlight">
            <span className="sim__bar-tag">UPVC {glass.label.split(' ')[0]}</span>
            <div className="sim__bar-track">
              <div
                className="sim__bar-fill sim__bar-fill--upvc"
                style={{ width: `${(dbInside / maxDb) * 100}%` }}
              />
            </div>
            <span className="sim__bar-num sim__bar-num--highlight">{dbInside} dB</span>
          </div>
        </div>

        <div className="sim__verdict" style={{ borderColor: verdict.color }}>
          <span className="sim__verdict-icon" style={{ color: verdict.color }}>
            {dbInside <= 45 ? '✓' : dbInside <= 55 ? '!' : '⚠'}
          </span>
          <p style={{ color: verdict.color }}>{verdict.text}</p>
        </div>
      </div>

      <a href={waUrl} className="sim__cta" target="_blank" rel="noopener noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Konsultasi Solusi Peredaman
      </a>

      <style>{`
        .sim { display: flex; flex-direction: column; gap: 24px; }

        .sim__section { display: flex; flex-direction: column; gap: 12px; }

        .sim__label {
          font-size: 0.78rem; font-weight: 600; text-transform: uppercase;
          letter-spacing: .05em; color: #4a5568;
        }

        .sim__noise-refs {
          display: flex; flex-wrap: wrap; gap: 8px;
        }

        .sim__noise-btn {
          display: flex; flex-direction: column; align-items: center; gap: 2px;
          padding: 8px 12px; border-radius: 8px; font-size: 0.78rem;
          border: 1.5px solid #D6EAF2; background: #F2F7FA; cursor: pointer;
          transition: all .18s ease; color: #4a5568;
          position: relative;
        }
        .sim__noise-btn::before {
          content: ''; display: block; width: 8px; height: 8px;
          border-radius: 50%; background: var(--dot-color); margin-bottom: 2px;
        }
        .sim__noise-btn--active {
          border-color: #1E3A5F; background: #1E3A5F; color: #fff;
        }
        .sim__noise-btn--active::before { background: #6AAEC6; }

        .sim__noise-db { font-size: 0.68rem; font-weight: 700; }

        .sim__slider {
          width: 100%; accent-color: #3A7CA5; height: 6px; cursor: pointer;
        }

        .sim__slider-val {
          font-family: 'DM Serif Display', serif; font-size: 1.1rem; font-weight: 400;
          text-align: center;
        }

        .sim__glass-opts { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }

        .sim__glass-btn {
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          padding: 12px; border-radius: 10px; font-size: 0.8rem;
          border: 1.5px solid #D6EAF2; background: #F2F7FA; cursor: pointer;
          transition: all .18s ease; color: #4a5568;
        }
        .sim__glass-btn--active {
          border-color: #1E3A5F; background: #1E3A5F; color: #fff;
        }
        .sim__glass-red { font-weight: 700; font-size: 0.9rem; color: #0F6E56; }
        .sim__glass-btn--active .sim__glass-red { color: #6AAEC6; }

        .sim__result {
          background: #F2F7FA; border-radius: 12px; padding: 20px;
          display: flex; flex-direction: column; gap: 16px;
        }

        .sim__result-label {
          font-size: 0.78rem; font-weight: 600; text-transform: uppercase;
          letter-spacing: .05em; color: #4a5568;
        }

        .sim__bars { display: flex; flex-direction: column; gap: 10px; }

        .sim__bar-row {
          display: grid; grid-template-columns: 120px 1fr 56px;
          align-items: center; gap: 10px;
        }

        .sim__bar-tag { font-size: 0.78rem; color: #4a5568; text-align: right; }
        .sim__bar-row--highlight .sim__bar-tag { font-weight: 700; color: #1E3A5F; }

        .sim__bar-track {
          height: 10px; background: #D6EAF2; border-radius: 5px; overflow: hidden;
        }

        .sim__bar-fill { height: 100%; border-radius: 5px; transition: width .4s ease; }
        .sim__bar-fill--outside { background: #A32D2D; }
        .sim__bar-fill--other   { background: #718096; }
        .sim__bar-fill--upvc    { background: #0F6E56; }

        .sim__bar-num { font-size: 0.82rem; font-weight: 600; color: #4a5568; }
        .sim__bar-num--highlight { color: #0F6E56; font-size: 1rem; }

        .sim__verdict {
          display: flex; align-items: flex-start; gap: 10px;
          padding: 14px; border-radius: 8px; border-left: 4px solid;
          background: #fff;
        }
        .sim__verdict-icon { font-size: 1.1rem; font-weight: 700; flex-shrink: 0; }
        .sim__verdict p { font-size: 0.88rem; line-height: 1.6; font-weight: 500; }

        .sim__cta {
          display: flex; align-items: center; justify-content: center; gap: 10px;
          padding: 14px 24px; background: #25D366; color: #fff;
          border-radius: 10px; font-weight: 600; font-size: 0.95rem;
          text-decoration: none; transition: background .18s, transform .18s;
        }
        .sim__cta:hover { background: #1ebe5d; transform: translateY(-1px); color: #fff; }

        @media (max-width: 599px) {
          .sim__glass-opts { grid-template-columns: 1fr 1fr; }
          .sim__bar-row { grid-template-columns: 90px 1fr 46px; }
        }
      `}</style>
    </div>
  );
}
