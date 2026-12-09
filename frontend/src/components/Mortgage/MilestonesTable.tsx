import React from 'react';
import { thStyle, tdStyle } from '../UI/table';
import { COLORS, changeColor } from '../../theme/tokens';
import {
  formatEur,
  PRINCIPAL_COLOR,
  INTEREST_COLOR,
  TAX_REFUND_COLOR,
} from './YearlyPaymentsChart';
import { useTexts } from '../../i18n/LanguageContext';
import { Texts } from '../../i18n/en';

export interface MortgageMilestone {
  months: number;
  principal_paid: number;
  interest_paid: number;
  tax_refund: number;
  net_interest: number;
  total_paid: number;
  net_paid: number;
  repaid_pct: number;
  remaining_balance: number;
  // "If I sell now" projection
  sale_price: number;
  selling_costs: number;
  cash_from_sale: number;
  cash_put_in: number;
  profit: number;
}

const formatAfter = (months: number, t: Texts) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return rest === 0
    ? t.duration.years(years)
    : `${t.duration.years(years)} ${t.duration.months(rest)}`;
};

const formatSignedEur = (value: number) => `${value >= 0 ? '+' : '−'}${formatEur(Math.abs(value))}`;

// Sale columns get a subtle background so they read as a separate "what if" block
const saleCellStyle: React.CSSProperties = { background: 'rgba(52,209,161,0.05)' };

interface MilestonesTableProps {
  milestones: MortgageMilestone[];
  showSale: boolean;
}

// Cumulative totals after 5, 10, 15... years: loan repaid vs interest (the bank's commission)
export const MilestonesTable: React.FC<MilestonesTableProps> = ({ milestones, showSale }) => {
  const t = useTexts();

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            <th style={thStyle}>{t.milestones.after}</th>
            <th style={thStyle}>{t.milestones.loanRepaid}</th>
            <th style={thStyle}>{t.milestones.interestPaid}</th>
            <th style={thStyle}>{t.milestones.taxRefund}</th>
            <th style={thStyle}>{t.milestones.netInterest}</th>
            <th style={thStyle}>{t.milestones.totalPaid}</th>
            <th style={thStyle}>{t.milestones.stillOwed}</th>
            {showSale && (
              <>
                <th style={{ ...thStyle, ...saleCellStyle }}>{t.milestones.salePrice}</th>
                <th style={{ ...thStyle, ...saleCellStyle }} title={t.milestones.cashFromSaleHint}>
                  {t.milestones.cashFromSale}
                </th>
                <th style={{ ...thStyle, ...saleCellStyle }} title={t.milestones.profitHint}>
                  {t.milestones.profit}
                </th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {milestones.map((row) => {
            // Share of everything paid so far that went to the loan itself, not to interest
            const loanShare = row.total_paid > 0 ? (row.principal_paid / row.total_paid) * 100 : 0;

            return (
              <tr key={row.months}>
                <td style={{ ...tdStyle, fontWeight: 600 }}>{formatAfter(row.months, t)}</td>
                <td style={tdStyle}>
                  <span style={{ color: PRINCIPAL_COLOR }}>{formatEur(row.principal_paid)}</span>
                  <span style={{ color: COLORS.textMuted, marginLeft: 6 }}>{row.repaid_pct}%</span>
                </td>
                <td style={{ ...tdStyle, color: INTEREST_COLOR }}>
                  {formatEur(row.interest_paid)}
                </td>
                <td style={{ ...tdStyle, color: TAX_REFUND_COLOR }}>
                  −{formatEur(row.tax_refund)}
                </td>
                <td style={tdStyle}>{formatEur(row.net_interest)}</td>
                <td style={tdStyle}>
                  {formatEur(row.total_paid)}
                  <div
                    title={t.milestones.loanShare(
                      loanShare.toFixed(0),
                      (100 - loanShare).toFixed(0),
                    )}
                    style={{
                      display: 'flex',
                      height: 4,
                      borderRadius: 2,
                      overflow: 'hidden',
                      marginTop: 4,
                      width: 110,
                    }}
                  >
                    <div style={{ width: `${loanShare}%`, background: PRINCIPAL_COLOR }} />
                    <div style={{ flex: 1, background: INTEREST_COLOR }} />
                  </div>
                </td>
                <td style={{ ...tdStyle, color: COLORS.textSecondary }}>
                  {formatEur(row.remaining_balance)}
                </td>
                {showSale && (
                  <>
                    <td style={{ ...tdStyle, ...saleCellStyle }}>{formatEur(row.sale_price)}</td>
                    <td style={{ ...tdStyle, ...saleCellStyle }}>
                      {formatEur(row.cash_from_sale)}
                      <div style={{ fontSize: 11, color: COLORS.textMuted }}>
                        {t.milestones.putIn(formatEur(row.cash_put_in))}
                      </div>
                    </td>
                    <td
                      style={{
                        ...tdStyle,
                        ...saleCellStyle,
                        fontWeight: 700,
                        color: changeColor(row.profit),
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {formatSignedEur(row.profit)}
                    </td>
                  </>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
