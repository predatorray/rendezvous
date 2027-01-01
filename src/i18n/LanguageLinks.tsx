import { Box, Link } from '@mui/material';
import { SUPPORTED_LANGUAGES } from './translations.type';
import { getTranslations } from './translations';
import { setLanguagePreference } from './LocalLanguagePreference';
import { localePath } from './localePath';
import useLangContext, { useT } from './useLangContext';

// Plain links to each locale's page. The LanguageMenu switches language in
// place, which crawlers can't follow.
export default function LanguageLinks() {
  const { lang } = useLangContext();
  const t = useT();

  return (
    <Box
      component="nav"
      aria-label={t.landing_languages}
      sx={{
        mt: { xs: 6, md: 10 },
        display: 'flex',
        justifyContent: 'center',
        columnGap: 2,
        rowGap: 1,
        flexWrap: 'wrap',
      }}
    >
      {SUPPORTED_LANGUAGES.map((code) => (
        <Link
          key={code}
          href={localePath(code)}
          hrefLang={code}
          lang={code}
          aria-current={code === lang ? 'page' : undefined}
          // The root page follows the stored preference, so without this the
          // English link could lead to another language.
          onClick={() => setLanguagePreference(code)}
          underline="hover"
          variant="caption"
          color="inherit"
          sx={{
            opacity: code === lang ? 0.9 : 0.6,
            '&:hover': { opacity: 0.9 },
          }}
        >
          {getTranslations(code).lang}
        </Link>
      ))}
    </Box>
  );
}
