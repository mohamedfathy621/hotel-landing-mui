import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { alpha } from "@mui/material/styles";
import ArrowForward from "@mui/icons-material/ArrowForward";
import { LINKEDIN_URL } from "../content";
import { palette } from "../theme";

export default function CallToAction() {
  return (
    <Box id="contact" component="section" sx={{ py: { xs: 10, md: 12 } }}>
      <Container maxWidth="md">
        <Stack
          spacing={3}
          sx={{
            alignItems: "center",
            textAlign: "center",
            p: { xs: 5, md: 8 },
            borderRadius: 6,
            color: "#fff",
            background: `linear-gradient(135deg, ${palette.indigo} 0%, ${palette.purple} 100%)`,
            border: `1px solid ${alpha(palette.gold, 0.5)}`,
            boxShadow: `0 30px 60px ${alpha(palette.indigo, 0.25)}`,
          }}
        >
          <Typography variant="overline" sx={{ color: palette.goldLight }}>
            See it for yourself
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "2.75rem" } }}>
            Welcome your next guest
          </Typography>
          <Typography sx={{ color: alpha("#fff", 0.8), maxWidth: 520 }}>
            Want to hear more about this project or work together? Connect with me on LinkedIn.
          </Typography>
          <Button size="large" variant="contained" color="secondary" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" endIcon={<ArrowForward />}>
            View LinkedIn
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
