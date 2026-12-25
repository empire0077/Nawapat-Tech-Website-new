import { Fragment } from 'react';
import type { Language } from '@/i18n/dictionaries';
import { privacy } from '@/lib/privacy';
import { SECTION_X, CONTAINER } from '@/lib/layout';
import { CookieSettingsButton } from '@/components/ConsentAnalytics';

export function PrivacyPage({ lang }: { lang: Language }) {
  const p = privacy[lang];
  const th = lang === 'th';
  const body = th ? 'leading-[1.75]' : 'leading-relaxed';

  return (
    <main id="main" tabIndex={-1} className="min-h-screen bg-white text-onyx pt-28 pb-24">
      <article className={`${CONTAINER} ${SECTION_X}`}>
        <div className="max-w-[68ch]">
          <h1 className={`text-4xl md:text-5xl font-medium leading-tight ${th ? '' : 'tracking-tight'}`}>
            {p.title.split('|').map((part, i) => (
              <Fragment key={part}>
                {i > 0 && <wbr />}
                <span className="whitespace-nowrap">{part}</span>
              </Fragment>
            ))}
          </h1>
          <p className="mt-4 text-sm text-slate">{p.lastUpdated}</p>
          <p className={`mt-8 text-lg text-onyx/90 ${body}`}>{p.intro}</p>

          {p.sections.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className={`text-2xl font-medium ${th ? '' : 'tracking-tight'}`}>{s.heading}</h2>
              {s.paragraphs?.map((para) => (
                <p key={para} className={`mt-4 text-base text-onyx/90 ${body}`}>{para}</p>
              ))}
              {s.items && (
                <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-slate">
                  {s.items.map((item) => (
                    <li key={item} className={`text-base text-onyx/90 ${body}`}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="mt-12 pt-8 border-t border-gray-200">
            <CookieSettingsButton
              label={p.cookieButton}
              className="px-5 py-2.5 text-sm font-medium border border-onyx/25 text-onyx hover:border-onyx transition-colors"
            />
          </div>
        </div>
      </article>
    </main>
  );
}
