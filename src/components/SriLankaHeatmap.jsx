import React, { useMemo, useState } from 'react';

/**
 * Geographic SVG layout of Sri Lanka's 25 districts.
 * Each district uses a simplified polygon roughly matching its real position
 * and neighbors within a 0..240 x 0..420 viewBox.
 */
const SRI_LANKA_DISTRICTS = [
  // Northern Province
  { id: 'jaffna', name: 'Jaffna', path: 'M62,14 L88,8 L112,24 L106,38 L80,38 L66,30 Z', cx: 88, cy: 25 },
  { id: 'kilinochchi', name: 'Kilinochchi', path: 'M68,36 L108,40 L122,58 L98,74 L68,66 L62,48 Z', cx: 92, cy: 56 },
  { id: 'mullaitivu', name: 'Mullaitivu', path: 'M108,40 L132,48 L146,82 L124,96 L104,76 Z', cx: 124, cy: 70 },
  { id: 'mannar', name: 'Mannar', path: 'M52,62 L76,68 L84,104 L60,114 L46,90 Z', cx: 64, cy: 88 },
  { id: 'vavuniya', name: 'Vavuniya', path: 'M78,70 L106,76 L124,96 L112,118 L84,112 Z', cx: 100, cy: 96 },

  // Eastern Province
  { id: 'trincomalee', name: 'Trincomalee', path: 'M124,96 L150,86 L170,126 L152,150 L130,136 L120,114 Z', cx: 144, cy: 120 },
  { id: 'batticaloa', name: 'Batticaloa', path: 'M152,150 L176,144 L196,204 L178,224 L158,200 L148,174 Z', cx: 172, cy: 186 },
  { id: 'ampara', name: 'Ampara', path: 'M162,216 L186,210 L216,258 L206,302 L176,300 L158,266 Z', cx: 186, cy: 258 },

  // North Central Province
  { id: 'anuradhapura', name: 'Anuradhapura', path: 'M76,112 L120,114 L132,148 L124,182 L84,182 L68,150 Z', cx: 100, cy: 148 },
  { id: 'polonnaruwa', name: 'Polonnaruwa', path: 'M124,148 L152,150 L160,188 L142,214 L120,196 Z', cx: 138, cy: 182 },

  // North Western Province
  { id: 'puttalam', name: 'Puttalam', path: 'M46,116 L70,122 L72,174 L58,218 L38,212 L34,162 Z', cx: 53, cy: 168 },
  { id: 'kurunegala', name: 'Kurunegala', path: 'M68,176 L104,182 L112,226 L90,248 L60,236 L58,204 Z', cx: 83, cy: 214 },

  // Central Province
  { id: 'matale', name: 'Matale', path: 'M104,196 L128,202 L132,240 L106,246 L98,222 Z', cx: 114, cy: 224 },
  { id: 'kandy', name: 'Kandy', path: 'M98,244 L132,240 L138,268 L112,282 L94,268 Z', cx: 115, cy: 262 },
  { id: 'nuwara_eliya', name: 'Nuwara Eliya', path: 'M98,278 L128,274 L136,306 L112,318 L92,302 Z', cx: 114, cy: 296 },

  // Uva Province
  { id: 'badulla', name: 'Badulla', path: 'M132,248 L158,244 L164,296 L136,310 L128,276 Z', cx: 146, cy: 278 },
  { id: 'monaragala', name: 'Monaragala', path: 'M158,266 L186,268 L194,328 L162,346 L142,324 L156,296 Z', cx: 168, cy: 312 },

  // Sabaragamuwa Province
  { id: 'kegalle', name: 'Kegalle', path: 'M68,248 L96,248 L98,284 L74,294 L62,272 Z', cx: 80, cy: 270 },
  { id: 'ratnapura', name: 'Ratnapura', path: 'M74,294 L108,296 L128,322 L114,354 L80,350 L68,322 Z', cx: 96, cy: 326 },

  // Western Province
  { id: 'gampaha', name: 'Gampaha', path: 'M38,224 L62,228 L66,264 L40,268 L32,246 Z', cx: 49, cy: 247 },
  { id: 'colombo', name: 'Colombo', path: 'M38,268 L64,268 L68,292 L42,294 Z', cx: 53, cy: 281 },
  { id: 'kalutara', name: 'Kalutara', path: 'M42,294 L70,294 L74,332 L48,334 L38,312 Z', cx: 56, cy: 314 },

  // Southern Province
  { id: 'galle', name: 'Galle', path: 'M46,334 L76,334 L84,368 L62,386 L42,366 Z', cx: 62, cy: 360 },
  { id: 'matara', name: 'Matara', path: 'M78,350 L114,354 L120,390 L86,396 L76,372 Z', cx: 96, cy: 374 },
  { id: 'hambantota', name: 'Hambantota', path: 'M116,342 L162,340 L182,364 L152,390 L120,388 Z', cx: 146, cy: 366 },
];

const DISTRICT_ALIASES = {
  moneragala: 'monaragala',
  nuwaraeliya: 'nuwara_eliya',
  'nuwara eliya': 'nuwara_eliya',
  nuwara: 'nuwara_eliya',
  batticalo: 'batticaloa',
  batti: 'batticaloa',
  trinco: 'trincomalee',
  hambanthota: 'hambantota',
  kegalla: 'kegalle',
  rathnapura: 'ratnapura',
  kilinochi: 'kilinochchi',
  mullathivu: 'mullaitivu',
  mulaitivu: 'mullaitivu',
  vavniya: 'vavuniya',
};

