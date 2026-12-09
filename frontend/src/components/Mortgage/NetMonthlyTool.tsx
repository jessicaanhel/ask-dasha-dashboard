import React, { useMemo, useState } from 'react';
import { useApi } from '../../hooks/useApi';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { Card } from '../UI/Card';
import { FactCard } from '../UI/FactCard';
import { OfflineNotice } from '../UI/OfflineNotice';
import { thStyle, tdStyle } from '../UI/table';
import { LoanInputs } from './LoanInputs';
import { formatEur, PRINCIPAL_COLOR, TAX_REFUND_COLOR } from './YearlyPaymentsChart';
import { COLORS } from '../../theme/tokens';
import { useLanguage } from '../../i18n/LanguageContext';
import { useDashaPageData } from '../../context/DashaContext';
import {
  buildEndpoint,
  DEBOUNCE_MS,
  DEFAULT_INPUTS,
  FieldKey,
  Inputs,
  isValidNumber,
  LoanType,
  LoanTypeToggle,
  MortgageResponse,
} from '../../pages/Mortgage';

const KEYS: FieldKey[] = ['loanAmount', 'interestPercent', 'years', 'wozValue', 'taxPercent'];

/*
 * The net monthly page's own tool: gross, refund and net per month for every year of the loan,
 * so you see how the net amount rises as the tax refund shrinks. The main calculator shows totals.
 */
export const NetMonthlyTool: React.FC = () => {
  const { language, t } = useLanguage();
  const [inputs, setInputs] = useState<Inputs>(DEFAULT_INPUTS);
  const [loanType, setLoanType] = useState<LoanType>('annuity');
  const debouncedInputs = useDebouncedValue(inputs, DEBOUNCE_MS);
  const allValid = Object.values(debouncedInputs).every(isValidNumber);

  const { data, errorStatus, cachedAt } = useApi<MortgageResponse>(
    buildEndpoint(debouncedInputs, loanType),
    { enabled: allValid, offlineCache: true },
  );
  const yearly = data?.yearly ?? [];
  const first = yearly[0];
  const last = yearly[yearly.length - 1];
  // The widest bar is the highest gross month, so the bars compare across years
  const maxGross = Math.max(1, ...yearly.map((row) => row.paid / row.months));

  const dashaData = useMemo(
    () => ({
      page: 'Net monthly cost per year (amounts in EUR)',
      page_language: language,
      loan_type: loanType,
      inputs: debouncedInputs,
      per_year: yearly.map((row) => ({
        year: row.year,
        gross_per_month: Math.round(row.paid / row.months),
        refund_per_month: Math.round(row.tax_refund / row.months),
        net_per_month: Math.round(row.avg_net_payment),
      })),
    }),
    [language, loanType, debouncedInputs, yearly],
  );
  useDashaPageData(dashaData);

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <Card>
        {(cachedAt || errorStatus === 0 || (errorStatus ?? 0) >= 500) && (
          <div style={{ marginBottom: 14 }}>
            <OfflineNotice cachedAt={cachedAt} errorStatus={errorStatus} />
          </div>
        )}
        <div style={{ marginBottom: 18 }}>
          <LoanTypeToggle value={loanType} onChange={setLoanType} t={t} />
        </div>
        <LoanInputs
          keys={KEYS}
          inputs={inputs}
          onChange={(key, value) => setInputs((prev) => ({ ...prev, [key]: value }))}
        />
        {first && last && data && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
            <FactCard
              label={t.netMonthlyTool.firstYearNet}
              value={formatEur(first.avg_net_payment)}
              color={COLORS.positive}
            />
            <FactCard
              label={t.netMonthlyTool.firstYearRefund}
              value={formatEur(first.tax_refund / first.months)}
              color={TAX_REFUND_COLOR}
            />
            <FactCard
              label={t.netMonthlyTool.lastYearNet}
              value={formatEur(last.avg_net_payment)}
            />
            <FactCard
              label={t.netMonthlyTool.totalRefund}
              value={formatEur(data.summary.total_tax_refund)}
            />
          </div>
        )}
      </Card>

      {yearly.length > 0 && (
        <Card>
          <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 12px' }}>
            {t.netMonthlyTool.tableTitle}
          </h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr>
                  <th style={thStyle}>{t.netMonthlyTool.year}</th>
                  <th style={thStyle}>{t.netMonthlyTool.gross}</th>
                  <th style={thStyle}>{t.netMonthlyTool.refund}</th>
                  <th style={thStyle}>{t.netMonthlyTool.net}</th>
                  <th style={{ ...thStyle, width: '30%' }} aria-hidden="true" />
                </tr>
              </thead>
              <tbody>
                {yearly.map((row) => {
                  const gross = row.paid / row.months;
                  const refund = row.tax_refund / row.months;
                  return (
                    <tr key={row.year}>
                      <td style={tdStyle}>{row.year}</td>
                      <td style={tdStyle}>{formatEur(gross)}</td>
                      <td style={{ ...tdStyle, color: TAX_REFUND_COLOR }}>−{formatEur(refund)}</td>
                      <td style={{ ...tdStyle, fontWeight: 700 }}>
                        {formatEur(row.avg_net_payment)}
                      </td>
                      <td style={tdStyle}>
                        {/* Net part in blue, the refund on top in red: the whole bar is gross */}
                        <div
                          style={{
                            display: 'flex',
                            height: 8,
                            borderRadius: 4,
                            overflow: 'hidden',
                            width: `${(gross / maxGross) * 100}%`,
                          }}
                        >
                          <div style={{ flex: row.avg_net_payment, background: PRINCIPAL_COLOR }} />
                          <div style={{ flex: refund, background: TAX_REFUND_COLOR }} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 12, color: COLORS.textMuted, margin: '12px 0 0' }}>
            {t.netMonthlyTool.note}
          </p>
        </Card>
      )}
    </div>
  );
};
