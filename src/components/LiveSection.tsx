import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { alpha } from "@mui/material/styles";
import SectionTitle from "./SectionTitle";
import IconBadge from "./IconBadge";
import { liveFeatures } from "../content";
import { palette } from "../theme";

export default function LiveSection() {
  return (
    <Box
      id="live"
      component="section"
      sx={{
        py: { xs: 10, md: 14 },
        color: "#fff",
        background: `linear-gradient(135deg, ${palette.indigoDeep} 0%, ${palette.indigo} 100%)`,
      }}
    >
      <Container maxWidth="lg">
        <SectionTitle
          light
          overline="Real time"
          title="It happens, everyone sees it"
          subtitle="Requests, messages and announcements appear instantly, with no refreshing."
        />
        <Grid container spacing={3}>
          {liveFeatures.map((item) => (
            <Grid key={item.title} size={{ xs: 12, sm: 6 }}>
              <Stack
                direction="row"
                spacing={2.5}
                sx={{
                  p: 3.5,
                  height: "100%",
                  borderRadius: 4,
                  bgcolor: alpha("#fff", 0.05),
                  border: `1px solid ${alpha(palette.gold, 0.25)}`,
                }}
              >
                <IconBadge icon={item.icon} variant="light" />
                <Stack spacing={1}>
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography sx={{ color: alpha("#fff", 0.75) }}>{item.text}</Typography>
                </Stack>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
