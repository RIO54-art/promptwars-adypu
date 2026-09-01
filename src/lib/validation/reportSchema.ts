import { z } from "zod";

export const CommunityReportSchema = z.object({
  category: z.enum(["ROADS", "WATER", "SANITATION", "STREETLIGHTS", "POWER", "INFRASTRUCTURE"]),
  title: z.string().min(5, "Title must be at least 5 characters").max(120),
  description: z.string().min(15, "Description must be at least 15 characters").max(1000),
  state: z.string().min(2, "State is required").max(100),
  district: z.string().min(2, "District is required").max(100),
  locality: z.string().min(2, "Locality / Landmark is required").max(200),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  imageUrl: z.string().url("Invalid image URL").optional().or(z.literal("")),
});

export type CommunityReportInput = z.infer<typeof CommunityReportSchema>;
