import React from 'react';

export type ClinicalAppId = 'sf36' | 'hbv' | 'prevent';

const SUITE_APPS: { id: ClinicalAppId; label: string; url: string }[] = [
  { id: 'sf36', label: 'HPH-SF-36', url: 'https://hph-sf-36.vercel.app/' },
  { id: 'hbv', label: 'HBV Fibrosis', url: 'https://hbv-fibrosis-calculator.vercel.app/' },
  { id: 'prevent', label: 'PREVENT & LDL-C', url: 'https://prevent-ldl-calculator.vercel.app/' },
];

export function ClinicalFooter({
  activeApp,
  version,
}: {
  activeApp: ClinicalAppId;
  version: string;
}) {
  return (
    <footer className="mt-10 pt-6 border-t border-slate-200/80 text-center space-y-3 pb-6 print:mt-4 print:pt-3 print:pb-0">
      <div className="flex flex-wrap items-center justify-center gap-1.5 print:hidden">
        {SUITE_APPS.map((app) => {
          const isCurrent = app.id === activeApp;
          if (isCurrent) {
            return (
              <span
                key={app.id}
                className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-900 text-white shadow-xs"
              >
                {app.label}
              </span>
            );
          }
          return (
            <a
              key={app.id}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors"
            >
              {app.label}
            </a>
          );
        })}
      </div>

      <div className="text-xs text-slate-500 space-y-0.5">
        <p className="font-semibold text-slate-700">พัฒนาโดย พญ.อมลวรรณ มณีไชยวุฒิ</p>
        <p className="text-[11px] text-slate-400">
          Dr. Amonwan Clinical Suite • ver. {version}
        </p>
      </div>
    </footer>
  );
}
