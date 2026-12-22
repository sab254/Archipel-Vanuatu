import { useState } from 'react';
import type { IslandId } from '../data/vanuatuData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedIslandsMap } from '../i18n/localizedData';

interface VanuatuMapProps {
  activeIsland?: IslandId;
  onSelectIsland: (id: IslandId) => void;
}

const PIN_META: {
  id: IslandId;
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'end';
}[] = [
  { id: 'banks', cx: 148, cy: 62, labelX: 164, labelY: 65, anchor: 'start' },
  { id: 'santo', cx: 122, cy: 146, labelX: 106, labelY: 148, anchor: 'end' },
  { id: 'ambae', cx: 184, cy: 132, labelX: 184, labelY: 118, anchor: 'start' },
  { id: 'maewo', cx: 222, cy: 126, labelX: 236, labelY: 128, anchor: 'start' },
  { id: 'pentecote', cx: 226, cy: 184, labelX: 242, labelY: 186, anchor: 'start' },
  { id: 'mallicolo', cx: 152, cy: 226, labelX: 134, labelY: 228, anchor: 'end' },
  { id: 'ambrym', cx: 210, cy: 240, labelX: 228, labelY: 242, anchor: 'start' },
  { id: 'epi', cx: 218, cy: 280, labelX: 236, labelY: 282, anchor: 'start' },
  { id: 'port-vila', cx: 242, cy: 332, labelX: 258, labelY: 334, anchor: 'start' },
  { id: 'erromango', cx: 282, cy: 382, labelX: 266, labelY: 385, anchor: 'end' },
  { id: 'tanna', cx: 300, cy: 422, labelX: 284, labelY: 425, anchor: 'end' },
  { id: 'anatom', cx: 326, cy: 462, labelX: 310, labelY: 465, anchor: 'end' },
];

