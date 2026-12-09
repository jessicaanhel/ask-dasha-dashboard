import React, { useMemo, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { Card } from '../components/UI/Card';
import { Pill } from '../components/UI/Pill';
import { OfflineNotice } from '../components/UI/OfflineNotice';
import { thStyle, tdStyle } from '../components/UI/table';
import { SliderField } from '../components/Mortgage/SliderField';
import { MilestonesTable, MortgageMilestone } from '../components/Mortgage/MilestonesTable';
import { BankRatesPanel } from '../components/Mortgage/BankRatesPanel';
import { ApartmentPanel } from '../components/Mortgage/ApartmentPanel';
import { AnnuityVsLinear, AnnuityVsLinearComparison } from '../components/Mortgage/AnnuityVsLinear';
import {
  MortgageYear,
  YearlyPaymentsChart,
  formatEur,
  PRINCIPAL_COLOR,
  INTEREST_COLOR,
  TAX_REFUND_COLOR,
} from '../components/Mortgage/YearlyPaymentsChart';
import { COLORS } from '../theme/tokens';
import { useDashaPageData } from '../context/DashaContext';
import { useLanguage } from '../i18n/LanguageContext';
import { Texts } from '../i18n/en';

type LoanType = 'annuity' | 'linear';

interface MortgageResponse {
  summary: {
    first_payment: number;
    last_payment: number;
    first_net_payment: number;
    last_net_payment: number;
    payoff_months: number;
    total_interest: number;
    total_paid: number;
    total_tax_refund: number;
    total_net_paid: number;
    interest_saved: number;
    months_saved: number;
  };
  yearly: MortgageYear[];
  milestones: MortgageMilestone[];
  annuity_vs_linear: AnnuityVsLinearComparison;
}

// Values are strings so inputs can be cleared while typing; percentages are entered as e.g. 4.1
interface Inputs {
  loanAmount: string;
  interestPercent: string;
  years: string;
  extraPayment: string;
  wozValue: string;
  taxPercent: string;
  // Only for the "if I sell after N years" projection
  purchasePrice: string;
  priceGrowthPercent: string;
  buyingCostsPercent: string;
  sellingCostsPercent: string;
  // Interest on the money put aside in the annuity vs linear comparison
  savingsPercent: string;
}

const DEFAULT_INPUTS: Inputs = {
  loanAmount: '420000',
  interestPercent: '4.1',
  years: '30',
  extraPayment: '0',
  wozValue: '450000',
  taxPercent: '37.56',
  purchasePrice: '450000',
  priceGrowthPercent: '3',
  buyingCostsPercent: '4',
  sellingCostsPercent: '1.5',
  savingsPercent: '0',
};

const LOAN_TYPES: LoanType[] = ['annuity', 'linear'];

// Every slider's label is in the texts under mortgage.fields, by the same key
type FieldKey = keyof Texts['mortgage']['fields'];

interface FieldConfig {
  key: FieldKey;
  min: number;
  max: number;
  step: number;
  // 'years' and 'perMonth' are words, so they're translated; € and % are not
  suffix?: '€' | '%' | 'years' | 'perMonth';
}

const suffixText = (suffix: FieldConfig['suffix'], t: Texts) => {
  if (suffix === 'years') return t.mortgage.suffixYears;
  if (suffix === 'perMonth') return t.mortgage.suffixPerMonth;
  return suffix;
};

const FIELDS: FieldConfig[] = [
  { key: 'loanAmount', min: 50000, max: 1500000, step: 5000, suffix: '€' },
  {
    key: 'interestPercent',
    min: 0,
    max: 10,
    step: 0.05,
    suffix: '%',
  },
  // Dutch mortgage interest is only deductible for 30 years, so that's the max term
  { key: 'years', min: 5, max: 30, step: 1, suffix: 'years' },
  {
    key: 'extraPayment',
    min: 0,
    max: 3000,
    step: 25,
    suffix: 'perMonth',
  },
  { key: 'wozValue', min: 0, max: 1500000, step: 5000, suffix: '€' },
  { key: 'taxPercent', min: 0, max: 49.5, step: 0.01, suffix: '%' },
];

const SALE_FIELDS: FieldConfig[] = [
  {
    key: 'purchasePrice',
    min: 50000,
    max: 1500000,
    step: 5000,
    suffix: '€',
  },
  // Dutch house prices: roughly 3-5% a year long term, but they can also drop
  {
    key: 'priceGrowthPercent',
    min: -5,
    max: 10,
    step: 0.1,
    suffix: '%',
  },
  // Transfer tax 2% (0% for starters under 35) + notary, valuation, advice
  {
    key: 'buyingCostsPercent',
    min: 0,
    max: 10,
    step: 0.1,
    suffix: '%',
  },
  {
    key: 'sellingCostsPercent',
    min: 0,
    max: 5,
    step: 0.1,
    suffix: '%',
  },
];

const DEBOUNCE_MS = 200;

const isValidNumber = (value: string) => value.trim() !== '' && Number.isFinite(Number(value));

const buildEndpoint = (inputs: Inputs, loanType: LoanType) => {
  const params = new URLSearchParams({
    loan_type: loanType,
    loan_amount: inputs.loanAmount,
    interest_rate: String(Number(inputs.interestPercent) / 100),
    years: inputs.years,
    extra_payment: inputs.extraPayment,
    woz_value: inputs.wozValue,
    tax_rate: String(Number(inputs.taxPercent) / 100),
    purchase_price: inputs.purchasePrice,
    price_growth: String(Number(inputs.priceGrowthPercent) / 100),
    buying_costs: String(Number(inputs.buyingCostsPercent) / 100),
    selling_costs: String(Number(inputs.sellingCostsPercent) / 100),
    savings_rate: String(Number(inputs.savingsPercent) / 100),
  });
  return `/api/mortgage?${params.toString()}`;
};

const formatDuration = (months: number, t: Texts) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (rest === 0) return t.duration.years(years);
  if (years === 0) return t.duration.months(rest);
  return `${t.duration.years(years)} ${t.duration.months(rest)}`;
};

