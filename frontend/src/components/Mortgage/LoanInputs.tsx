import React from 'react';
import { SliderField } from './SliderField';
import { useTexts } from '../../i18n/LanguageContext';
import { FieldKey, FIELDS, Inputs, suffixText } from '../../pages/Mortgage';

interface LoanInputsProps {
  // Which of the calculator's sliders to show, in this order
  keys: FieldKey[];
  inputs: Inputs;
  onChange: (key: FieldKey, value: string) => void;
}

// The calculator's own sliders, reused by the smaller tools on the question pages
export const LoanInputs: React.FC<LoanInputsProps> = ({ keys, inputs, onChange }) => {
  const t = useTexts();
  const fields = keys.map((key) => FIELDS.find((field) => field.key === key)!);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
        gap: '18px 32px',
      }}
    >
      {fields.map((field) => (
        <SliderField
          key={field.key}
          label={t.mortgage.fields[field.key]}
          value={inputs[field.key]}
          onChange={(value) => onChange(field.key, value)}
          min={field.min}
          max={field.max}
          step={field.step}
          suffix={suffixText(field.suffix, t)}
        />
      ))}
    </div>
  );
};
