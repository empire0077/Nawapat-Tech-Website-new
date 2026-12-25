import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import type { Language } from '@/i18n/dictionaries';
import { articles } from './articles';
import { architect } from './architect';

/*
 * Share images (1200×630) for every page, written at build time to /og/<lang>/<page>.png.
 * lib/seo.ts points og:image and twitter:image at them through ogImagePath().
 */

export const OG_SIZE = { width: 1200, height: 630 };

type OgPage = { lang: Language; key: string[]; eyebrow: string; title: string; portrait: boolean };

/** Every share image the site needs, keyed by its URL segments under /og. */
export function ogPages(): OgPage[] {
  const pages: OgPage[] = [];
  for (const lang of ['en', 'th'] as const) {
    pages.push({ lang, key: [lang, 'home.png'], eyebrow: architect.role[lang], title: architect.name[lang], portrait: true });
    pages.push({
      lang,
      key: [lang, 'architect.png'],
      eyebrow: lang === 'th' ? 'สถาปนิก' : 'The Architect',
      title: architect.name[lang],
      portrait: true,
    });
    pages.push({
      lang,
      key: [lang, 'privacy.png'],
      eyebrow: 'nawapat.tech',
      title: lang === 'th' ? 'นโยบายความเป็นส่วนตัว' : 'Privacy Policy',
      portrait: false,
    });
    for (const a of articles) {
      pages.push({
        lang,
        key: [lang, a.category, `${a.slug}.png`],
        eyebrow: a.subCategory[lang],
        title: lang === 'th' ? a.titleTh : a.titleEn,
        portrait: false,
      });
    }
  }
  return pages;
}

const root = process.cwd();
const font = (pkg: string, file: string) => readFile(path.join(root, 'node_modules/@fontsource', pkg, 'files', file));

export async function renderOg(page: OgPage): Promise<ImageResponse> {
  const [latin500, latin600, thai500, thai600, portrait] = await Promise.all([
    font('ibm-plex-sans', 'ibm-plex-sans-latin-500-normal.woff'),
    font('ibm-plex-sans', 'ibm-plex-sans-latin-600-normal.woff'),
    font('ibm-plex-sans-thai', 'ibm-plex-sans-thai-thai-500-normal.woff'),
    font('ibm-plex-sans-thai', 'ibm-plex-sans-thai-thai-600-normal.woff'),
    page.portrait ? readFile(path.join(root, 'public/Em11.jpg')) : Promise.resolve(null),
  ]);

  const long = page.title.length > 48;
  const grid = 'linear-gradient(rgba(0,33,71,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,33,71,0.06) 1px, transparent 1px)';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#ffffff',
          backgroundImage: grid,
          backgroundSize: '60px 60px',
          fontFamily: 'Plex',
          color: '#1A1A1A',
        }}
      >
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 26, fontWeight: 600 }}>
            <div style={{ display: 'flex', width: 44, height: 44, alignItems: 'center', justifyContent: 'center', border: '2px solid #1A1A1A', fontSize: 26 }}>N</div>
            Nawapat Tech
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: page.portrait ? 640 : 1000 }}>
            <div style={{ fontSize: 28, fontWeight: 500, color: '#002147' }}>{page.eyebrow}</div>
            <div style={{ fontSize: long ? 56 : 68, fontWeight: 600, lineHeight: 1.2 }}>{page.title}</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, fontWeight: 500, color: '#55606E' }}>
            <span>{page.portrait ? 'nawapat.tech' : architect.name[page.lang]}</span>
            {!page.portrait && <span>nawapat.tech</span>}
          </div>
        </div>
        {portrait && (
          // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
          <img
            src={`data:image/jpeg;base64,${portrait.toString('base64')}`}
            width={420}
            height={630}
            style={{ objectFit: 'cover', objectPosition: 'top' }}
          />
        )}
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Plex', data: latin500, weight: 500, style: 'normal' },
        { name: 'Plex', data: latin600, weight: 600, style: 'normal' },
        { name: 'Plex', data: thai500, weight: 500, style: 'normal' },
        { name: 'Plex', data: thai600, weight: 600, style: 'normal' },
      ],
    }
  );
}
