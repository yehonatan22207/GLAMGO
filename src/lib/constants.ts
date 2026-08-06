import type { ServiceCategory } from "@/types";
import {
  Scissors,
  Sparkles,
  Palette,
  Eye,
  Wand2,
  HandHeart,
  Gem,
} from "lucide-react";

export const CATEGORIES: {
  id: ServiceCategory;
  label: { en: string; he: string };
  icon: typeof Scissors;
}[] = [
  { id: "hair", label: { en: "Hair", he: "שיער" }, icon: Scissors },
  { id: "nails", label: { en: "Nails", he: "ציפורניים" }, icon: Sparkles },
  { id: "makeup", label: { en: "Makeup", he: "איפור" }, icon: Palette },
  { id: "brows", label: { en: "Brows", he: "גבות" }, icon: Eye },
  { id: "lashes", label: { en: "Lashes", he: "ריסים" }, icon: Wand2 },
  { id: "massage", label: { en: "Massage", he: "עיסוי" }, icon: HandHeart },
  { id: "bridal", label: { en: "Bridal", he: "כלות" }, icon: Gem },
];

export const APP_NAME = "GLAMGO";

export const BRAND_TAGLINE = {
  en: "Beauty, delivered to your door.",
  he: "יופי, מגיע עד הדלת שלך.",
};

export const BOOKING_STATUS_LABEL: Record<string, { en: string; he: string }> = {
  pending: { en: "Pending", he: "ממתין" },
  accepted: { en: "Accepted", he: "אושר" },
  on_the_way: { en: "On the way", he: "בדרך" },
  arrived: { en: "Arrived", he: "הגיע/ה" },
  completed: { en: "Completed", he: "הושלם" },
  cancelled: { en: "Cancelled", he: "בוטל" },
  rejected: { en: "Rejected", he: "נדחה" },
};

export const CITIES = [
  "Tel Aviv",
  "Jerusalem",
  "Haifa",
  "Netanya",
  "Herzliya",
  "Ra'anana",
];
