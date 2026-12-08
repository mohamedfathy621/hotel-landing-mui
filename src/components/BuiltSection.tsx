import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import { alpha } from "@mui/material/styles";
import SectionTitle from "./SectionTitle";
import IconBadge from "./IconBadge";
import { builtWith, techStack } from "../content";
import { palette } from "../theme";

export default function BuiltSection() {
  return (
    <Box id="built" component="section" sx={{ py: { xs: 10, md: 14 }, bgcolor: palette.sand }}>
      <Container maxWidth="lg">
        <SectionTitle
          overline="How it's built"
          title="Dependable by design"
          subtitle="A modern web app on a tested API, made to be easy to try and easy to grow."
        />
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {builtWith.map((item) => (
            <Grid key={item.title} size={{ xs: 12, sm: 6, md: 3 }}>
              <Stack spacing={2} sx={{ height: "100%", p: 3, borderRadius: 4, bgcolor: "#fff", border: `1px solid ${alpha(palette.gold, 0.3)}` }}>
                <IconBadge icon={item.icon} size={44} />
                <Typography variant="h6" sx={{ color: palette.indigo }}>
                  {item.title}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: 14 }}>{item.text}</Typography>
              </Stack>
            </Grid>
          ))}
        </Grid>
        <Stack direction="row" sx={{ flexWrap: "wrap", justifyContent: "center", gap: 1.25 }}>
          {techStack.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              sx={{ bgcolor: "#fff", color: palette.indigo, fontWeight: 600, border: `1px solid ${alpha(palette.indigo, 0.12)}` }}
            />
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
