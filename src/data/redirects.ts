import { northEvents } from "@/data/2025/events/north";
import { centralEvents } from "@/data/2025/events/central";
import { southEvents } from "@/data/2025/events/south";

const zonalEvents = {
  north: northEvents,
  central: centralEvents,
  south: southEvents,
} as const;

export const REDIRECTS: Record<string, string> = Object.values(zonalEvents)
  .flat()
  .reduce<Record<string, string>>((acc, event) => {
    if (event.shortname && event.link) {
      acc[event.shortname] = event.link;
    }
    return acc;
  }, {});
