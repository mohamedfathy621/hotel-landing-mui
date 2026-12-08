import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import { alpha } from "@mui/material/styles";
import ArrowForward from "@mui/icons-material/ArrowForward";
import DashboardPreview from "./DashboardPreview";
import { LINKEDIN_URL, highlights } from "../content";
import { palette } from "../theme";

export default function Hero() {
  return (
    <Box
      id="top"
      component="header"
      sx={{
        position: "relative",
        overflow: "hidden",
        color: "#fff",
        pt: { xs: 14, md: 18 },
        pb: { xs: 10, md: 14 },
        background: `radial-gradient(circle at 85% 20%, ${alpha(palette.purple, 0.55)} 0%, transparent 45%),
                     radial-gradient(circle at 10% 90%, ${alpha(palette.gold, 0.18)} 0%, transparent 40%),
                     linear-gradient(160deg, ${palette.indigoDeep} 0%, ${palette.indigo} 60%, #2A1766 100%)`,
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative" }}>
        <Grid container spacing={{ xs: 6, md: 8 }} sx={{ alignItems: "center" }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={3}>
              <Typography variant="overline" sx={{ color: palette.gold }}>
                Hotel management system
              </Typography>
              <Typography variant="h1" sx={{ fontSize: { xs: "2.6rem", md: "3.6rem" } }}>
                Every branch, every stay, every request,{" "}
                <Box component="span" sx={{ color: palette.goldLight, fontStyle: "italic" }}>
                  in one place.
                </Box>
              </Typography>
              <Typography sx={{ fontSize: "1.1rem", color: alpha("#fff", 0.78), maxWidth: 520 }}>
                A management portal for your staff and a personal portal for your guests: reservations, rooms,
                dining, activities, feedback, and room service and chat that update the moment they happen.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button size="large" variant="contained" color="secondary" href="#features" endIcon={<ArrowForward />}>
                  Explore the features
                </Button>
                <Button
                  size="large"
                  variant="outlined"
                  href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
                  sx={{ color: "#fff", borderColor: alpha("#fff", 0.4), "&:hover": { borderColor: palette.gold, color: palette.goldLight } }}
                >
                  View LinkedIn
                </Button>
              </Stack>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <DashboardPreview />
          </Grid>
        </Grid>

        <Box
          sx={{
            mt: { xs: 8, md: 10 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
            borderTop: `1px solid ${alpha(palette.gold, 0.3)}`,
            pt: 4,
            gap: 3,
          }}
        >
          {highlights.map((h) => (
            <Box key={h.label} sx={{ textAlign: "center" }}>
              <Typography sx={{ fontFamily: '"Playfair Display", serif', fontSize: { xs: "2rem", md: "2.5rem" }, color: palette.goldLight }}>
                {h.value}
              </Typography>
              <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 14 }}>{h.label}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
