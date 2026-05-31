import { useState } from 'react';
import { products, buildingMultiplier, locationMultiplier } from '../../data/products';

interface KalkulatorItem {
  productId: string;
  width: number;
  height: number;
  qty: number;
}

interface KalkulatorProps {
  waNumber?: string;
}

function formatRp(n: number): string {
  if (n >= 1_000_000) return `Rp ${(n / 1_000_000).toFixed(1)} jt`;
  if (n >= 1_000) return `Rp ${(n / 1_000).toFixed(0)} rb`;
  return `Rp ${n}`;
}

function formatFull(n: number): string {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

export default function Kalkulator({ waNumber = '6281200000000' }: KalkulatorProps) {
  const [items, setItems] = useState<KalkulatorItem[]>([
    { productId: 'pintu-swing', width: 0.9, height: 2.1, qty: 1 },
  ]);
  const [building, setBuilding] = useState('rumah');
  const [location, setLocation] = useState('jabodetabek');

  function addItem() {
    setItems(prev => [...prev, { productId: 'jendela-casement', width: 0.8, height: 1.2, qty: 1 }]);
  }

  function removeItem(i: number) {
    setItems(prev => prev.filter((_, idx) => idx !== i));
  }

  function updateItem(i: number, field: keyof KalkulatorItem, value: string | number) {
    setItems(prev => prev.map((item, idx) => idx === i ? { ...item, [field]: value } : item));
  }

  // Calculate
  let totalMaterial = 0;
  const lineItems = items.map(item => {
    const prod = products.find(p => p.id === item.productId)!;
    const area = item.width * item.height;
    const unitPrice = prod.pricePerM2 * area * (buildingMultiplier[building] ?? 1);
    const subtotal = unitPrice * item.qty;
    totalMaterial += subtotal;
    return { ...item, prod, unitPrice, subtotal };
  });

  const jasa = totalMaterial * 0.22;
  const grandTotal = (totalMaterial + jasa) * (locationMultiplier[location] ?? 1);

  const waMsg = encodeURIComponent(
    `Halo, saya sudah coba kalkulator estimasi dan ingin mendapat penawaran resmi untuk proyek UPVC saya`
  );
  const waUrl = `https://wa.me/${waNumber}?text=${waMsg}`;

  return (
    <div className="kalk">
      {/* Config row */}
      <div className="kalk__config">
        <div className="kalk__field">
          <label className="kalk__label" htmlFor="building">Tipe bangunan</label>
          <select id="building" className="kalk__select" value={building} onChange={e => setBuilding(e.target.value)}>
            <option value="rumah">Rumah</option>
            <option value="apartemen">Apartemen</option>
            <option value="ruko">Ruko / Komersial</option>
            <option value="hotel">Hotel</option>
          </select>
        </div>
        <div className="kalk__field">
          <label className="kalk__label" htmlFor="location">Lokasi proyek</label>
          <select id="location" className="kalk__select" value={location} onChange={e => setLocation(e.target.value)}>
            <option value="jabodetabek">Jabodetabek</option>
            <option value="bandung">Bandung</option>
            <option value="surabaya">Surabaya</option>
            <option value="jawa-lain">Jawa lainnya</option>
            <option value="luar-jawa">Luar Jawa</option>
          </select>
        </div>
      </div>

      {/* Items */}
      <div className="kalk__items">
        {lineItems.map((item, i) => (
          <div key={i} className="kalk__item">
            <div className="kalk__item-header">
              <span className="kalk__item-num">Bukaan {i + 1}</span>
              {items.length > 1 && (
                <button className="kalk__remove" onClick={() => removeItem(i)} aria-label="Hapus bukaan">✕</button>
              )}
            </div>

            <div className="kalk__item-fields">
              <div className="kalk__field">
                <label className="kalk__label" htmlFor={`prod-${i}`}>Produk</label>
                <select
                  id={`prod-${i}`}
                  className="kalk__select"
                  value={item.productId}
                  onChange={e => updateItem(i, 'productId', e.target.value)}
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="kalk__field">
                <label className="kalk__label" htmlFor={`w-${i}`}>Lebar (m)</label>
                <input
                  id={`w-${i}`}
                  type="number"
                  className="kalk__input"
                  min="0.3"
                  max="5"
                  step="0.1"
                  value={item.width}
                  onChange={e => updateItem(i, 'width', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="kalk__field">
                <label className="kalk__label" htmlFor={`h-${i}`}>Tinggi (m)</label>
                <input
                  id={`h-${i}`}
                  type="number"
                  className="kalk__input"
                  min="0.3"
                  max="4"
                  step="0.1"
                  value={item.height}
                  onChange={e => updateItem(i, 'height', parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="kalk__field">
                <label className="kalk__label" htmlFor={`qty-${i}`}>Jumlah</label>
                <input
                  id={`qty-${i}`}
                  type="number"
                  className="kalk__input"
                  min="1"
                  max="100"
                  step="1"
                  value={item.qty}
                  onChange={e => updateItem(i, 'qty', parseInt(e.target.value) || 1)}
                />
              </div>
            </div>

            <div className="kalk__item-sub">
              Subtotal: <strong>{formatFull(item.subtotal)}</strong>
            </div>
          </div>
        ))}
      </div>

      <button className="kalk__add" onClick={addItem}>
        + Tambah bukaan
      </button>

      {/* Result */}
      <div className="kalk__result" aria-live="polite">
        <div className="kalk__result-rows">
          <div className="kalk__result-row">
            <span>Subtotal material</span>
            <span>{formatFull(totalMaterial)}</span>
          </div>
          <div className="kalk__result-row">
            <span>Jasa instalasi (22%)</span>
            <span>{formatFull(jasa)}</span>
          </div>
          {location !== 'jabodetabek' && (
            <div className="kalk__result-row">
              <span>Penyesuaian lokasi</span>
              <span>×{locationMultiplier[location]}</span>
            </div>
          )}
        </div>
        <div className="kalk__result-total">
          <span>Estimasi Total</span>
          <span className="kalk__result-amount">{formatRp(grandTotal)}</span>
        </div>
        <p className="kalk__disclaimer">
          * Estimasi 2025. Final setelah survey aktual di lokasi Anda.
        </p>
      </div>

      <a href={waUrl} className="kalk__cta" target="_blank" rel="noopener noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Dapatkan Penawaran Resmi
      </a>

      <style>{`
        .kalk { display: flex; flex-direction: column; gap: 20px; }

        .kalk__config { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

        .kalk__label {
          display: block; font-size: 0.75rem; font-weight: 600;
          color: #4a5568; margin-bottom: 5px; text-transform: uppercase; letter-spacing: .04em;
        }

        .kalk__select, .kalk__input {
          width: 100%; padding: 9px 12px;
          border: 1.5px solid #D6EAF2; border-radius: 8px;
          font-size: 0.88rem; color: #1a1a2e; background: #fff;
          transition: border-color .18s ease;
        }
        .kalk__select:focus, .kalk__input:focus {
          outline: none; border-color: #3A7CA5;
        }

        .kalk__items { display: flex; flex-direction: column; gap: 12px; }

        .kalk__item {
          border: 1.5px solid #D6EAF2; border-radius: 10px;
          padding: 16px; background: #F2F7FA;
        }

        .kalk__item-header {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 12px;
        }

        .kalk__item-num { font-size: 0.78rem; font-weight: 600; color: #3A7CA5; }

        .kalk__remove {
          background: none; border: none; cursor: pointer;
          color: #718096; font-size: 0.85rem; padding: 2px 6px;
          border-radius: 4px; transition: color .18s, background .18s;
        }
        .kalk__remove:hover { color: #A32D2D; background: #fee2e2; }

        .kalk__item-fields {
          display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 10px;
        }

        .kalk__item-sub {
          margin-top: 10px; padding-top: 10px;
          border-top: 1px solid #D6EAF2;
          font-size: 0.82rem; color: #4a5568; text-align: right;
        }
        .kalk__item-sub strong { color: #1E3A5F; }

        .kalk__add {
          align-self: flex-start; padding: 9px 18px;
          border: 1.5px dashed #6AAEC6; border-radius: 8px;
          font-size: 0.85rem; font-weight: 600; color: #3A7CA5;
          background: none; cursor: pointer;
          transition: background .18s, color .18s;
        }
        .kalk__add:hover { background: #D6EAF2; color: #1E3A5F; }

        .kalk__result {
          background: #1E3A5F; border-radius: 12px; padding: 20px;
        }

        .kalk__result-rows { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }

        .kalk__result-row {
          display: flex; justify-content: space-between;
          font-size: 0.85rem; color: #A8D4E6;
        }

        .kalk__result-total {
          display: flex; justify-content: space-between; align-items: baseline;
          padding-top: 14px; border-top: 1px solid rgba(255,255,255,.15);
          font-weight: 600;
        }
        .kalk__result-total > span:first-child { font-size: 0.88rem; color: #A8D4E6; }

        .kalk__result-amount {
          font-family: 'DM Serif Display', serif;
          font-size: 1.8rem; color: #fff;
        }

        .kalk__disclaimer {
          margin-top: 10px; font-size: 0.7rem; color: #718096;
        }

        .kalk__cta {
          display: flex; align-items: center; justify-content: center; gap: 10px;
          padding: 14px 24px; background: #25D366; color: #fff;
          border-radius: 10px; font-weight: 600; font-size: 0.95rem;
          text-decoration: none; transition: background .18s, transform .18s;
        }
        .kalk__cta:hover { background: #1ebe5d; transform: translateY(-1px); color: #fff; }

        @media (max-width: 599px) {
          .kalk__config { grid-template-columns: 1fr; }
          .kalk__item-fields { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </div>
  );
}
