import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import { LINKEDIN_URL, navLinks } from "../content";
import { palette } from "../theme";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: palette.indigoDeep, color: alpha("#fff", 0.75), pt: 8, pb: 4 }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: "column", md: "row" }} spacing={4} sx={{ justifyContent: "space-between", alignItems: { md: "center" } }}>
          <Stack spacing={1.5} sx={{ maxWidth: 360 }}>
            <Box component="img" src={`${import.meta.env.BASE_URL}horizontalWhite.png`} alt="MF Hotels" sx={{ height: 44, width: "fit-content" }} />
            <Typography sx={{ fontSize: 14 }}>
              The hotel management system for staff and guests: one portal, every branch.
            </Typography>
          </Stack>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 3 }}>
            {navLinks.map((link) => (
              <Link key={link.id} href={`#${link.id}`} underline="hover" sx={{ color: "inherit", "&:hover": { color: palette.goldLight } }}>
                {link.label}
              </Link>
            ))}
            <Link href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" underline="hover" sx={{ color: palette.gold, fontWeight: 600 }}>
              View LinkedIn
            </Link>
          </Stack>
        </Stack>
        <Divider sx={{ my: 4, borderColor: alpha(palette.gold, 0.2) }} />
        <Typography sx={{ fontSize: 13, textAlign: "center" }}>
          © {YEAR} MF Hotels · Hotel Management System
        </Typography>
      </Container>
    </Box>
  );
}
