import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { alpha } from "@mui/material/styles";
import SectionTitle from "./SectionTitle";
import IconBadge from "./IconBadge";
import { guestJourney } from "../content";
import { palette } from "../theme";

export default function GuestJourney() {
  return (
    <Box id="guests" component="section" sx={{ py: { xs: 10, md: 14 }, bgcolor: palette.sand }}>
      <Container maxWidth="lg">
        <SectionTitle
          overline="Guest portal"
          title="A personal concierge for every stay"
          subtitle="Each guest gets a private portal that opens with their invitation and closes when they check out."
        />
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {guestJourney.map((step, index) => (
            <Grid key={step.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Stack
                spacing={2}
                sx={{
                  height: "100%",
                  p: 3.5,
                  borderRadius: 4,
                  bgcolor: "#fff",
                  position: "relative",
                  border: `1px solid ${alpha(palette.gold, 0.3)}`,
                }}
              >
                <Typography
                  sx={{
                    position: "absolute",
                    top: 16,
                    right: 24,
                    fontFamily: '"Playfair Display", serif',
                    fontSize: "2.5rem",
                    color: alpha(palette.gold, 0.35),
                    lineHeight: 1,
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </Typography>
                <IconBadge icon={step.icon} />
                <Typography variant="h5" sx={{ color: palette.indigo }}>
                  {step.title}
                </Typography>
                <Typography sx={{ color: "text.secondary" }}>{step.text}</Typography>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