export function VanuatuMap({ activeIsland, onSelectIsland }: VanuatuMapProps) {
  const { lang, t } = useLanguage();
  const islandsMap = getLocalizedIslandsMap(lang);
  const [hovered, setHovered] = useState<IslandId | null>(null);
  const current = hovered ? islandsMap[hovered] : activeIsland ? islandsMap[activeIsland] : null;

  return (
    <div className="bg-[#F2EFE9] border border-[#E5DFD5] p-6 sm:p-8 flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
            {t.map.kicker}
          </p>
          <h3 className="font-serif text-xl text-[#1C1917] mt-1">
            {t.map.title}
          </h3>
        </div>
        <span className="font-mono text-[11px] text-[#57534E] tabular-nums shrink-0">
          13°S – 20°S
        </span>
      </div>

      <div className="my-2 relative">
        <svg
          viewBox="0 0 400 492"
          className="w-full max-w-[380px] mx-auto h-auto select-none"
          role="img"
          aria-label={t.map.ariaLabel}
        >
          <line x1="20" y1="100" x2="380" y2="100" stroke="#DDD6C9" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="20" y1="220" x2="380" y2="220" stroke="#DDD6C9" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="20" y1="340" x2="380" y2="340" stroke="#DDD6C9" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="20" y1="445" x2="380" y2="445" stroke="#DDD6C9" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="140" y1="20" x2="140" y2="480" stroke="#DDD6C9" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="260" y1="20" x2="260" y2="480" stroke="#DDD6C9" strokeWidth="1" strokeDasharray="3 5" />

          <text x="352" y="38" textAnchor="middle" className="fill-[#78716C] text-[10px] font-mono">
            N
          </text>
          <line x1="352" y1="44" x2="352" y2="64" stroke="#78716C" strokeWidth="1" />
          <polygon points="352,42 348,50 356,50" fill="#78716C" />

          {/* Banks & Torres */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('banks')} onMouseEnter={() => setHovered('banks')} onMouseLeave={() => setHovered(null)}>
            <circle cx="116" cy="36" r="3" fill={hovered === 'banks' || activeIsland === 'banks' ? '#0F5257' : '#508285'} />
            <circle cx="126" cy="48" r="2.5" fill={hovered === 'banks' || activeIsland === 'banks' ? '#0F5257' : '#508285'} />
            <ellipse cx="148" cy="62" rx="7" ry="9" fill={hovered === 'banks' || activeIsland === 'banks' ? '#0F5257' : '#3C777B'} stroke="#FBF9F5" strokeWidth="1.2" />
            <ellipse cx="152" cy="80" rx="5.5" ry="6" fill={hovered === 'banks' || activeIsland === 'banks' ? '#0F5257' : '#3C777B'} />
          </g>

          {/* Espiritu Santo */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('santo')} onMouseEnter={() => setHovered('santo')} onMouseLeave={() => setHovered(null)}>
            <path d="M104 108 C116 104, 128 114, 132 128 C136 144, 144 156, 138 172 C133 184, 118 186, 110 174 C103 162, 100 148, 98 134 C96 122, 95 112, 104 108 Z" fill={hovered === 'santo' || activeIsland === 'santo' ? '#0F5257' : '#2E6F73'} stroke="#FBF9F5" strokeWidth="1.5" />
          </g>

          {/* Ambae */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('ambae')} onMouseEnter={() => setHovered('ambae')} onMouseLeave={() => setHovered(null)}>
            <ellipse cx="184" cy="132" rx="12" ry="7" transform="rotate(-16 184 132)" fill={hovered === 'ambae' || activeIsland === 'ambae' ? '#0F5257' : '#3C777B'} stroke="#FBF9F5" strokeWidth="1.2" />
          </g>

          {/* Maewo */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('maewo')} onMouseEnter={() => setHovered('maewo')} onMouseLeave={() => setHovered(null)}>
            <ellipse cx="222" cy="126" rx="4.5" ry="19" transform="rotate(6 222 126)" fill={hovered === 'maewo' || activeIsland === 'maewo' ? '#0F5257' : '#3C777B'} stroke="#FBF9F5" strokeWidth="1.2" />
          </g>

          {/* Pentecost */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('pentecote')} onMouseEnter={() => setHovered('pentecote')} onMouseLeave={() => setHovered(null)}>
            <path d="M222 158 C229 156, 234 166, 232 184 C230 200, 228 212, 222 214 C216 214, 215 198, 217 182 C218 168, 217 160, 222 158 Z" fill={hovered === 'pentecote' || activeIsland === 'pentecote' ? '#0F5257' : '#2E6F73'} stroke="#FBF9F5" strokeWidth="1.4" />
          </g>

          {/* Malekula */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('mallicolo')} onMouseEnter={() => setHovered('mallicolo')} onMouseLeave={() => setHovered(null)}>
            <path d="M140 198 C154 196, 165 212, 169 232 C172 246, 160 256, 150 246 C142 238, 138 224, 133 212 C130 204, 134 199, 140 198 Z" fill={hovered === 'mallicolo' || activeIsland === 'mallicolo' ? '#0F5257' : '#2E6F73'} stroke="#FBF9F5" strokeWidth="1.4" />
          </g>

          {/* Ambrym */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('ambrym')} onMouseEnter={() => setHovered('ambrym')} onMouseLeave={() => setHovered(null)}>
            <ellipse cx="210" cy="240" rx="14" ry="9" fill={hovered === 'ambrym' || activeIsland === 'ambrym' ? '#0F5257' : '#3C777B'} stroke="#FBF9F5" strokeWidth="1.2" />
          </g>

          {/* Epi */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('epi')} onMouseEnter={() => setHovered('epi')} onMouseLeave={() => setHovered(null)}>
            <ellipse cx="218" cy="280" rx="13" ry="8" transform="rotate(20 218 280)" fill={hovered === 'epi' || activeIsland === 'epi' ? '#0F5257' : '#3C777B'} stroke="#FBF9F5" strokeWidth="1.2" />
          </g>

          {/* Efate / Port Vila */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('port-vila')} onMouseEnter={() => setHovered('port-vila')} onMouseLeave={() => setHovered(null)}>
            <path d="M222 322 C236 314, 256 318, 259 332 C261 346, 246 356, 232 350 C220 344, 214 329, 222 322 Z" fill={hovered === 'port-vila' || activeIsland === 'port-vila' ? '#0F5257' : '#2E6F73'} stroke="#FBF9F5" strokeWidth="1.5" />
          </g>

          {/* Erromango */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('erromango')} onMouseEnter={() => setHovered('erromango')} onMouseLeave={() => setHovered(null)}>
            <ellipse cx="282" cy="382" rx="11" ry="13" transform="rotate(-15 282 382)" fill={hovered === 'erromango' || activeIsland === 'erromango' ? '#0F5257' : '#3C777B'} stroke="#FBF9F5" strokeWidth="1.3" />
          </g>

          {/* Tanna */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('tanna')} onMouseEnter={() => setHovered('tanna')} onMouseLeave={() => setHovered(null)}>
            <ellipse cx="300" cy="422" rx="9" ry="12" transform="rotate(15 300 422)" fill={hovered === 'tanna' || activeIsland === 'tanna' ? '#0F5257' : '#2E6F73'} stroke="#FBF9F5" strokeWidth="1.3" />
          </g>

          {/* Aneityum */}
          <g className="cursor-pointer" onClick={() => onSelectIsland('anatom')} onMouseEnter={() => setHovered('anatom')} onMouseLeave={() => setHovered(null)}>
            <ellipse cx="326" cy="462" rx="8" ry="6" fill={hovered === 'anatom' || activeIsland === 'anatom' ? '#0F5257' : '#3C777B'} stroke="#FBF9F5" strokeWidth="1.2" />
          </g>

          {PIN_META.map((pin) => {
            const island = islandsMap[pin.id];
            const isHighlighted = activeIsland === pin.id || hovered === pin.id;
            return (
              <g
                key={pin.id}
                className="cursor-pointer"
                onClick={() => onSelectIsland(pin.id)}
                onMouseEnter={() => setHovered(pin.id)}
                onMouseLeave={() => setHovered(null)}
                role="button"
                tabIndex={0}
                aria-label={t.map.exploreAria(island.name)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectIsland(pin.id);
                  }
                }}
              >
                <circle
                  cx={pin.cx}
                  cy={pin.cy}
                  r={isHighlighted ? 5.2 : 3.4}
                  fill="#FBF9F5"
                  stroke="#0F5257"
                  strokeWidth="2"
                />
                <text
                  x={pin.labelX}
                  y={pin.labelY}
                  textAnchor={pin.anchor}
                  className={`text-[11px] transition-colors ${
                    isHighlighted
                      ? 'fill-[#0F5257] font-serif font-semibold'
                      : 'fill-[#1C1917] font-sans font-medium'
                  }`}
                >
                  {island.shortName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="border-t border-[#E5DFD5] pt-4 min-h-[56px] flex items-center">
        {current ? (
          <p className="text-xs leading-relaxed text-[#44403C]">
            <span className="font-serif font-semibold text-sm text-[#1C1917]">
              {current.name}
            </span>
            <span aria-hidden="true"> · </span>
            <span className="text-[#57534E]">{current.province}</span>
            <span className="block text-[#57534E] mt-0.5">{current.tagline}</span>
          </p>
        ) : (
          <p className="text-xs text-[#57534E] leading-relaxed">{t.map.defaultHint}</p>
        )}
      </div>
    </div>
  );
}
