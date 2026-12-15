'use client';

import { useMemo, useState } from 'react';
import type { BlogLang } from '@/lib/blog';
import { SAVINGS_COPY, SAVINGS_LOCALE, calculateSavings, type SavingsMode } from '@/lib/tools/savings';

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

function MoneyInput({
  id,
  label,
  value,
  onChange,
  format,
  currencySymbol,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (n: number) => void;
  format: (n: number) => string;
  currencySymbol: string;
}) {
  return (
    <div className='tool-field'>
      <label htmlFor={id}>{label}</label>
      <div className='tool-money'>
        <span aria-hidden='true'>{currencySymbol}</span>
        <input
          id={id}
          inputMode='numeric'
          autoComplete='off'
          value={value ? format(value) : ''}
          placeholder='0'
          onChange={(e) => onChange(parseAmount(e.target.value))}
        />
      </div>
    </div>
  );
}

export default function SavingsCalculator({ lang }: { lang: BlogLang }) {
  const t = SAVINGS_COPY[lang];
  const cfg = SAVINGS_LOCALE[lang];

  const [mode, setMode] = useState<SavingsMode>(lang === 'en' || lang === 'ja' ? 'goal' : 'final');
  const [start, setStart] = useState(cfg.defaults.start);
  const [monthly, setMonthly] = useState(cfg.defaults.monthly);
  const [goal, setGoal] = useState(cfg.defaults.goal);
  const [rateText, setRateText] = useState(String(cfg.defaults.rate).replace('.', lang === 'de' || lang === 'fr' ? ',' : '.'));
  const [years, setYears] = useState(cfg.defaults.years);
  const [showTable, setShowTable] = useState(false);

  const rate = Number(rateText.replace(',', '.').replace(/[^\d.]/g, '')) || 0;

  const money = useMemo(
    () => new Intl.NumberFormat(cfg.locale, { style: 'currency', currency: cfg.currency, maximumFractionDigits: 0 }),
    [cfg]
  );
  const plain = useMemo(() => new Intl.NumberFormat(cfg.locale, { maximumFractionDigits: 0 }), [cfg]);
  const currencySymbol = useMemo(
    () => money.formatToParts(0).find((p) => p.type === 'currency')?.value ?? '',
    [money]
  );

  const r = calculateSavings({ mode, start, monthly, rate, years, goal });
  const interestShare = r.final > 0 ? Math.max(0, r.interest) / r.final : 0;
  const maxBalance = Math.max(1, ...r.rows.map((x) => x.balance));

  return (
    <div className='tool-calc'>
      <div className='tool-card'>
        <div className='tool-chips' role='radiogroup' aria-label={t.h1}>
          {(['final', 'goal'] as SavingsMode[]).map((m) => (
            <button
              key={m}
              type='button'
              role='radio'
              aria-checked={mode === m}
              className={mode === m ? 'is-active' : undefined}
              onClick={() => setMode(m)}
            >
              <span>{m === 'final' ? t.modeFinal : t.modeGoal}</span>
              <small>{m === 'final' ? t.modeFinalHint : t.modeGoalHint}</small>
            </button>
          ))}
        </div>

        <div className='tool-two'>
          <MoneyInput id='sv-start' label={t.startLabel} value={start} onChange={setStart} format={plain.format} currencySymbol={currencySymbol} />
          {mode === 'final' ? (
            <MoneyInput id='sv-monthly' label={t.monthlyLabel} value={monthly} onChange={setMonthly} format={plain.format} currencySymbol={currencySymbol} />
          ) : (
            <MoneyInput id='sv-goal' label={t.goalLabel} value={goal} onChange={setGoal} format={plain.format} currencySymbol={currencySymbol} />
          )}
        </div>

        <div className='tool-field'>
          <label htmlFor='sv-rate'>{t.rateLabel}</label>
          <div className='tool-money sv-rate'>
            <input
              id='sv-rate'
              inputMode='decimal'
              autoComplete='off'
              value={rateText}
              placeholder='0'
              onChange={(e) => setRateText(e.target.value.replace(/[^\d.,]/g, '').slice(0, 5))}
            />
            <span aria-hidden='true'>%</span>
          </div>
          <p className='tool-hint'>{t.rateHint}</p>
        </div>

        <div className='tool-field'>
          <div className='tool-label-row'>
            <label htmlFor='sv-years'>{t.yearsLabel}</label>
            <strong>{t.yearsUnit(years)}</strong>
          </div>
          <input
            id='sv-years'
            type='range'
            min={1}
            max={cfg.maxYears}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className='tool-range'
            style={{ ['--fill' as string]: `${((years - 1) / (cfg.maxYears - 1)) * 100}%` }}
          />
        </div>
      </div>

      <div className='tool-result' aria-live='polite'>
        <div className='tool-result-top'>
          <div>
            <p className='tool-result-label'>{mode === 'final' ? t.resultFinalLabel : t.resultGoalLabel}</p>
            <p className='tool-result-amount'>{money.format(mode === 'final' ? r.final : r.monthly)}</p>
            <p className='tool-result-sub'>
              {mode === 'final'
                ? t.resultFinalSub(t.yearsUnit(years), money.format(monthly))
                : t.resultGoalSub(money.format(goal), t.yearsUnit(years))}
            </p>
          </div>
          <Ring progress={interestShare} label={t.ringLabel} />
        </div>

        <div className='tool-stats'>
          <div>
            <p>{t.depositsLabel}</p>
            <strong>{money.format(r.deposits)}</strong>
          </div>
          <div>
            <p>{t.interestLabel}</p>
            <strong>{money.format(Math.max(0, r.interest))}</strong>
          </div>
        </div>
        {mode === 'goal' && r.goalReachedWithoutSaving && <p className='tool-note'>{t.goalReached}</p>}

        <div className='sv-chart'>
          <p className='bp-top-title'>{t.chartTitle}</p>
          <div className='sv-bars' role='img' aria-label={t.chartTitle}>
            {r.rows.map((row) => (
              <div key={row.year} className='sv-bar' title={`${t.tableYear} ${row.year}: ${money.format(row.balance)}`}>
                <i className='sv-int' style={{ height: `${(Math.max(0, row.interest) / maxBalance) * 100}%` }} />
                <i className='sv-dep' style={{ height: `${(row.deposits / maxBalance) * 100}%` }} />
              </div>
            ))}
          </div>
          <div className='sv-legend'>
            <span><i className='sv-dep' /> {t.depositsLabel}</span>
            <span><i className='sv-int' /> {t.interestLabel}</span>
          </div>
        </div>
      </div>

      <div className='sv-table-wrap'>
        <button type='button' className='bp-btn' onClick={() => setShowTable((v) => !v)} aria-expanded={showTable}>
          {t.tableToggle} {showTable ? '↑' : '↓'}
        </button>
        {showTable && (
          <table className='sv-table'>
            <thead>
              <tr>
                <th>{t.tableYear}</th>
                <th>{t.tableDeposits}</th>
                <th>{t.tableInterest}</th>
                <th>{t.tableBalance}</th>
              </tr>
            </thead>
            <tbody>
              {r.rows.map((row) => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td>{money.format(row.deposits)}</td>
                  <td>{money.format(Math.max(0, row.interest))}</td>
                  <td>{money.format(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <p className='tool-privacy'>
        {t.taxNote} {t.privacyNote}
      </p>
    </div>
  );
}
