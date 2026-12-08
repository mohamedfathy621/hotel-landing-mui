import Box from "@mui/material/Box";
import { alpha } from "@mui/material/styles";
import { icons } from "./icons";
import type { IconKey } from "../content";
import { palette } from "../theme";

interface IconBadgeProps {
  icon: IconKey;
  /** "light" for indigo backgrounds. */
  variant?: "dark" | "light";
  size?: number;
}

/** Round icon tile used by every card. */
export default function IconBadge({ icon, variant = "dark", size = 48 }: IconBadgeProps) {
  const Icon = icons[icon];
  return (
    <Box
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        bgcolor: variant === "dark" ? alpha(palette.gold, 0.16) : alpha(palette.gold, 0.18),
        color: variant === "dark" ? palette.indigo : palette.goldLight,
        border: `1px solid ${alpha(palette.gold, 0.45)}`,
      }}
    >
      <Icon sx={{ fontSize: size * 0.5 }} />
    </Box>
  );
}