const sectionTitleStyle: React.CSSProperties = {
  fontFamily: "'Manrope', sans-serif",
  fontWeight: 600,
  fontSize: 15,
  marginBottom: 4,
};

const Stat: React.FC<{ label: string; value: string; hint?: string; color?: string }> = ({
  label,
  value,
  hint,
  color,
}) => (
  <div>
    <div style={{ fontSize: 12, color: COLORS.textLabel, marginBottom: 4 }}>{label}</div>
    <div style={{ fontSize: 20, fontFamily: "'Manrope', sans-serif", fontWeight: 600, color }}>
      {value}
    </div>
    {hint && <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{hint}</div>}
  </div>
);

const LegendItem: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginRight: 18 }}>
    <span style={{ width: 12, height: 12, borderRadius: 4, background: color }} />
    {label}
  </span>
);

const LoanTypeToggle: React.FC<{
  value: LoanType;
  onChange: (value: LoanType) => void;
  t: Texts;
}> = ({ value, onChange, t }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
    <div
      role="radiogroup"
      aria-label={t.mortgage.loanTypeLabel}
      style={{
        display: 'flex',
        background: COLORS.background,
        borderRadius: 12,
        padding: 4,
        gap: 2,
      }}
    >
      {LOAN_TYPES.map((type) => {
        const active = type === value;
        return (
          <button
            key={type}
            role="radio"
            aria-checked={active}
            onClick={() => onChange(type)}
            style={{
              padding: '7px 16px',
              borderRadius: 9,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              border: 'none',
              fontFamily: 'inherit',
              background: active ? COLORS.accent : 'transparent',
              color: active ? COLORS.background : COLORS.textSecondary,
            }}
          >
            {t.mortgage.loanTypes[type].label}
          </button>
        );
      })}
    </div>
    <span style={{ fontSize: 12, color: COLORS.textMuted }}>
      {t.mortgage.loanTypes[value].hint}
    </span>
  </div>
);

// The main page shows the whole calculator; each question page only the part it's about,
// so the pages don't repeat each other
export type CalculatorView =
  | 'full'
  | 'annuityVsLinear'
  | 'netMonthly'
  | 'extraOrSave'
  | 'saleProfit';

interface ViewSections {
  chart: boolean;
  // "Loan vs interest over time" with the 5/10/15-year table
  milestones: boolean;
  // The "open selling calculator" checkbox; the selling page has it open without the box
  sellToggle: boolean;
  comparison: boolean;
  bankRates: boolean;
  schedule: boolean;
}

