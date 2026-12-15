'use client';

import { useMemo, useState } from 'react';
import { DEFAULT_FUNDS, FUND_IDEAS, calculateFunds, type SinkingFund } from '@/lib/tools/sinking-fund';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const plain = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^\d]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

function Ring({ progress, label }: { progress: number; label: string }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  const pct = Math.round(progress * 100);
  return (
    <div className='tool-ring' aria-label={`${pct}% ${label}`}>
      <svg viewBox='0 0 100 100' width='112' height='112' aria-hidden='true'>
        <circle cx='50' cy='50' r={r} fill='none' stroke='rgba(255,255,255,0.16)' strokeWidth='8' />
        <circle
          cx='50'
          cy='50'
          r={r}
          fill='none'
          stroke='#fff'
          strokeWidth='8'
          strokeLinecap='round'
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.max(0, Math.min(1, progress)))}
          transform='rotate(-90 50 50)'
          style={{ transition: 'stroke-dashoffset 0.35s ease' }}
        />
      </svg>
      <div className='tool-ring-text'>
        <strong>{pct}%</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

function Money({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <label className='sf-field'>
      <span>{label}</span>
      <div className='sf-money'>
        <b aria-hidden='true'>$</b>
        <input inputMode='numeric' autoComplete='off' value={value ? plain.format(value) : ''} placeholder='0' onChange={(e) => onChange(parseAmount(e.target.value))} />
      </div>
    </label>
  );
}

export default function SinkingFundCalculator() {
  const [funds, setFunds] = useState<SinkingFund[]>(DEFAULT_FUNDS);
  const r = useMemo(() => calculateFunds(funds), [funds]);
  const nextId = () => Math.max(0, ...funds.map((f) => f.id)) + 1;

  const update = (id: number, patch: Partial<SinkingFund>) =>
    setFunds((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  const remove = (id: number) => setFunds((prev) => prev.filter((f) => f.id !== id));
  const add = (name = '') =>
    setFunds((prev) => [...prev, { id: nextId(), name, target: 0, saved: 0, months: 12 }]);

  const unused = FUND_IDEAS.filter((i) => !funds.some((f) => f.name === i)).slice(0, 5);
  const maxMonthly = Math.max(1, ...r.rows.map((x) => x.monthly));

  return (
    <div className='tool-calc'>
      <div className='tool-card'>
        <span className='tool-label'>Your sinking funds</span>
        <ul className='sf-list'>
          {funds.map((f) => {
            const row = r.rows.find((x) => x.id === f.id)!;
            return (
              <li key={f.id} className='sf-item'>
                <div className='sf-top'>
                  <input
                    className='sf-name'
                    value={f.name}
                    placeholder='Fund name'
                    aria-label='Fund name'
                    onChange={(e) => update(f.id, { name: e.target.value.slice(0, 40) })}
                  />
                  <button type='button' className='sf-remove' aria-label={`Remove ${f.name || 'fund'}`} onClick={() => remove(f.id)}>
                    ×
                  </button>
                </div>
                <div className='sf-grid'>
                  <Money label='Goal' value={f.target} onChange={(n) => update(f.id, { target: n })} />
                  <Money label='Saved so far' value={f.saved} onChange={(n) => update(f.id, { saved: n })} />
                  <label className='sf-field'>
                    <span>Months until due</span>
                    <div className='sf-stepper'>
                      <button type='button' aria-label='Fewer months' onClick={() => update(f.id, { months: Math.max(1, f.months - 1) })}>
                        −
                      </button>
                      <input
                        inputMode='numeric'
                        value={f.months}
                        aria-label='Months until due'
                        onChange={(e) => update(f.id, { months: Math.min(120, Math.max(1, parseAmount(e.target.value) || 1)) })}
                      />
                      <button type='button' aria-label='More months' onClick={() => update(f.id, { months: Math.min(120, f.months + 1) })}>
                        +
                      </button>
                    </div>
                  </label>
                </div>
                <div className='sf-row-result'>
                  <span>{row.remaining === 0 && f.target > 0 ? 'Fully funded ✓' : `${money.format(row.monthly)}/month`}</span>
                  <div className='bp-bar sf-bar'>
                    <i style={{ width: `${row.progress * 100}%` }} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className='bp-actions sf-actions'>
          <button type='button' className='bp-btn bp-btn-dark' onClick={() => add()}>
            + Add a fund
          </button>
          {unused.map((i) => (
            <button key={i} type='button' className='bp-btn' onClick={() => add(i)}>
              + {i}
            </button>
          ))}
        </div>
      </div>

      <div className='tool-result' aria-live='polite'>
        <div className='tool-result-top'>
          <div>
            <p className='tool-result-label'>Set aside each month</p>
            <p className='tool-result-amount'>{money.format(r.monthly)}</p>
            <p className='tool-result-sub'>
              for {funds.length} {funds.length === 1 ? 'fund' : 'funds'} · {money.format(r.saved)} of {money.format(r.target)} saved
            </p>
          </div>
          <Ring progress={r.progress} label='funded' />
        </div>
        <div className='tool-stats'>
          <div>
            <p>Per paycheck (every 2 weeks)</p>
            <strong>{money.format(r.biweekly)}</strong>
          </div>
          <div>
            <p>Per week</p>
            <strong>{money.format(r.weekly)}</strong>
          </div>
        </div>
        {r.rows.some((x) => x.monthly > 0) && (
          <div className='bp-top'>
            <p className='bp-top-title'>Monthly amount per fund</p>
            <ul>
              {[...r.rows]
                .filter((x) => x.monthly > 0)
                .sort((a, b) => b.monthly - a.monthly)
                .map((x) => (
                  <li key={x.id}>
                    <div className='bp-top-row'>
                      <span>{x.name || 'Untitled fund'}</span>
                      <span>{money.format(x.monthly)}</span>
                    </div>
                    <div className='bp-bar'>
                      <i style={{ width: `${(x.monthly / maxMonthly) * 100}%` }} />
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        )}
      </div>
      <p className='tool-privacy'>Calculated in your browser. Nothing you enter is saved or sent anywhere.</p>
    </div>
  );
}
