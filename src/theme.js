import { createTheme } from '@mui/material/styles';

/**
 * 디자인 토큰 (color_pallette/DETRE_ColorSystem.md, DesignSystem/CODLE_DesingSystem.md 참고)
 * MUI theme로 표현하기 어려운 radius/shadow 값은 컴포넌트에서 sx로 직접 참조한다.
 */
export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  pill: 999,
};

export const customShadows = {
  card: '0 8px 24px rgba(0, 0, 0, 0.08)',
  button: '0 4px 12px rgba(0, 0, 0, 0.2)',
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2B3868',
      light: '#757E9D',
      dark: '#202A4E',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#4B5C45',
      contrastText: '#FFFFFF',
    },
    info: {
      main: '#7E9180',
    },
    background: {
      default: '#FFFFFF',
      paper: '#F2F4F8',
    },
    text: {
      primary: '#2B3868',
      secondary: '#3D4A6B',
      disabled: '#A0A5BB',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '3.75rem', fontWeight: 700, lineHeight: 1.25 },
    h2: { fontSize: '2.5rem', fontWeight: 900, lineHeight: 1.25 },
    h3: { fontSize: '1.75rem', fontWeight: 700, lineHeight: 1.25 },
    h4: { fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.5 },
    body1: { fontSize: '1.125rem', fontWeight: 400, lineHeight: 1.7 },
    body2: { fontSize: '1rem', fontWeight: 400, lineHeight: 1.5 },
    caption: { fontSize: '0.8125rem', fontWeight: 400, lineHeight: 1.5 },
    button: { fontSize: '1rem', fontWeight: 500, textTransform: 'none' },
  },
  shape: {
    borderRadius: radius.md,
  },
  spacing: 8,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: radius.pill,
          paddingTop: 16,
          paddingBottom: 16,
          paddingLeft: 32,
          paddingRight: 32,
        },
        containedPrimary: {
          boxShadow: customShadows.button,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: radius.md,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: radius.sm,
        },
      },
    },
  },
});

export default theme;
