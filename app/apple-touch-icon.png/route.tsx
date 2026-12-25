import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

/** 180×180 home-screen icon: the N mark from app/icon.svg on white. */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ffffff' }}>
        <svg width="120" height="120" viewBox="0 0 32 32">
          <path d="M6 26V6L26 26V6" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinejoin="miter" />
          <circle cx="6" cy="6" r="2.5" fill="#1A1A1A" />
          <circle cx="6" cy="26" r="2.5" fill="#1A1A1A" />
          <circle cx="26" cy="6" r="2.5" fill="#1A1A1A" />
          <circle cx="26" cy="26" r="2.5" fill="#1A1A1A" />
        </svg>
      </div>
    ),
    { width: 180, height: 180 }
  );
}
