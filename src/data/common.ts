import { Stat } from "@/lib/types";

export const navLinks = [
  { name: "Zones", path: "/zones" },
  { name: "Events", path: "/events" },
  { name: "Leaderboard", path: "/leaderboard" },
];

export const stats: Stat[] = [
  { value: 3, label: "Zones" },
  { value: 20, label: "Events", suffix: "+" },
  { value: 30, label: "Colleges", suffix: "+" },
];

export const concepts = [
  {
    number: "01",
    title: "ILLUMINATION",
    description:
      "Christmas expressed through light and spirit—hope glowing across campuses, igniting creativity and celebration.",
  },
  {
    number: "02",
    title: "CONVERGENCE",
    description:
      "Three zones, one celebration. North, Central, and South Kerala unite through culture, competition, and shared joy.",
  },
  {
    number: "03",
    title: "RESONANCE",
    description:
      "Ideas, talents, and stories echo beyond stages—leaving a lasting impact across every zone of Illuminate.",
  },
];

export const links = [
  { name: "Zones", path: "/zones" },
  { name: "Events", path: "/events" },
  { name: "Results", path: "/leaderboard" },
];

export const socials = [
  { name: "Instagram", url: "https://instagram.com/mulearn.official/" },
  { name: "YouTube", url: "https://youtube.com/c/mulearn" },
  { name: "Facebook", url: "http://facebook.com/gtechmulearn" },
];
