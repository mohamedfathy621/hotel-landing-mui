import { alpha, createTheme } from "@mui/material/styles";

/** Hotel palette: deep indigo (the product's brand), champagne gold (the MF logo), warm ivory. */
export const palette = {
  indigo: "#1E104E",
  indigoDeep: "#140A36",
  purple: "#450693",
  gold: "#C5A46D",
  goldLight: "#E3CFA4",
  ivory: "#FAF7F2",
  sand: "#F1EBE0",
  ink: "#2B2540",
  muted: "#6B6580",
};

const theme = createTheme({
  palette: {
    primary: { main: palette.indigo, dark: palette.indigoDeep, contrastText: "#fff" },
    secondary: { main: palette.gold, light: palette.goldLight, contrastText: palette.indigoDeep },
    background: { default: palette.ivory, paper: "#FFFFFF" },
    text: { primary: palette.ink, secondary: palette.muted },
    divider: alpha(palette.indigo, 0.1),
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: '"Poppins", "Helvetica", "Arial", sans-serif',
    h1: { fontFamily: '"Playfair Display", serif', fontWeight: 600, lineHeight: 1.1 },
    h2: { fontFamily: '"Playfair Display", serif', fontWeight: 600, lineHeight: 1.15 },
    h3: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h4: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    overline: { fontWeight: 600, letterSpacing: "0.2em" },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingInline: 22, paddingBlock: 10 } },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          border: `1px solid ${alpha(palette.indigo, 0.08)}`,
          boxShadow: `0 10px 30px ${alpha(palette.indigo, 0.06)}`,
        },
      },
    },
  },
});

export default theme;
