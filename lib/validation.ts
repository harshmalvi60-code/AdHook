import { z } from "zod";

export const NICHE_VALUES = [
  "skincare",
  "fashion",
  "fitness",
  "jewelry",
  "gadgets",
  "beauty",
  "wellness",
  "home_decor",
] as const;

export const GeneratorInputSchema = z.object({
  brand: z.string().min(1, "Brand name is required").max(80),
  product: z.string().min(1, "Product is required").max(120),
  niche: z.enum(NICHE_VALUES),
  audience: z.string().min(2, "Tell us who you sell to").max(160),
  country: z.string().min(2).max(60),
});

export const LeadInputSchema = z.object({
  name: z.string().min(1, "Name is required").max(80),
  email: z.string().email("That doesn't look like a valid email"),
  whatsapp: z
    .string()
    .min(7, "WhatsApp number looks too short")
    .max(20, "WhatsApp number looks too long")
    .regex(/^[+\d\s\-()]+$/, "Use only digits, spaces, +, -, or ()"),
  website: z
    .string()
    .min(3, "Website is required")
    .max(200)
    .transform((v) => (v.startsWith("http") ? v : `https://${v}`)),
  generatorInput: GeneratorInputSchema,
});

export type GeneratorInputT = z.infer<typeof GeneratorInputSchema>;
export type LeadInputT = z.infer<typeof LeadInputSchema>;
