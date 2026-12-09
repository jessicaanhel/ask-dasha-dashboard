import React, { useMemo, useState } from 'react';
import { useApi } from '../../hooks/useApi';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { Card } from '../UI/Card';
import { FactCard } from '../UI/FactCard';
import { OfflineNotice } from '../UI/OfflineNotice';
import { LoanInputs } from './LoanInputs';
import { SliderField } from './SliderField';
import { formatEur } from './YearlyPaymentsChart';
import { COLORS } from '../../theme/tokens';
import { useLanguage } from '../../i18n/LanguageContext';
import { useDashaPageData } from '../../context/DashaContext';
import { Texts } from '../../i18n/en';
import {
  buildEndpoint,
  DEBOUNCE_MS,
  DEFAULT_INPUTS,
  FieldKey,
  Inputs,
  isValidNumber,
  MortgageResponse,
} from '../../pages/Mortgage';

const KEYS: FieldKey[] = [
  'extraPayment',
  'loanAmount',
  'interestPercent',
  'years',
  'wozValue',
  'taxPercent',
];

const formatDuration = (months: number, t: Texts) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (rest === 0) return t.duration.years(years);
  if (years === 0) return t.duration.months(rest);
  return `${t.duration.years(years)} ${t.duration.months(rest)}`;
};

// "2.56" in Dutch is "2,56"
const formatPct = (value: number, language: 'nl' | 'en') =>
  value.toLocaleString(language === 'nl' ? 'nl-NL' : 'en-GB', { maximumFractionDigits: 2 });

/*
 * The extra-repayment page's own tool: what repaying extra saves, before and after the smaller
 * tax refund, and how that compares with keeping the money in savings.
 */
export const ExtraOrSaveTool: React.FC = () => {
  const { language, t } = useLanguage();
  const [inputs, setInputs] = useState<Inputs>({
    ...DEFAULT_INPUTS,
    extraPayment: '300',
    savingsPercent: '2',
  });
  const debouncedInputs = useDebouncedValue(inputs, DEBOUNCE_MS);
  const allValid = Object.values(debouncedInputs).every(isValidNumber);
  const extra = Number(debouncedInputs.extraPayment) || 0;

  // Two calculations: with the extra repayment, and the same loan without it
  const withExtra = useApi<MortgageResponse>(buildEndpoint(debouncedInputs, 'annuity'), {
    enabled: allValid,
    offlineCache: true,
  });
  const withoutExtra = useApi<MortgageResponse>(
    buildEndpoint({ ...debouncedInputs, extraPayment: '0' }, 'annuity'),
    { enabled: allValid, offlineCache: true },
  );

  const summary = withExtra.data?.summary;
  const baseline = withoutExtra.data?.summary;
  // The loan itself is repaid either way, so the difference in net payments is the net interest saved
  const netSaved = summary && baseline ? baseline.total_net_paid - summary.total_net_paid : null;
  // Each euro repaid early saves the mortgage rate, minus the tax refund you no longer get on it
  const netReturnPct =
    Number(debouncedInputs.interestPercent) * (1 - Number(debouncedInputs.taxPercent) / 100);
  const savingsPct = Number(debouncedInputs.savingsPercent);

  const dashaData = useMemo(
    () => ({
      page: 'Extra repayment or saving (amounts in EUR)',
      page_language: language,
      inputs: debouncedInputs,
      months_sooner: summary?.months_saved,
      gross_interest_saved: summary?.interest_saved,
      net_saved_after_smaller_refund: netSaved,
      net_return_of_repaying_pct: netReturnPct,
    }),
    [language, debouncedInputs, summary, netSaved, netReturnPct],
  );
  useDashaPageData(dashaData);

  const errorStatus = withExtra.errorStatus ?? withoutExtra.errorStatus;
  const cachedAt = withExtra.cachedAt ?? withoutExtra.cachedAt;

  return (
    <Card>
      {(cachedAt || errorStatus === 0 || (errorStatus ?? 0) >= 500) && (
        <div style={{ marginBottom: 14 }}>
          <OfflineNotice cachedAt={cachedAt} errorStatus={errorStatus} />
        </div>
      )}
      <LoanInputs
        keys={KEYS}
        inputs={inputs}
        onChange={(key, value) => setInputs((prev) => ({ ...prev, [key]: value }))}
      />
      <div style={{ maxWidth: 420, marginTop: 18 }}>
        <SliderField
          label={t.extraOrSaveTool.savingsRate}
          value={inputs.savingsPercent}
          onChange={(value) => setInputs((prev) => ({ ...prev, savingsPercent: value }))}
          min={0}
          max={8}
          step={0.1}
          suffix="%"
        />
      </div>

      {extra <= 0 ? (
        <p style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 18 }}>
          {t.extraOrSaveTool.noExtra}
        </p>
      ) : (
        summary &&
        netSaved !== null && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
              <FactCard
                label={t.extraOrSaveTool.sooner}
                value={formatDuration(summary.months_saved, t)}
                color={COLORS.positive}
              />
              <FactCard
                label={t.extraOrSaveTool.grossSaved}
                value={formatEur(summary.interest_saved)}
              />
              <FactCard
                label={t.extraOrSaveTool.netSaved}
                value={formatEur(netSaved)}
                color={COLORS.positive}
              />
              <FactCard
                label={t.extraOrSaveTool.netReturn}
                value={t.extraOrSaveTool.perYear(formatPct(netReturnPct, language))}
                hint={t.extraOrSaveTool.netReturnHint}
              />
            </div>
            <p style={{ fontSize: 14, fontWeight: 600, margin: '18px 0 6px' }}>
              {savingsPct > netReturnPct
                ? t.extraOrSaveTool.savingWins(
                    formatPct(netReturnPct, language),
                    formatPct(savingsPct, language),
                  )
                : t.extraOrSaveTool.repayingWins(
                    formatPct(netReturnPct, language),
                    formatPct(savingsPct, language),
                  )}
            </p>
          </>
        )
      )}
      <p style={{ fontSize: 12, color: COLORS.textMuted, margin: '8px 0 0' }}>
        {t.extraOrSaveTool.note}
      </p>
    </Card>
  );
};
