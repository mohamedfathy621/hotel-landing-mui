import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import { alpha } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { LINKEDIN_URL, navLinks } from "../content";
import { palette } from "../theme";

/** Transparent over the hero, solid indigo once the page scrolls. Drawer on small screens. */
export default function Header() {
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 40 });
  const [open, setOpen] = useState(false);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: scrolled ? alpha(palette.indigoDeep, 0.96) : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: `1px solid ${scrolled ? alpha(palette.gold, 0.25) : "transparent"}`,
        transition: "all .3s ease",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 76 }, gap: 2 }}>
          <Box component="a" href="#top" sx={{ display: "flex", alignItems: "center" }}>
            <Box component="img" src={`${import.meta.env.BASE_URL}horizontalWhite.png`} alt="MF Hotels" sx={{ height: { xs: 34, md: 40 } }} />
          </Box>
          <Box sx={{ flex: 1 }} />
          <Box component="nav" sx={{ display: { xs: "none", md: "flex" }, gap: 0.5 }}>
            {navLinks.map((link) => (
              <Button key={link.id} href={`#${link.id}`} sx={{ color: "rgba(255,255,255,0.85)", "&:hover": { color: palette.goldLight } }}>
                {link.label}
              </Button>
            ))}
          </Box>
          <Button variant="contained" color="secondary" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
            View LinkedIn
          </Button>
          <IconButton onClick={() => setOpen(true)} sx={{ display: { md: "none" }, color: "#fff" }} aria-label="Open menu">
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: 280, bgcolor: palette.indigoDeep, color: "#fff" } } }}>
        <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
          <IconButton onClick={() => setOpen(false)} sx={{ color: "#fff" }} aria-label="Close menu">
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          {navLinks.map((link) => (
            <ListItemButton key={link.id} component="a" href={`#${link.id}`} onClick={() => setOpen(false)}>
              <ListItemText primary={link.label} />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ p: 2 }}>
          <Button fullWidth variant="contained" color="secondary" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            View LinkedIn
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
