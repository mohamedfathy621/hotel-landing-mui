import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import { alpha } from "@mui/material/styles";
import NotificationsActive from "@mui/icons-material/NotificationsActive";
import { palette } from "../theme";

const stats = [
  { label: "Pending room service", value: "3" },
  { label: "Available rooms", value: "42" },
  { label: "Reservations", value: "128" },
  { label: "Clients", value: "96" },
];

const requests = [
  { guest: "Ali Hassan", room: "201", text: "Two extra towels, please", status: "Pending" },
  { guest: "Sara Adel", room: "102", text: "Late checkout on Friday?", status: "Resolved" },
];

/** A stylised, static preview of the staff dashboard for the hero. */
export default function DashboardPreview() {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 3 },
        borderRadius: 4,
        bgcolor: alpha("#fff", 0.97),
        boxShadow: `0 30px 80px ${alpha("#000", 0.35)}`,
        border: `1px solid ${alpha(palette.gold, 0.4)}`,
        transform: { md: "perspective(1400px) rotateY(-6deg) rotateX(2deg)" },
      }}
    >
      <Stack direction="row" sx={{ alignItems: "center", mb: 2 }}>
        <Typography sx={{ fontWeight: 600, color: palette.indigo, flex: 1 }}>Welcome back, Administrator</Typography>
        <Chip size="small" label="Live" sx={{ bgcolor: alpha("#10B981", 0.15), color: "#047857", fontWeight: 600 }} />
      </Stack>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5, mb: 2 }}>
        {stats.map((s) => (
          <Box key={s.label} sx={{ p: 1.5, borderRadius: 2, border: `1px solid ${alpha(palette.indigo, 0.1)}` }}>
            <Typography sx={{ fontSize: 11, color: "text.secondary" }}>{s.label}</Typography>
            <Typography sx={{ fontSize: 24, fontWeight: 700, color: palette.indigo }}>{s.value}</Typography>
          </Box>
        ))}
      </Box>
      <Stack spacing={1}>
        {requests.map((r) => (
          <Stack
            key={r.guest}
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", p: 1.25, borderRadius: 2, bgcolor: alpha(palette.indigo, 0.04) }}
          >
            <NotificationsActive sx={{ color: palette.gold, fontSize: 20 }} />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography noWrap sx={{ fontSize: 13, fontWeight: 600 }}>
                {r.guest} · Room {r.room}
              </Typography>
              <Typography noWrap sx={{ fontSize: 12, color: "text.secondary" }}>
                {r.text}
              </Typography>
            </Box>
            <Chip
              size="small"
              label={r.status}
              sx={
                r.status === "Pending"
                  ? { bgcolor: alpha("#F59E0B", 0.15), color: "#B45309", fontWeight: 600 }
                  : { bgcolor: alpha("#10B981", 0.15), color: "#047857", fontWeight: 600 }
              }
            />
          </Stack>
        ))}
      </Stack>
    </Paper>
  );
}
