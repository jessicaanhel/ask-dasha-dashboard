import React from 'react';
import { thStyle, tdStyle } from '../UI/table';
import { COLORS, changeColor } from '../../theme/tokens';
import { SliderField } from './SliderField';
import { formatEur } from './YearlyPaymentsChart';
import { useTexts } from '../../i18n/LanguageContext';
import { Texts } from '../../i18n/en';

export interface AnnuityVsLinearMilestone {
  months: number;
  annuity_net_payment: number;
  linear_net_payment: number;
  // linear - annuity: above 0 goes into the pot, below 0 comes out of it
  monthly_difference: number;
  savings_pot: number;
  // How much more the annuity still owes than linear at that moment
  extra_debt: number;
  // savings_pot - extra_debt: above 0 means annuity + saving is ahead of linear
  position: number;
}

export interface AnnuityVsLinearComparison {
  savings_rate: number;
  first_month_difference: number;
  crossover_month: number | null;
  pot_peak: number;
  pot_peak_month: number;
  pot_empty_month: number | null;
  extra_net_interest_annuity: number;
  final_position: number;
  break_even_savings_rate: number | null;
  milestones: AnnuityVsLinearMilestone[];
}

interface AnnuityVsLinearProps {
  comparison: AnnuityVsLinearComparison;
  savingsPercent: string;
  onSavingsPercentChange: (value: string) => void;
}

const formatSignedEur = (value: number) => `${value >= 0 ? '+' : '−'}${formatEur(Math.abs(value))}`;

// "month 165" reads better as "year 14 (month 165)"
const formatMonth = (month: number, t: Texts) => t.comparison.month(Math.ceil(month / 12), month);

const Fact: React.FC<{ label: string; value: string; hint?: string; color?: string }> = ({
  label,
  value,
  hint,
  color,
}) => (
  <div style={{ background: COLORS.background, borderRadius: 12, padding: 12, flex: '1 1 170px' }}>
    <div style={{ fontSize: 12, color: COLORS.textLabel, marginBottom: 4 }}>{label}</div>
    <div style={{ fontSize: 17, fontFamily: "'Manrope', sans-serif", fontWeight: 600, color }}>
      {value}
    </div>
    {hint && <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>{hint}</div>}
  </div>
);

// Annuity + saving the monthly difference vs simply taking a linear mortgage
export const AnnuityVsLinear: React.FC<AnnuityVsLinearProps> = ({
  comparison,
  savingsPercent,
  onSavingsPercentChange,
}) => {
  const t = useTexts();
  const c = t.comparison;
  const ahead = comparison.final_position >= 0;
  const breakEven = comparison.break_even_savings_rate;

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
        <Fact
          label={c.linearCostsMore}
          value={c.perMonth(formatSignedEur(comparison.first_month_difference))}
          hint={c.linearCostsMoreHint}
        />
        <Fact
          label={c.linearCheaperFrom}
          value={comparison.crossover_month ? formatMonth(comparison.crossover_month, t) : c.never}
          hint={c.linearCheaperHint}
        />
        <Fact
          label={c.biggestPot}
          value={formatEur(comparison.pot_peak)}
          hint={c.inMonth(formatMonth(comparison.pot_peak_month, t))}
        />
        <Fact
          label={c.potRunsOut}
          value={comparison.pot_empty_month ? formatMonth(comparison.pot_empty_month, t) : c.never}
          hint={comparison.pot_empty_month ? c.potRunsOutHint : c.potLastsHint}
          color={comparison.pot_empty_month ? COLORS.negative : COLORS.positive}
        />
        <Fact
          label={c.atTheEnd}
          value={(ahead ? c.ahead : c.behind)(formatEur(Math.abs(comparison.final_position)))}
          hint={c.extraInterest(formatEur(comparison.extra_net_interest_annuity))}
          color={changeColor(comparison.final_position)}
        />
        <Fact
          label={c.breakEven}
          value={breakEven === null ? '—' : `${(breakEven * 100).toFixed(2)}%`}
          hint={c.breakEvenHint}
        />
      </div>

      <div style={{ maxWidth: 420, marginBottom: 16 }}>
        <SliderField
          label={c.savingsSlider}
          value={savingsPercent}
          onChange={onSavingsPercentChange}
          min={0}
          max={6}
          step={0.1}
          suffix="%"
        />
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>
              <th style={thStyle}>{c.table.after}</th>
              <th style={thStyle}>{c.table.annuityNet}</th>
              <th style={thStyle}>{c.table.linearNet}</th>
              <th style={thStyle}>{c.table.difference}</th>
              <th style={thStyle}>{c.table.pot}</th>
              <th style={thStyle}>{c.table.extraDebt}</th>
              <th style={thStyle}>{c.table.position}</th>
            </tr>
          </thead>
          <tbody>
            {comparison.milestones.map((row) => (
              <tr key={row.months}>
                <td style={tdStyle}>{c.years(Math.round(row.months / 12))}</td>
                <td style={tdStyle}>{formatEur(row.annuity_net_payment)}</td>
                <td style={tdStyle}>{formatEur(row.linear_net_payment)}</td>
                <td style={tdStyle}>{formatSignedEur(row.monthly_difference)}</td>
                <td style={tdStyle}>{formatEur(row.savings_pot)}</td>
                <td style={tdStyle}>{formatEur(row.extra_debt)}</td>
                <td style={{ ...tdStyle, fontWeight: 700, color: changeColor(row.position) }}>
                  {formatSignedEur(row.position)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 10, lineHeight: 1.6 }}>
        {c.note}
      </div>
    </div>
  );
};
