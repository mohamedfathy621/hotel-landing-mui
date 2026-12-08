import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { alpha } from "@mui/material/styles";
import SectionTitle from "./SectionTitle";
import { roles } from "../content";
import { palette } from "../theme";

const tones = {
  gold: { bg: palette.gold, fg: palette.indigoDeep, text: palette.indigoDeep },
  indigo: { bg: palette.indigo, fg: palette.goldLight, text: alpha("#fff", 0.8) },
  ivory: { bg: "#fff", fg: palette.indigo, text: palette.muted },
};

export default function Roles() {
  return (
    <Box id="roles" component="section" sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">
        <SectionTitle
          overline="Access"
          title="The right door for every key"
          subtitle="Four roles, each seeing only the pages and buttons it should."
        />
        <Grid container spacing={3}>
          {roles.map((role) => {
            const tone = tones[role.tone];
            return (
              <Grid key={role.name} size={{ xs: 12, sm: 6, md: 3 }}>
                <Stack
                  spacing={1.5}
                  sx={{
                    height: "100%",
                    p: 3.5,
                    borderRadius: 4,
                    bgcolor: tone.bg,
                    border: `1px solid ${alpha(palette.gold, 0.4)}`,
                  }}
                >
                  <Typography variant="h4" sx={{ color: tone.fg }}>
                    {role.name}
                  </Typography>
                  <Typography sx={{ color: tone.text }}>{role.text}</Typography>
                </Stack>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
