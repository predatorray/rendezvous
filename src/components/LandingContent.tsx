import { ReactNode } from 'react';
import { Box, Container, Paper, Typography } from '@mui/material';
import { useT } from '../i18n/useLangContext';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box component="section" sx={{ mt: { xs: 6, md: 10 } }}>
      <Typography
        variant="h4"
        component="h2"
        sx={{
          fontWeight: 700,
          fontSize: { xs: '1.5rem', md: '2rem' },
          mb: { xs: 2, md: 3 },
        }}
      >
        {title}
      </Typography>
      {children}
    </Box>
  );
}

function Item({ title, body }: { title: string; body: string }) {
  return (
    <>
      <Typography
        variant="h6"
        component="h3"
        sx={{ fontSize: '1.05rem', fontWeight: 600, mb: 0.5 }}
      >
        {title}
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.75, lineHeight: 1.7 }}>
        {body}
      </Typography>
    </>
  );
}

// Explains the app below the home page form, for visitors arriving from search.
export default function LandingContent() {
  const t = useT();

  const steps = [
    [t.landing_how_1_title, t.landing_how_1_body],
    [t.landing_how_2_title, t.landing_how_2_body],
    [t.landing_how_3_title, t.landing_how_3_body],
  ];
  const features = [
    [t.landing_no_signup_title, t.landing_no_signup_body],
    [t.landing_free_title, t.landing_free_body],
    [t.landing_p2p_title, t.landing_p2p_body],
    [t.landing_group_title, t.landing_group_body],
    [t.landing_private_title, t.landing_private_body],
    [t.landing_open_title, t.landing_open_body],
  ];
  const faq = [
    [t.landing_faq_free_q, t.landing_faq_free_a],
    [t.landing_faq_size_q, t.landing_faq_size_a],
    [t.landing_faq_secure_q, t.landing_faq_secure_a],
    [t.landing_faq_zoom_q, t.landing_faq_zoom_a],
    [t.landing_faq_host_q, t.landing_faq_host_a],
  ];

  const grid = {
    display: 'grid',
    gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
    gap: { xs: 2, md: 3 },
  };

  return (
    <Container maxWidth="lg">
      <Section title={t.landing_how_title}>
        <Box component="ol" sx={{ ...grid, listStyle: 'none', p: 0, m: 0 }}>
          {steps.map(([title, body], i) => (
            <Box component="li" key={title} sx={{ display: 'flex', gap: 2 }}>
              <Typography
                aria-hidden
                sx={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  lineHeight: 1,
                  minWidth: '1ch',
                  fontVariantNumeric: 'tabular-nums',
                  color: 'primary.main',
                }}
              >
                {i + 1}
              </Typography>
              <Box>
                <Item title={title} body={body} />
              </Box>
            </Box>
          ))}
        </Box>
      </Section>

      <Section title={t.landing_features_title}>
        <Box sx={grid}>
          {features.map(([title, body]) => (
            <Paper key={title} elevation={0} sx={{ p: 3, borderRadius: 3 }}>
              <Item title={title} body={body} />
            </Paper>
          ))}
        </Box>
      </Section>

      <Section title={t.landing_faq_title}>
        <Box sx={{ display: 'grid', gap: 3, maxWidth: 760 }}>
          {faq.map(([question, answer]) => (
            <Box key={question}>
              <Item title={question} body={answer} />
            </Box>
          ))}
        </Box>
      </Section>
    </Container>
  );
}
