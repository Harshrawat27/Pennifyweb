'use client';

import { useMemo, useState } from 'react';
import type { BlogLang } from '@/lib/blog';
import {
  BUDGET_COPY,
  BUDGET_LOCALE,
  calculateBudget,
  suggestedBudgets,
  type BudgetRowInput,
} from '@/lib/tools/budget-planner';

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^\d]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

/** Progress ring in the style of the Spendler app's "Your Money" card. */
function Ring({ progress, label }: { progress: number; label: string }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, progress));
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
          stroke={progress > 1 ? '#ff6b5b' : '#fff'}
          strokeWidth='8'
          strokeLinecap='round'
          strokeDasharray={c}
          strokeDashoffset={c * (1 - clamped)}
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

function CellInput({
  value,
  onChange,
  label,
  format,
  placeholder,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  format: (n: number) => string;
  placeholder?: string;
}) {
  return (
    <input
      className='bp-input'
      inputMode='numeric'
      autoComplete='off'
      aria-label={label}
      value={value ? format(value) : ''}
      placeholder={placeholder ?? '0'}
      onChange={(e) => onChange(parseAmount(e.target.value))}
    />
  );
}

export default function BudgetPlanner({ lang }: { lang: BlogLang }) {
  const t = BUDGET_COPY[lang];
  const loc = BUDGET_LOCALE[lang];

  const [income, setIncome] = useState<number[]>(() => loc.income.map((i) => i.example));
  const [rows, setRows] = useState<Record<string, BudgetRowInput>>(() =>
    Object.fromEntries(loc.categories.map((c) => [c.id, { budget: c.example, actual: 0 }]))
  );

  const money = useMemo(
    () => new Intl.NumberFormat(loc.locale, { style: 'currency', currency: loc.currency, maximumFractionDigits: 0 }),
    [loc]
  );
  const plain = useMemo(() => new Intl.NumberFormat(loc.locale, { maximumFractionDigits: 0 }), [loc]);
  const pct = useMemo(() => new Intl.NumberFormat(loc.locale, { style: 'percent', maximumFractionDigits: 0 }), [loc]);
  const currencySymbol = useMemo(
    () => money.formatToParts(0).find((p) => p.type === 'currency')?.value ?? '',
    [money]
  );

  const r = calculateBudget(loc.categories, income, rows);

  const setRow = (id: string, key: keyof BudgetRowInput, n: number) =>
    setRows((prev) => ({ ...prev, [id]: { ...prev[id], [key]: n } }));

  const fillFromIncome = () => {
    const s = suggestedBudgets(loc, r.income);
    setRows((prev) => Object.fromEntries(loc.categories.map((c) => [c.id, { ...prev[c.id], budget: s[c.id] }])));
  };
  const clearActual = () =>
    setRows((prev) => Object.fromEntries(Object.entries(prev).map(([k, v]) => [k, { ...v, actual: 0 }])));

  const diff = r.totalBudget - r.totalActual;

  return (
    <div className='tool-calc'>
      {/* ── Income ── */}
      <div className='tool-card'>
        <div className='tool-field'>
          <span className='tool-label'>{t.incomeTitle}</span>
          <div className='bp-income'>
            {loc.income.map((inc, i) => (
              <label key={inc.id} className='bp-income-row'>
                <span>{inc.name}</span>
                <div className='tool-money'>
                  <span aria-hidden='true'>{currencySymbol}</span>
                  <input
                    inputMode='numeric'
                    autoComplete='off'
                    value={income[i] ? plain.format(income[i]) : ''}
                    placeholder='0'
                    onChange={(e) => {
                      const n = parseAmount(e.target.value);
                      setIncome((prev) => prev.map((v, j) => (j === i ? n : v)));
                    }}
                  />
                </div>
              </label>
            ))}
          </div>
        </div>
        <div className='bp-actions'>
          <button type='button' className='bp-btn bp-btn-dark' onClick={fillFromIncome}>
            {t.fillButton}
          </button>
          {r.hasActual && (
            <button type='button' className='bp-btn' onClick={clearActual}>
              {t.clearActual}
            </button>
          )}
        </div>
        <p className='tool-hint'>{t.fillHint}</p>
      </div>

      {/* ── Categories ── */}
      <div className='tool-card bp-table-card'>
        <div className='bp-head'>
          <span className='tool-label'>{t.expensesTitle}</span>
          <span className='bp-col'>{t.budgetCol}</span>
          <span className='bp-col'>{t.actualCol}</span>
        </div>
        <ul className='bp-rows'>
          {loc.categories.map((c) => {
            const row = rows[c.id];
            const d = row.budget - row.actual;
            return (
              <li key={c.id} className={c.savings ? 'bp-row is-savings' : 'bp-row'}>
                <div className='bp-name'>
                  <span>{c.name}</span>
                  {row.actual > 0 && row.budget > 0 && (
                    <small className={d < 0 ? 'is-over' : undefined}>
                      {d < 0 ? t.over(money.format(-d)) : d === 0 ? '✓' : t.under(money.format(d))}
                    </small>
                  )}
                </div>
                <CellInput
                  value={row.budget}
                  onChange={(n) => setRow(c.id, 'budget', n)}
                  label={`${c.name} ${t.budgetCol}`}
                  format={plain.format}
                />
                <CellInput
                  value={row.actual}
                  onChange={(n) => setRow(c.id, 'actual', n)}
                  label={`${c.name} ${t.actualCol}`}
                  format={plain.format}
                  placeholder='–'
                />
              </li>
            );
          })}
          <li className='bp-row bp-total'>
            <div className='bp-name'>
              <span>Σ</span>
            </div>
            <strong>{plain.format(r.totalBudget)}</strong>
            <strong>{r.hasActual ? plain.format(r.totalActual) : '–'}</strong>
          </li>
        </ul>
        <p className='tool-hint'>{t.actualHint}</p>
      </div>

      {/* ── Result (black card, like the app's balance card) ── */}
      <div className='tool-result' aria-live='polite'>
        <div className='tool-result-top'>
          <div>
            <p className='tool-result-label'>{r.hasActual ? t.resultActualLabel : t.resultPlanLabel}</p>
            <p className={r.left < 0 ? 'tool-result-amount is-negative' : 'tool-result-amount'}>
              {money.format(r.left)}
            </p>
            <p className='tool-result-sub'>
              {r.hasActual
                ? t.resultActualSub(money.format(r.income), money.format(r.totalActual))
                : t.resultPlanSub(money.format(r.income), money.format(r.totalBudget))}
            </p>
          </div>
          {r.hasActual ? (
            <Ring progress={r.used} label={t.ringUsed} />
          ) : (
            <Ring progress={r.savingsRate} label={t.ringSavings} />
          )}
        </div>

        <div className='tool-stats'>
          {r.hasActual ? (
            <>
              <div>
                <p>{t.statActual}</p>
                <strong>{money.format(r.totalActual)}</strong>
              </div>
              <div>
                <p>{t.statDiff}</p>
                <strong>{diff < 0 ? t.over(money.format(-diff)) : t.under(money.format(diff))}</strong>
              </div>
            </>
          ) : (
            <>
              <div>
                <p>{t.statBudget}</p>
                <strong>{money.format(r.totalBudget)}</strong>
              </div>
              <div>
                <p>{t.statSavings}</p>
                <strong>
                  {money.format(Math.round(r.savingsRate * r.income))} · {pct.format(r.savingsRate)}
                </strong>
              </div>
            </>
          )}
        </div>

        {r.top.length > 0 && (
          <div className='bp-top'>
            <p className='bp-top-title'>{t.topTitle}</p>
            <ul>
              {r.top.map((c) => (
                <li key={c.id}>
                  <div className='bp-top-row'>
                    <span>{c.name}</span>
                    <span>
                      {money.format(c.amount)} · {pct.format(c.share)}
                    </span>
                  </div>
                  <div className='bp-bar'>
                    <i style={{ width: `${Math.min(100, c.share * 100)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
        {r.left < 0 && <p className='tool-note'>{t.negativeNote}</p>}
      </div>

      <p className='tool-privacy'>{t.privacyNote}</p>
    </div>
  );
}