function normalizeDistrictKey(raw) {
  if (!raw) return '';
  const cleaned = String(raw)
    .toLowerCase()
    .replace(/\bdistrict\b/g, '')
    .replace(/[^a-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (DISTRICT_ALIASES[cleaned]) return DISTRICT_ALIASES[cleaned];
  const underscored = cleaned.replace(/\s+/g, '_');
  if (SRI_LANKA_DISTRICTS.some((d) => d.id === underscored)) return underscored;
  const compact = cleaned.replace(/\s+/g, '');
  if (DISTRICT_ALIASES[compact]) return DISTRICT_ALIASES[compact];
  const match = SRI_LANKA_DISTRICTS.find(
    (d) => d.name.toLowerCase() === cleaned || d.name.toLowerCase().replace(/\s+/g, '') === compact
  );
  return match ? match.id : cleaned;
}

function getHeatColor(count, maxCount) {
  if (!count || maxCount <= 0) return '#F1F5F9';
  const ratio = count / maxCount;
  if (ratio >= 0.8) return '#047857'; // emerald-700
  if (ratio >= 0.6) return '#059669'; // emerald-600
  if (ratio >= 0.4) return '#10B981'; // emerald-500
  if (ratio >= 0.2) return '#34D399'; // emerald-400
  if (ratio >= 0.08) return '#6EE7B7'; // emerald-300
  return '#A7F3D0'; // emerald-200
}

export default function SriLankaHeatmap({ title = 'Top Districts', items = [] }) {
  const [hovered, setHovered] = useState(null);

  const { countsById, maxCount, totalCount, rankedItems } = useMemo(() => {
    const map = {};
    let total = 0;
    let max = 0;

    (items || []).forEach((item) => {
      const count = Number(item?.count ?? 0);
      const label = item?.label || 'Unknown';
      const key = normalizeDistrictKey(label);
      if (key) {
        map[key] = (map[key] || 0) + count;
        if (map[key] > max) max = map[key];
      }
      total += count;
    });

    const ranked = [...(items || [])]
      .sort((a, b) => (b?.count ?? 0) - (a?.count ?? 0))
      .slice(0, 6);

    return { countsById: map, maxCount: max, totalCount: total, rankedItems: ranked };
  }, [items]);

  const activeDistrict = hovered
    ? SRI_LANKA_DISTRICTS.find((d) => d.id === hovered)
    : null;
  const activeCount = activeDistrict ? countsById[activeDistrict.id] || 0 : 0;
  const activePct = totalCount > 0 ? ((activeCount / totalCount) * 100).toFixed(1) : '0.0';

  return (
    <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 shadow-pill-sm flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <h3 className="text-sm font-extrabold text-brand-ink">{title}</h3>
          <p className="text-[11px] font-medium text-brand-slate">
            Sri Lanka student distribution heatmap
          </p>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold tabular-nums">
          {totalCount.toLocaleString()} total
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-4 items-center flex-1">
        {/* Interactive SVG Map */}
        <div className="relative flex items-center justify-center bg-slate-50/70 border border-slate-100 rounded-xl p-2 min-h-[250px]">
          <svg
            viewBox="15 0 215 408"
            className="w-full max-w-[200px] h-auto select-none"
            role="img"
            aria-label="Sri Lanka district heatmap"
          >
            {SRI_LANKA_DISTRICTS.map((d) => {
              const count = countsById[d.id] || 0;
              const isHovered = hovered === d.id;
              return (
                <path
                  key={d.id}
                  d={d.path}
                  fill={getHeatColor(count, maxCount)}
                  stroke={isHovered ? '#0F2A44' : '#FFFFFF'}
                  strokeWidth={isHovered ? 2.2 : 1.1}
                  strokeLinejoin="round"
                  className="transition-colors duration-150 cursor-pointer"
                  onMouseEnter={() => setHovered(d.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <title>{`${d.name}: ${count.toLocaleString()} students`}</title>
                </path>
              );
            })}
          </svg>

          {/* Hover Tooltip */}
          {activeDistrict && (
            <div className="pointer-events-none absolute top-2.5 left-2.5 bg-brand-ink text-white px-2.5 py-1.5 rounded-lg shadow-md text-[11px] leading-tight">
              <div className="font-bold">{activeDistrict.name}</div>
              <div className="text-emerald-300 font-semibold tabular-nums">
                {activeCount.toLocaleString()} students ({activePct}%)
              </div>
            </div>
          )}
        </div>

        {/* Top Ranked Summary */}
        <div className="flex flex-col justify-between gap-3 h-full">
          {rankedItems.length === 0 ? (
            <p className="text-xs text-brand-slate py-6 text-center">No district data yet.</p>
          ) : (
            <div className="space-y-2.5">
              {rankedItems.map((item, idx) => {
                const count = Number(item?.count ?? 0);
                const pct = maxCount > 0 ? Math.max(4, Math.round((count / maxCount) * 100)) : 0;
                const id = normalizeDistrictKey(item?.label);
                const isHovered = hovered === id;
                return (
                  <div
                    key={`${item.label}-${idx}`}
                    onMouseEnter={() => setHovered(id)}
                    onMouseLeave={() => setHovered(null)}
                    className={`rounded-lg px-2 py-1 -mx-2 transition-colors cursor-default ${
                      isHovered ? 'bg-emerald-50/80' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-brand-ink truncate pr-2">
                        {item.label || 'Unknown'}
                      </span>
                      <span className="font-semibold text-brand-slate tabular-nums">
                        {count.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Intensity Legend */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-semibold text-brand-slate">
            <span>Low</span>
            <div className="flex items-center gap-1">
              {['#F1F5F9', '#A7F3D0', '#6EE7B7', '#34D399', '#10B981', '#059669', '#047857'].map((color) => (
                <span
                  key={color}
                  className="w-3.5 h-2 rounded-xs border border-black/5"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <span>High</span>
          </div>
        </div>
      </div>
    </div>
  );
}
