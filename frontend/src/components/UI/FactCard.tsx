import React from 'react';
import { COLORS } from '../../theme/tokens';

interface FactCardProps {
  label: string;
  value: string;
  hint?: string;
  color?: string;
}

// One key number with a label, for the rows of results in the smaller tools
export const FactCard: React.FC<FactCardProps> = ({ label, value, hint, color }) => (
  <div style={{ background: COLORS.background, borderRadius: 12, padding: 12, flex: '1 1 170px' }}>
    <div style={{ fontSize: 12, color: COLORS.textLabel, marginBottom: 4 }}>{label}</div>
    <div style={{ fontSize: 18, fontFamily: "'Manrope', sans-serif", fontWeight: 600, color }}>
      {value}
    </div>
    {hint && <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>{hint}</div>}
  </div>
);