const VIEW_SECTIONS: Record<CalculatorView, ViewSections> = {
  full: {
    chart: true,
    // "Loan vs interest over time" lives on the selling page, with the sale part open
    milestones: false,
    sellToggle: false,
    // Lives on its own page, "Annuity or linear"
    comparison: false,
    bankRates: true,
    schedule: true,
  },
  annuityVsLinear: {
    chart: true,
    milestones: false,
    sellToggle: false,
    comparison: true,
    bankRates: false,
    schedule: false,
  },
  netMonthly: {
    chart: true,
    milestones: false,
    sellToggle: false,
    comparison: false,
    bankRates: false,
    schedule: true,
  },
  extraOrSave: {
    chart: false,
    milestones: true,
    sellToggle: false,
    comparison: false,
    bankRates: false,
    schedule: false,
  },
  saleProfit: {
    chart: false,
    milestones: true,
    sellToggle: false,
    comparison: false,
    bankRates: false,
    schedule: false,
  },
};

interface MortgageProps {
  view?: CalculatorView;
  // Question pages open the calculator on what they're about, e.g. €300 extra repayment
  initialInputs?: Partial<Inputs>;
}

export const Mortgage: React.FC<MortgageProps> = ({ view = 'full', initialInputs }) => {
  const show = VIEW_SECTIONS[view];
  const { language, t } = useLanguage();
  const [inputs, setInputs] = useState<Inputs>({ ...DEFAULT_INPUTS, ...initialInputs });
  const [loanType, setLoanType] = useState<LoanType>('annuity');
  // The net monthly page opens with the yearly overview, the selling page with the sale part
  const [showTable, setShowTable] = useState(view === 'netMonthly');
  const [planToSell, setPlanToSell] = useState(view === 'saleProfit');
  const [chartPerMonth, setChartPerMonth] = useState(false);

  const updateInput = (key: keyof Inputs, value: string) =>
    setInputs((prev) => ({ ...prev, [key]: value }));

  // Recalculate shortly after the user stops dragging/typing, not on every slider tick
  const debouncedInputs = useDebouncedValue(inputs, DEBOUNCE_MS);
  const allValid = Object.values(debouncedInputs).every(isValidNumber);
  const { data, loading, errorStatus, cachedAt } = useApi<MortgageResponse>(
    buildEndpoint(debouncedInputs, loanType),
    { enabled: allValid, offlineCache: true },
  );
  // A 4xx means the inputs themselves were rejected; a server that's down is shown by OfflineNotice
  const inputsRejected = errorStatus !== null && errorStatus >= 400 && errorStatus < 500;

  const summary = data?.summary;
  const yearly = data?.yearly ?? [];
  const milestones = data?.milestones ?? [];
  const extraPayment = Number(inputs.extraPayment) || 0;
  // Payment without the extra, so the extra can be shown separately as a pill
  const basePayment = summary ? summary.first_payment - extraPayment : 0;

  // What Dasha sees when asked about this page (inputs as shown, plus the calculated results)
  const dashaData = useMemo(
    () => ({
      page: 'Mortgage calculator (amounts in EUR)',
      page_language: language,
      loan_type: loanType,
      inputs: debouncedInputs,
      plan_to_sell: planToSell,
      summary,
      after_each_5_years: data?.milestones ?? [],
      annuity_vs_linear_with_saving: data?.annuity_vs_linear,
    }),
    [
      loanType,
      debouncedInputs,
      planToSell,
      summary,
      data?.milestones,
      data?.annuity_vs_linear,
      language,
    ],
  );
  useDashaPageData(dashaData);

  return (
    <div style={{ maxWidth: 1000 }}>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {(cachedAt || errorStatus === 0 || (errorStatus ?? 0) >= 500) && (
          <div style={{ padding: '16px 24px 0' }}>
            <OfflineNotice cachedAt={cachedAt} errorStatus={errorStatus} />
          </div>
        )}
        {/* Summary */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 24,
            padding: '22px 24px',
            borderBottom: `1px solid ${COLORS.border}`,
            opacity: loading ? 0.7 : 1,
            transition: 'opacity 0.15s',
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: COLORS.textLabel, marginBottom: 4 }}>
              {loanType === 'linear' ? t.mortgage.firstMonthlyPayment : t.mortgage.monthlyPayment}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 30, fontFamily: "'Manrope', sans-serif", fontWeight: 700 }}>
                {summary ? formatEur(basePayment) : '—'}
              </span>
              {extraPayment > 0 && (
                <Pill background="rgba(52,209,161,0.16)" color={COLORS.positive}>
                  {t.mortgage.extraPill(formatEur(extraPayment))}
                </Pill>
              )}
            </div>
            {summary && (
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4, lineHeight: 1.6 }}>
                {t.mortgage.netAfterRefundBefore}{' '}
                <span style={{ color: COLORS.positive, fontWeight: 600 }}>
                  {formatEur(summary.first_net_payment)}
                </span>{' '}
                {t.mortgage.netAfterRefundAfter}
                {loanType === 'linear' && (
                  <div>{t.mortgage.goesDownTo(formatEur(summary.last_payment))}</div>
                )}
              </div>
            )}
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 4, fontWeight: 600 }}>
              {t.mortgage.adviceNote}
            </div>
          </div>

          {summary && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}>
              <Stat
                label={t.mortgage.totalInterest}
                value={formatEur(summary.total_interest)}
                color={INTEREST_COLOR}
                hint={
                  summary.interest_saved > 0
                    ? t.mortgage.saves(formatEur(summary.interest_saved))
                    : undefined
                }
              />
              <Stat
                label={t.mortgage.taxRefund}
                value={`−${formatEur(summary.total_tax_refund)}`}
                color={TAX_REFUND_COLOR}
              />
              <Stat label={t.mortgage.totalPayments} value={formatEur(summary.total_paid)} />
              <Stat
                label={t.mortgage.payoffTime}
                value={formatDuration(summary.payoff_months, t)}
                hint={
                  summary.months_saved > 0
                    ? t.mortgage.sooner(formatDuration(summary.months_saved, t))
                    : undefined
                }
              />
            </div>
          )}
        </div>

        {/* Chart */}
        {show.chart && (
          <div style={{ padding: '18px 24px', borderBottom: `1px solid ${COLORS.border}` }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                marginBottom: 12,
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 600 }}>
                {chartPerMonth ? t.mortgage.paidPerMonth : t.mortgage.paidPerYear}
              </span>
              <div
                role="radiogroup"
                aria-label={t.mortgage.chartAmounts}
                style={{
                  display: 'flex',
                  background: COLORS.background,
                  borderRadius: 10,
                  padding: 3,
                }}
              >
                {[
                  { perMonth: false, label: t.mortgage.perYear },
                  { perMonth: true, label: t.mortgage.perMonth },
                ].map((option) => {
                  const active = option.perMonth === chartPerMonth;
                  return (
                    <button
                      key={option.label}
                      role="radio"
                      aria-checked={active}
                      onClick={() => setChartPerMonth(option.perMonth)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: 'none',
                        fontFamily: 'inherit',
                        background: active ? COLORS.accent : 'transparent',
                        color: active ? COLORS.background : COLORS.textSecondary,
                      }}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 12 }}>
              <LegendItem color={PRINCIPAL_COLOR} label={t.mortgage.legendPrincipal} />
              <LegendItem color={INTEREST_COLOR} label={t.mortgage.legendInterest} />
              <LegendItem color={TAX_REFUND_COLOR} label={t.mortgage.legendRefund} />
            </div>
            <YearlyPaymentsChart yearly={yearly} perMonth={chartPerMonth} />
            {(inputsRejected || !allValid) && (
              <div style={{ fontSize: 12, color: COLORS.negative, marginTop: 8 }}>
                {t.mortgage.outOfRange}
              </div>
            )}
          </div>
        )}
        {/* Without the chart the out-of-range note still needs a place */}
        {!show.chart && (inputsRejected || !allValid) && (
          <div style={{ fontSize: 12, color: COLORS.negative, padding: '12px 24px 0' }}>
            {t.mortgage.outOfRange}
          </div>
        )}

        {/* Controls */}
        <div style={{ padding: '22px 24px' }}>
          <div style={{ marginBottom: 22 }}>
            <LoanTypeToggle value={loanType} onChange={setLoanType} t={t} />
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
              gap: '22px 40px',
            }}
          >
            {FIELDS.map((field) => (
              <SliderField
                key={field.key}
                label={t.mortgage.fields[field.key]}
                value={inputs[field.key]}
                onChange={(value) => updateInput(field.key, value)}
                min={field.min}
                max={field.max}
                step={field.step}
                suffix={suffixText(field.suffix, t)}
              />
            ))}
          </div>
        </div>
      </Card>

      {show.milestones && milestones.length > 0 && (
        <Card style={{ marginTop: 20 }}>
          <div style={sectionTitleStyle}>{t.mortgage.loanVsInterestTitle}</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 12 }}>
            {t.mortgage.loanVsInterestIntro}
          </div>
          {show.sellToggle && (
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                marginBottom: planToSell ? 16 : 12,
              }}
            >
              <input
                type="checkbox"
                checked={planToSell}
                onChange={(e) => setPlanToSell(e.target.checked)}
                style={{ accentColor: COLORS.accent }}
              />
              {t.mortgage.openSellingCalculator}
            </label>
          )}
          {planToSell && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
                gap: '18px 32px',
                marginBottom: 18,
              }}
            >
              {SALE_FIELDS.map((field) => (
                <SliderField
                  key={field.key}
                  label={t.mortgage.fields[field.key]}
                  value={inputs[field.key]}
                  onChange={(value) => updateInput(field.key, value)}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  suffix={suffixText(field.suffix, t)}
                />
              ))}
            </div>
          )}
          {planToSell && (
            <ApartmentPanel
              onUseGrowth={(percent) => updateInput('priceGrowthPercent', String(percent))}
              onUseWoz={(value) => updateInput('wozValue', String(Math.round(value)))}
            />
          )}
          <MilestonesTable milestones={milestones} showSale={planToSell} />
          {planToSell && (
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 10 }}>
              {t.mortgage.profitNote}
            </div>
          )}
        </Card>
      )}

      {show.comparison && data?.annuity_vs_linear && (
        <Card style={{ marginTop: 20 }}>
          <div style={sectionTitleStyle}>{t.mortgage.comparisonTitle}</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 14 }}>
            {t.mortgage.comparisonIntro}
          </div>
          <AnnuityVsLinear
            comparison={data.annuity_vs_linear}
            savingsPercent={inputs.savingsPercent}
            onSavingsPercentChange={(value) => updateInput('savingsPercent', value)}
          />
        </Card>
      )}

      {show.bankRates && (
        <BankRatesPanel
          loanType={loanType}
          loanAmount={Number(debouncedInputs.loanAmount) || 0}
          wozValue={Number(debouncedInputs.wozValue) || 0}
          years={Number(debouncedInputs.years) || 30}
          onUseRate={(rate) => updateInput('interestPercent', String(rate))}
        />
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', margin: '14px 4px' }}>
        <div style={{ fontSize: 12, color: COLORS.textMuted, maxWidth: 620 }}>
          {t.mortgage.footerNote}
        </div>
        {show.schedule && (
          <button
            onClick={() => setShowTable((value) => !value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#8fa8ff',
              fontSize: 13,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {showTable ? t.mortgage.hideSchedule : t.mortgage.showSchedule}
          </button>
        )}
      </div>

      {show.schedule && showTable && (
        <Card>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr>
                  <th style={thStyle}>{t.mortgage.schedule.year}</th>
                  <th style={thStyle}>{t.mortgage.schedule.principal}</th>
                  <th style={thStyle}>{t.mortgage.schedule.interest}</th>
                  <th style={thStyle}>{t.mortgage.schedule.taxRefund}</th>
                  <th style={thStyle}>{t.mortgage.schedule.netPaid}</th>
                  <th style={thStyle}>{t.mortgage.schedule.netPerMonth}</th>
                  <th style={thStyle}>{t.mortgage.schedule.remaining}</th>
                </tr>
              </thead>
              <tbody>
                {yearly.map((row) => (
                  <tr key={row.year}>
                    <td style={tdStyle}>{row.year}</td>
                    <td style={tdStyle}>{formatEur(row.principal_paid)}</td>
                    <td style={tdStyle}>{formatEur(row.interest_paid)}</td>
                    <td style={{ ...tdStyle, color: TAX_REFUND_COLOR }}>
                      −{formatEur(row.tax_refund)}
                    </td>
                    <td style={tdStyle}>{formatEur(row.net_paid)}</td>
                    <td style={tdStyle}>{formatEur(row.avg_net_payment)}</td>
                    <td style={tdStyle}>{formatEur(row.remaining_balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Mortgage;
