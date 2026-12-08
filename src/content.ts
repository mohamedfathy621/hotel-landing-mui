/** All landing-page copy in one place. */

/** Where "Open the portal" points (set VITE_APP_URL for production). */
export const APP_URL = import.meta.env.VITE_APP_URL ?? "http://localhost:5173";

export const navLinks = [
  { id: "features", label: "Features" },
  { id: "guests", label: "Guest portal" },
  { id: "live", label: "Live" },
  { id: "roles", label: "Roles" },
  { id: "built", label: "How it's built" },
];

export const highlights = [
  { value: "17", label: "staff screens" },
  { value: "6", label: "guest screens" },
  { value: "4", label: "access roles" },
  { value: "Live", label: "requests & chat" },
];

export type IconKey =
  | "desk" | "service" | "dining" | "forms" | "dashboard" | "admin"
  | "key" | "bell" | "chat" | "restaurant" | "map" | "star"
  | "broadcast" | "shield" | "demo" | "tested" | "gateway" | "mobile";

export const features: { icon: IconKey; title: string; text: string; points: string[] }[] = [
  {
    icon: "desk",
    title: "Front desk",
    text: "Reservations, clients, rooms and branches in one flow.",
    points: [
      "Book an existing client or register a new one in the same form",
      "Only free rooms are offered; discounts per stay",
      "Upcoming / in progress / ended at a glance",
    ],
  },
  {
    icon: "service",
    title: "Guest services",
    text: "Answer guests the moment they ask.",
    points: [
      "Room-service requests arrive instantly with room and branch",
      "Resolve with a note; the guest is notified right away",
      "Chat with one or many guests in real time",
    ],
  },
  {
    icon: "dining",
    title: "Activities & dining",
    text: "Everything guests enjoy beyond the room.",
    points: [
      "Activity bookings priced automatically (price × persons)",
      "Restaurants, menus and orders with live totals",
      "Nearby attractions for every branch",
    ],
  },
  {
    icon: "forms",
    title: "Forms & feedback",
    text: "Collect what matters, in your own words.",
    points: [
      "Build forms from text, number and choice questions",
      "PR, staff-review and branch-review forms built in",
      "Read every answer by form or by reservation",
    ],
  },
  {
    icon: "dashboard",
    title: "Live dashboard",
    text: "The state of the hotel, updated as it changes.",
    points: [
      "Pending requests, available rooms, reservations, clients",
      "Shortcuts to every section your role can open",
      "Buffet-open announcements to all guests or one branch",
    ],
  },
  {
    icon: "admin",
    title: "Administration",
    text: "The right access for every team member.",
    points: [
      "Register staff accounts with a role",
      "Activate or deactivate access instantly",
      "Every page and button respects the user's role",
    ],
  },
];

export const guestJourney: { icon: IconKey; title: string; text: string }[] = [
  { icon: "key", title: "Activate", text: "The guest receives an email with a 6-digit code, picks a password, and their account lasts exactly as long as the stay." },
  { icon: "bell", title: "Room service", text: "Ask for anything during the stay and follow each request's status live." },
  { icon: "chat", title: "Chat with staff", text: "A direct line to the hotel team, in real time." },
  { icon: "restaurant", title: "Dine", text: "Browse every restaurant and its menu with prices." },
  { icon: "map", title: "Explore", text: "Discover attractions near the branch, with location and distance." },
  { icon: "star", title: "Share feedback", text: "Fill in the PR, staff and branch reviews, once per stay." },
];

export const liveFeatures: { icon: IconKey; title: string; text: string }[] = [
  { icon: "bell", title: "Room service, instantly", text: "A guest asks; every staff screen shows it in the same second. Resolve it and the guest sees it at once." },
  { icon: "chat", title: "Real-time chat", text: "Staff and guests message each other without refreshing, with a pop-up for new messages." },
  { icon: "broadcast", title: "Announcements", text: "\"The buffet is open!\" reaches every connected guest, or only those staying at one branch." },
  { icon: "shield", title: "Stays signed in", text: "Sessions renew quietly in the background; people are only signed out when their access ends." },
];

export const roles = [
  { name: "Admin", tone: "gold", text: "Everything, including staff accounts and access." },
  { name: "Manager", tone: "indigo", text: "The whole portal; creates and removes branches, rooms, activities, restaurants and forms." },
  { name: "Staff", tone: "indigo", text: "Daily operations: reservations, clients, bookings, orders, room service and chats." },
  { name: "Guest", tone: "ivory", text: "A personal portal for the length of their stay, nothing more." },
] as const;

export const builtWith: { icon: IconKey; title: string; text: string }[] = [
  { icon: "demo", title: "Demo mode", text: "Runs entirely on built-in sample data, so you can try every screen with no server at all." },
  { icon: "gateway", title: "One request gateway", text: "Every call to the server goes through a single injected transport, with a demo and a real implementation per feature." },
  { icon: "tested", title: "Tested end to end", text: "Unit tests for every service and business rule, plus a smoke test against the live API." },
  { icon: "mobile", title: "Works on phones", text: "Responsive pages, with a slide-out menu on small screens." },
];

export const techStack = [
  "React 19", "TypeScript", "Tailwind CSS", "Redux Toolkit", "React Router", "Socket.IO",
  "Node.js", "Express", "Prisma", "JWT", "Vitest",
];
