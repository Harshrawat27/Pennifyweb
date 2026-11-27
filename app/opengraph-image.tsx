import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const alt = 'Spendler: expense tracker and budget app for iPhone';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), 'public', 'logo.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 96px',
          background: '#ffffff',
          backgroundImage: 'radial-gradient(circle, #e2e2e2 1.5px, transparent 1.5px)',
          backgroundSize: '32px 32px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 48 }}>
          <img src={logoSrc} width={72} height={72} style={{ borderRadius: 18 }} alt='' />
          <div style={{ fontSize: 44, fontWeight: 800, color: '#111' }}>Spendler</div>
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, color: '#111', lineHeight: 1.05, letterSpacing: -2 }}>
          Track every penny.
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, color: '#999', lineHeight: 1.05, letterSpacing: -2 }}>
          AI handles the rest.
        </div>
        <div style={{ fontSize: 30, color: '#555', marginTop: 40 }}>
          Expense tracker &amp; budget app for iPhone
        </div>
      </div>
    ),
    size
  );
}
