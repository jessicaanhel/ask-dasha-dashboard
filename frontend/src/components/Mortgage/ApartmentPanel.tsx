import React, { useEffect, useState } from 'react';
import { apiFetch } from '../../utils/api';
import { COLORS, RADIUS } from '../../theme/tokens';
import { WozHistoryChart } from './AreaPanel';
import { formatEur } from './YearlyPaymentsChart';
import { useTexts } from '../../i18n/LanguageContext';

interface ApartmentResponse {
  address: string;
  area_m2: number | null;
  usage: string | null;
  build_year: number | null;
  woz_history: { year: number; woz: number }[];
  latest_woz: { year: number; woz: number } | null;
  woz_per_m2: number | null;
  growth: {
    from_year: number;
    to_year: number;
    avg_yearly_pct: number | null;
    last_year_pct: number | null;
  } | null;
}

interface Lookup {
  postcode: string;
  number: string;
  addition: string;
}

// Which message to show; the text itself comes from the chosen language, not from the server
type LookupError = 'notFound' | 'badInput' | 'loadFailed' | 'tooMany';

// Without these (the standalone WOZ page) the "Use" buttons are hidden
interface ApartmentPanelProps {
  onUseGrowth?: (percent: number) => void;
  onUseWoz?: (value: number) => void;
}

