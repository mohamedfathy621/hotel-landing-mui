import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { palette } from "../theme";

interface SectionTitleProps {
  overline: string;
  title: string;
  subtitle?: string;
  /** For indigo sections. */
  light?: boolean;
}

/** Centered overline + serif title + gold rule + subtitle. */
export default function SectionTitle({ overline, title, subtitle, light = false }: SectionTitleProps) {
  return (
    <Stack spacing={2} sx={{ alignItems: "center", textAlign: "center", mb: { xs: 5, md: 7 }, maxWidth: 720, mx: "auto" }}>
      <Typography variant="overline" sx={{ color: palette.gold }}>
        {overline}
      </Typography>
      <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "2.75rem" }, color: light ? "#fff" : palette.indigo }}>
        {title}
      </Typography>
      <Box sx={{ width: 64, height: 2, bgcolor: palette.gold }} />
      {subtitle && (
        <Typography sx={{ color: light ? "rgba(255,255,255,0.75)" : "text.secondary", fontSize: "1.05rem" }}>
          {subtitle}
        </Typography>
      )}
    </Stack>
  );
}
