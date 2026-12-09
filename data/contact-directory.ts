import { z } from "zod";
import { labs } from "./labs";
import { siteConfig } from "./site";

const heading = z.string().trim().min(1).max(160);
const description = z.string().trim().max(800);
const section = z.object({ eyebrow: heading, title: heading, description });
const group = section.extend({ badge: heading });

export const contactDirectorySchema = z.object({
  page: section,
  lab: group,
  service: group,
  cards: z.array(z.object({
    id: z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
    name: heading,
    districtName: z.string().trim().max(160),
    type: z.enum(["lab", "service"]),
    tagline: description,
    address: description,
    hours: z.string().trim().max(200),
    phone: z.string().trim().regex(/^\+?[\d ()-]{7,25}$/).refine(
      value => /^\d{7,15}$/.test(value.replace(/\D/g, "")), "Enter a valid phone number."
    ),
    email: z.string().trim().max(254).email(),
  })).min(1, "Keep at least one contact card.").refine(
    cards => new Set(cards.map(card => card.id)).size === cards.length,
    "Each card must have a unique ID."
  ),
});
export type ContactDirectory = z.infer<typeof contactDirectorySchema>;
export type ContactCard = ContactDirectory["cards"][number];

export const defaultDirectory: ContactDirectory = {
  page: {
    eyebrow: "Network Directory", title: "Contact Us",
    description: "Call the main lab in Ahilyanagar or choose your nearest branch or regional service desk below.",
  },
  lab: {
    eyebrow: "Precision Facilities", title: "In-House Digital Precision Labs", badge: "Digital Lab",
    description: "Direct mobile and email contact for CAD/CAM milling, 3D printing, and prosthetics fabrication facilities.",
  },
  service: {
    eyebrow: "Regional Network", title: "Regional Clinical Service Areas", badge: "Service Hub",
    description: "Dedicated regional service desks coordinating doctor intake, scheduled pickups, and delivery across Maharashtra.",
  },
  cards: labs.map(({ id, name, districtName, type, tagline, phone, email, address, hours }) => ({
    id, name, districtName: districtName ?? "", type, tagline, phone, email: email || siteConfig.email, address, hours,
  })),
};
