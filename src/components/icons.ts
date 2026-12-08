import type { SvgIconComponent } from "@mui/icons-material";
import Hotel from "@mui/icons-material/Hotel";
import RoomService from "@mui/icons-material/RoomService";
import LocalDining from "@mui/icons-material/LocalDining";
import Assignment from "@mui/icons-material/Assignment";
import SpaceDashboard from "@mui/icons-material/SpaceDashboard";
import AdminPanelSettings from "@mui/icons-material/AdminPanelSettings";
import VpnKey from "@mui/icons-material/VpnKey";
import NotificationsActive from "@mui/icons-material/NotificationsActive";
import Forum from "@mui/icons-material/Forum";
import RestaurantMenu from "@mui/icons-material/RestaurantMenu";
import Map from "@mui/icons-material/Map";
import Star from "@mui/icons-material/Star";
import Campaign from "@mui/icons-material/Campaign";
import Shield from "@mui/icons-material/Shield";
import PlayCircleOutlined from "@mui/icons-material/PlayCircleOutlined";
import Verified from "@mui/icons-material/Verified";
import Hub from "@mui/icons-material/Hub";
import Smartphone from "@mui/icons-material/Smartphone";
import type { IconKey } from "../content";

export const icons: Record<IconKey, SvgIconComponent> = {
  desk: Hotel,
  service: RoomService,
  dining: LocalDining,
  forms: Assignment,
  dashboard: SpaceDashboard,
  admin: AdminPanelSettings,
  key: VpnKey,
  bell: NotificationsActive,
  chat: Forum,
  restaurant: RestaurantMenu,
  map: Map,
  star: Star,
  broadcast: Campaign,
  shield: Shield,
  demo: PlayCircleOutlined,
  tested: Verified,
  gateway: Hub,
  mobile: Smartphone,
};
