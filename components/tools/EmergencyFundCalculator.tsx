'use client';

import { useMemo, useState } from 'react';
import type { BlogLang } from '@/lib/blog';
import {
  EMERGENCY_FUND_COPY,
  LOCALE_CONFIG,
  SITUATION_MONTHS,
  SITUATIONS,
  calculateEmergencyFund,
  type Situation,
} from '@/lib/tools/emergency-fund';

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^\d]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

/** Progress ring in the style of the Spendler app's "Your Money" card. */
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
          strokeDashoffset={c * (1 - progress)}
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
  hint,
  value,
  onChange,
  format,
  currencySymbol,
}: {
  id: string;
  label: string;
  hint?: string;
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
      {hint && <p className='tool-hint'>{hint}</p>}
    </div>
  );
}

export default function EmergencyFundCalculator({ lang }: { lang: BlogLang }) {
  const t = EMERGENCY_FUND_COPY[lang];
  const cfg = LOCALE_CONFIG[lang];

  const [expenses, setExpenses] = useState(cfg.defaults.expenses);
  const [situation, setSituation] = useState<Situation>('employee');
  const [months, setMonths] = useState(SITUATION_MONTHS.employee[2]);
  const [saved, setSaved] = useState(cfg.defaults.saved);
  const [monthly, setMonthly] = useState(cfg.defaults.monthly);

  const money = useMemo(
    () => new Intl.NumberFormat(cfg.locale, { style: 'currency', currency: cfg.currency, maximumFractionDigits: 0 }),
    [cfg]
  );
  const plain = useMemo(() => new Intl.NumberFormat(cfg.locale, { maximumFractionDigits: 0 }), [cfg]);
  const currencySymbol = useMemo(
    () => money.formatToParts(0).find((p) => p.type === 'currency')?.value ?? '',
    [money]
  );
  const monthYear = useMemo(
    () => new Intl.DateTimeFormat(cfg.locale, { year: 'numeric', month: 'long' }),
    [cfg]
  );

  const result = calculateEmergencyFund({
    expenses,
    months,
    situation,
    saved,
    monthly,
    firstStep: cfg.firstStep,
  });
  const [minM, maxM] = SITUATION_MONTHS[situation];

  const reachDate = (n: number) => {
    const d = new Date();
    d.setMonth(d.getMonth() + n);
    return monthYear.format(d);
  };

  return (
    <div className='tool-calc'>
      {/* ── Inputs ── */}
      <div className='tool-card'>
        <MoneyInput
          id='ef-expenses'
          label={t.expensesLabel}
          hint={t.expensesHint}
          value={expenses}
          onChange={setExpenses}
          format={plain.format}
          currencySymbol={currencySymbol}
        />

        <div className='tool-field'>
          <span className='tool-label'>{t.situationLabel}</span>
          <div className='tool-chips' role='radiogroup' aria-label={t.situationLabel}>
            {SITUATIONS.map((s) => (
              <button
                key={s}
                type='button'
                role='radio'
                aria-checked={situation === s}
                className={situation === s ? 'is-active' : undefined}
                onClick={() => {
                  setSituation(s);
                  setMonths(SITUATION_MONTHS[s][2]);
                }}
              >
                <span>{t.situations[s].label}</span>
                <small>{t.situations[s].hint}</small>
              </button>
            ))}
          </div>
        </div>

        <div className='tool-field'>
          <div className='tool-label-row'>
            <label htmlFor='ef-months'>{t.monthsLabel}</label>
            <strong>{t.monthsUnit(months)}</strong>
          </div>
          <input
            id='ef-months'
            type='range'
            min={1}
            max={12}
            step={1}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className='tool-range'
            style={{ ['--fill' as string]: `${((months - 1) / 11) * 100}%` }}
          />
          <p className='tool-hint'>{t.recommended(minM, maxM)}</p>
        </div>

        <div className='tool-two'>
          <MoneyInput
            id='ef-saved'
            label={t.savedLabel}
            value={saved}
            onChange={setSaved}
            format={plain.format}
            currencySymbol={currencySymbol}
          />
          <MoneyInput
            id='ef-monthly'
            label={t.monthlyLabel}
            value={monthly}
            onChange={setMonthly}
            format={plain.format}
            currencySymbol={currencySymbol}
          />
        </div>
      </div>

      {/* ── Result (black card, like the app's balance card) ── */}
      <div className='tool-result' aria-live='polite'>
        <div className='tool-result-top'>
          <div>
            <p className='tool-result-label'>{t.resultLabel}</p>
            <p className='tool-result-amount'>{money.format(result.target)}</p>
            <p className='tool-result-sub'>{t.rangeLabel(money.format(result.min), money.format(result.max))}</p>
          </div>
          <Ring progress={result.progress} label={t.savedOfTarget} />
        </div>

        <div className='tool-stats'>
          <div>
            <p>{t.remainingLabel}</p>
            <strong>{money.format(result.remaining)}</strong>
          </div>
          <div>
            <p>{result.remaining === 0 ? t.reachLabel : t.whenLabel}</p>
            <strong>
              {result.remaining === 0
                ? '✓'
                : result.monthsToGoal === null
                  ? '—'
                  : t.inMonths(result.monthsToGoal, reachDate(result.monthsToGoal))}
            </strong>
          </div>
        </div>
        {result.remaining === 0 ? (
          <p className='tool-note'>{t.reached}</p>
        ) : result.monthsToGoal === null ? (
          <p className='tool-note'>{t.noMonthly}</p>
        ) : null}
      </div>

      {/* ── First milestone ── */}
      {result.target > cfg.firstStep && (
        <div className='tool-milestone'>
          <span aria-hidden='true'>{result.firstStepReached ? '✓' : '⚑'}</span>
          <div>
            <strong>{t.firstStepTitle(money.format(cfg.firstStep))}</strong>
            <p>
              {result.firstStepReached
                ? t.firstStepDone
                : result.monthsToFirstStep !== null
                  ? t.firstStepIn(result.monthsToFirstStep)
                  : t.noMonthly}
            </p>
          </div>
        </div>
      )}

      <p className='tool-privacy'>{t.privacyNote}</p>
    </div>
  );
}
