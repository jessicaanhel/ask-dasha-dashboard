import React from 'react';
import { COLORS } from '../../theme/tokens';
import { useLanguage } from '../../i18n/LanguageContext';

interface OfflineNoticeProps {
  // When the numbers on screen were fetched, if they come from the browser's cache
  cachedAt: string | null;
  // HTTP status of the last failed request, or 0 when the server didn't answer
  errorStatus: number | null;
}

/*
 * Says when the numbers are old: "the server isn't answering, these are from 9 Dec, 14:05".
 * Without saved numbers it says the server is down, so a visitor doesn't blame their own input.
 */
export const OfflineNotice: React.FC<OfflineNoticeProps> = ({ cachedAt, errorStatus }) => {
  const { language, t } = useLanguage();
  const serverUnavailable = errorStatus !== null && (errorStatus === 0 || errorStatus >= 500);

  if (!cachedAt && !serverUnavailable) return null;

  const text = cachedAt
    ? t.offline.cachedNotice(
        new Date(cachedAt).toLocaleString(language === 'nl' ? 'nl-NL' : 'en-GB', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      )
    : t.offline.serverDown;

  return (
    <div
      role="status"
      style={{
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1.5,
        padding: '8px 12px',
        borderRadius: 10,
        background: cachedAt ? 'rgba(240,180,41,0.14)' : 'rgba(224,72,72,0.1)',
        color: cachedAt ? '#8a5a00' : COLORS.negative,
      }}
    >
      {text}
    </div>
  );
};
