'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { calculateTedori } from '@/lib/tools/tedori';
import { BUDGET_LOCALE } from '@/lib/tools/budget-planner';

const yen = new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY', maximumFractionDigits: 0 });
const plain = new Intl.NumberFormat('ja-JP', { maximumFractionDigits: 0 });
const PRESETS = [3_000_000, 4_000_000, 5_000_000, 6_000_000, 8_000_000];

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^\d]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

function Ring({ progress, label }: { progress: number; label: string }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  const pct = Math.round(progress * 100);
  return (
    <div className='tool-ring' aria-label={`${label} ${pct}%`}>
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

export default function TedoriCalculator() {
  const [gross, setGross] = useState(4_000_000);
  const [over40, setOver40] = useState(false);
  const r = useMemo(() => calculateTedori(gross, over40), [gross, over40]);

  const deductions = [
    { name: '厚生年金保険料', amount: r.social.pension },
    { name: '健康保険料', amount: r.social.health },
    ...(over40 ? [{ name: '介護保険料', amount: r.social.care }] : []),
    { name: '子ども・子育て支援金', amount: r.social.child },
    { name: '雇用保険料', amount: r.social.employment },
    { name: '所得税（復興特別所得税を含む）', amount: r.incomeTax },
    { name: '住民税', amount: r.residentTax },
  ];
  const maxDeduction = Math.max(1, ...deductions.map((d) => d.amount));

  const monthly = Math.max(0, Math.floor(r.monthly / 1000) * 1000);
  const budget = BUDGET_LOCALE.ja.categories.map((c) => ({
    name: c.name,
    savings: c.savings,
    share: c.share,
    amount: Math.round((monthly * c.share) / 1000) * 1000,
  }));

  return (
    <div className='tool-calc'>
      <div className='tool-card'>
        <div className='tool-field'>
          <label htmlFor='td-gross'>年収（額面・税込み）</label>
          <div className='tool-money'>
            <span aria-hidden='true'>¥</span>
            <input
              id='td-gross'
              inputMode='numeric'
              autoComplete='off'
              value={gross ? plain.format(gross) : ''}
              placeholder='0'
              onChange={(e) => setGross(Math.min(50_000_000, parseAmount(e.target.value)))}
            />
          </div>
          <div className='bp-actions td-presets'>
            {PRESETS.map((p) => (
              <button
                key={p}
                type='button'
                className={gross === p ? 'bp-btn bp-btn-dark' : 'bp-btn'}
                onClick={() => setGross(p)}
              >
                {p / 10000}万円
              </button>
            ))}
          </div>
          <p className='tool-hint'>ボーナスを含む1年間の総支給額を入れてください。</p>
        </div>

        <div className='tool-field'>
          <span className='tool-label'>年齢</span>
          <div className='tool-chips' role='radiogroup' aria-label='年齢'>
            {[false, true].map((v) => (
              <button
                key={String(v)}
                type='button'
                role='radio'
                aria-checked={over40 === v}
                className={over40 === v ? 'is-active' : undefined}
                onClick={() => setOver40(v)}
              >
                <span>{v ? '40〜64歳' : '40歳未満・65歳以上'}</span>
                <small>{v ? '介護保険料がかかります' : '介護保険料なし'}</small>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className='tool-result' aria-live='polite'>
        <div className='tool-result-top'>
          <div>
            <p className='tool-result-label'>手取り年収（概算）</p>
            <p className='tool-result-amount'>{yen.format(r.takeHome)}</p>
            <p className='tool-result-sub'>月の手取り 約{yen.format(Math.round(r.monthly))}（12等分した場合）</p>
          </div>
          <Ring progress={r.rate} label='手取り率' />
        </div>
        <div className='tool-stats'>
          <div>
            <p>社会保険料</p>
            <strong>{yen.format(r.social.total)}</strong>
          </div>
          <div>
            <p>税金（所得税＋住民税）</p>
            <strong>{yen.format(r.incomeTax + r.residentTax)}</strong>
          </div>
        </div>
        <div className='bp-top'>
          <p className='bp-top-title'>引かれるお金の内訳（年額）</p>
          <ul>
            {deductions.map((d) => (
              <li key={d.name}>
                <div className='bp-top-row'>
                  <span>{d.name}</span>
                  <span>{yen.format(d.amount)}</span>
                </div>
                <div className='bp-bar'>
                  <i style={{ width: `${(d.amount / maxDeduction) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {monthly > 0 && (
        <div className='tool-card td-budget'>
          <div>
            <span className='tool-label'>月の手取り {yen.format(monthly)} の家計の目安</span>
            <p className='tool-hint'>一人暮らしの一般的な割合で分けた場合の目安です。家賃など決まっている金額に合わせて調整してください。</p>
          </div>
          <ul className='td-budget-list'>
            {budget.map((b) => (
              <li key={b.name} className={b.savings ? 'is-savings' : undefined}>
                <span>{b.name}</span>
                <small>{Math.round(b.share * 100)}%</small>
                <strong>{yen.format(b.amount)}</strong>
              </li>
            ))}
          </ul>
          <Link href='/ja/tools/kakeibo-template' className='bp-btn bp-btn-dark td-link'>
            この予算で家計簿をつける（無料テンプレート）→
          </Link>
        </div>
      )}

      <p className='tool-privacy'>計算はブラウザ内だけで行われます。入力した内容は保存・送信されません。</p>
    </div>
  );
}
