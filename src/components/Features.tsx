import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import CheckCircle from "@mui/icons-material/CheckCircle";
import SectionTitle from "./SectionTitle";
import IconBadge from "./IconBadge";
import { features } from "../content";
import { palette } from "../theme";

export default function Features() {
  return (
    <Box id="features" component="section" sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">
        <SectionTitle
          overline="Management portal"
          title="Everything your team runs, in one portal"
          subtitle="From the front desk to the restaurant, staff work from one place, and every section only shows what their role allows."
        />
        <Grid container spacing={3}>
          {features.map((feature) => (
            <Grid key={feature.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card sx={{ height: "100%", transition: "transform .25s, box-shadow .25s", "&:hover": { transform: "translateY(-4px)" } }}>
                <CardContent sx={{ p: 3.5 }}>
                  <Stack spacing={2}>
                    <IconBadge icon={feature.icon} />
                    <Typography variant="h5" sx={{ color: palette.indigo }}>
                      {feature.title}
                    </Typography>
                    <Typography sx={{ color: "text.secondary" }}>{feature.text}</Typography>
                    <Stack spacing={1.25}>
                      {feature.points.map((point) => (
                        <Stack key={point} direction="row" spacing={1.25} sx={{ alignItems: "flex-start" }}>
                          <CheckCircle sx={{ color: palette.gold, fontSize: 18, mt: "3px" }} />
                          <Typography sx={{ fontSize: 14 }}>{point}</Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