const formatPct = (value: number | null) =>
  value === null ? '—' : `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;

const smallButtonStyle: React.CSSProperties = {
  background: COLORS.accentSoft,
  color: COLORS.accentText,
  border: 'none',
  borderRadius: 8,
  padding: '5px 10px',
  fontSize: 12,
  fontWeight: 700,
  cursor: 'pointer',
  fontFamily: 'inherit',
};

const inputStyle: React.CSSProperties = {
  background: COLORS.background,
  border: `1px solid ${COLORS.inputBorder}`,
  borderRadius: RADIUS.input,
  padding: '8px 10px',
  color: COLORS.textPrimary,
  fontSize: 14,
  fontWeight: 600,
};

// One labelled number in the facts row
const Fact: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={{ background: COLORS.background, borderRadius: RADIUS.input, padding: '10px 14px' }}>
    <div style={{ fontSize: 11, color: COLORS.textMuted }}>{label}</div>
    <div style={{ fontSize: 16, fontWeight: 700 }}>{value}</div>
  </div>
);

export const ApartmentPanel: React.FC<ApartmentPanelProps> = ({ onUseGrowth, onUseWoz }) => {
  const t = useTexts();
  const [draft, setDraft] = useState<Lookup>({ postcode: '', number: '', addition: '' });
  const [lookup, setLookup] = useState<Lookup | null>(null);

  const [data, setData] = useState<ApartmentResponse | null>(null);
  const [error, setError] = useState<LookupError | null>(null);
  // House numbers that do exist, when the one asked for doesn't (e.g. 611-2 instead of 611)
  const [options, setOptions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Not using useApi: it drops the error body, and the 404 body holds the address options
  useEffect(() => {
    if (!lookup) return;
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setData(null);
      setError(null);
      setOptions([]);
      try {
        const query = new URLSearchParams({
          postcode: lookup.postcode,
          number: lookup.number,
          addition: lookup.addition,
        });
        const res = await apiFetch(`/api/mortgage/apartment?${query}`);
        const json = await res.json();
        if (cancelled) return;
        if (res.ok) {
          setData(json);
        } else {
          // 404: no such address (options may follow), 400: postcode or number not valid
          // 429: this visitor did too many lookups in a short time
          const errors: Record<number, LookupError> = {
            404: 'notFound',
            400: 'badInput',
            429: 'tooMany',
          };
          setError(errors[res.status] ?? 'loadFailed');
          setOptions(json.options ?? []);
        }
      } catch {
        if (!cancelled) setError('loadFailed');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [lookup]);

  const lookUp = (e: React.FormEvent) => {
    e.preventDefault();
    setLookup({
      postcode: draft.postcode.replace(/\s/g, '').toUpperCase(),
      number: draft.number.trim(),
      addition: draft.addition.trim(),
    });
  };

  // Options come as "611-2" or "611A"; the part after the house number is the addition
  const pickOption = (option: string) => {
    if (!lookup) return;
    const addition = option.slice(lookup.number.length).replace(/^-/, '');
    setDraft({ ...draft, addition });
    setLookup({ ...lookup, addition });
  };

  const growth = data?.growth;

  return (
    <div
      style={{
        border: `1px solid ${COLORS.border}`,
        borderRadius: RADIUS.card,
        padding: 16,
        marginBottom: 18,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{t.woz.title}</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted }}>{t.woz.intro}</div>
        </div>
        <form onSubmit={lookUp} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            value={draft.postcode}
            onChange={(e) => setDraft({ ...draft, postcode: e.target.value })}
            placeholder="1062 KT"
            aria-label={t.woz.postcode}
            style={{ ...inputStyle, width: 90 }}
          />
          <input
            value={draft.number}
            onChange={(e) => setDraft({ ...draft, number: e.target.value })}
            placeholder={t.woz.numberPlaceholder}
            aria-label={t.woz.houseNumber}
            inputMode="numeric"
            style={{ ...inputStyle, width: 60 }}
          />
          <input
            value={draft.addition}
            onChange={(e) => setDraft({ ...draft, addition: e.target.value })}
            placeholder={t.woz.additionPlaceholder}
            aria-label={t.woz.addition}
            style={{ ...inputStyle, width: 60 }}
          />
          <button type="submit" style={{ ...smallButtonStyle, padding: '8px 14px', fontSize: 13 }}>
            {t.woz.lookUp}
          </button>
        </form>
      </div>

      {loading && (
        <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 12 }}>{t.woz.loading}</div>
      )}
      {error && !loading && (
        <div style={{ fontSize: 12, marginTop: 12 }}>
          <span style={{ color: COLORS.negative }}>{t.woz[error]}.</span>
          {options.length > 0 && (
            <div
              style={{
                marginTop: 8,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6,
                alignItems: 'center',
              }}
            >
              <span style={{ color: COLORS.textSecondary }}>{t.woz.didYouMean}</span>
              {options.map((option) => (
                <button key={option} onClick={() => pickOption(option)} style={smallButtonStyle}>
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {data && !loading && (
        <>
          <div style={{ fontSize: 13, marginTop: 14, marginBottom: 10 }}>
            <b>{data.address}</b>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: 10,
            }}
          >
            <Fact label={t.woz.livingArea} value={data.area_m2 ? `${data.area_m2} m²` : '—'} />
            <Fact label={t.woz.built} value={data.build_year ? String(data.build_year) : '—'} />
            <Fact
              label={data.latest_woz ? t.woz.wozValueYear(data.latest_woz.year) : t.woz.wozValue}
              value={data.latest_woz ? formatEur(data.latest_woz.woz) : '—'}
            />
            <Fact
              label={t.woz.wozPerM2}
              value={data.woz_per_m2 ? formatEur(data.woz_per_m2) : '—'}
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
              gap: 18,
              marginTop: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                {t.woz.perYearTitle}
              </div>
              {data.woz_history.length > 0 ? (
                <WozHistoryChart
                  history={data.woz_history.map((item) => ({ year: item.year, avg_woz: item.woz }))}
                />
              ) : (
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>{t.woz.noValues}</div>
              )}
              {data.latest_woz && onUseWoz && (
                <button
                  onClick={() => onUseWoz(data.latest_woz!.woz)}
                  style={{ ...smallButtonStyle, marginTop: 8 }}
                >
                  {t.woz.useAsWoz(formatEur(data.latest_woz.woz))}
                </button>
              )}
            </div>

            {growth && (
              <div style={{ fontSize: 12, lineHeight: 1.9 }}>
                <div style={{ fontWeight: 700, marginBottom: 2 }}>
                  {t.woz.growthTitle(growth.from_year, growth.to_year)}
                </div>
                {[
                  { label: t.woz.perYear, pct: growth.avg_yearly_pct },
                  { label: t.woz.lastYear(growth.to_year), pct: growth.last_year_pct },
                ].map((option) => (
                  <div
                    key={option.label}
                    style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                  >
                    <span style={{ color: COLORS.textSecondary }}>
                      {option.label}{' '}
                      <b style={{ color: COLORS.textPrimary, fontSize: 14 }}>
                        {formatPct(option.pct)}
                      </b>
                    </span>
                    {option.pct !== null && onUseGrowth && (
                      <button
                        onClick={() => onUseGrowth(option.pct as number)}
                        style={smallButtonStyle}
                      >
                        {t.woz.use}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 12 }}>{t.woz.note}</div>
        </>
      )}
    </div>
  );
};
