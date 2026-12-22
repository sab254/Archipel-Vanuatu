import { useState } from 'react';
import { Check, Copy, Phone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface PhoneActionProps {
  phone: string;
  hotelName: string;
  receptionHours?: string;
}

export function PhoneAction({ phone, hotelName, receptionHours }: PhoneActionProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const telHref = `tel:${phone.replace(/[^\d+]/g, '')}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="pt-4 mt-4 border-t border-[#E5DFD5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <p className="text-[11px] uppercase tracking-wider text-[#57534E]">
          {t.phone.receptionLabel} {receptionHours ? `· ${receptionHours}` : ''}
        </p>
        <p className="font-mono text-base font-medium text-[#1C1917] tabular-nums mt-0.5">
          {phone}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <a
          href={telHref}
          aria-label={t.phone.callAria(hotelName, phone)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#0F5257] hover:bg-[#0B3D41] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F5257]"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          {t.phone.call}
        </a>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={t.phone.copyAria(hotelName)}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] bg-[#F2EFE9] hover:bg-[#E5DFD5] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5257]"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#0F5257]" aria-hidden="true" />
              {t.phone.copied}
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              {t.phone.copy}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
