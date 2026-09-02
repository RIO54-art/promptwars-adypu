import { z } from "zod";
import { isValidStateAndCity } from "@/data/indiaLocations";

export const DwellingSchema = z
  .object({
    state: z.string().min(2, "State is required").max(100),
    district: z.string().min(2, "City/District is required").max(100),
    subDistrict: z.string().min(2, "Tehsil / Sub-District is required").max(100),
    villageTown: z.string().min(2, "Village or Town is required").max(100),
    wardOrPin: z.string().min(3, "Ward number or 6-digit PIN code is required").max(20),
    dwellingType: z.enum(["PUCCA", "SEMI_PUCCA", "KUTCHA"]),
    ownershipStatus: z.enum(["OWNED", "RENTED", "OTHER"]),
    drinkingWaterSource: z.enum(["TAP_INSIDE", "WELL", "HANDPUMP", "OTHER"]),
    electricityAccess: z.boolean(),
    sanitationFacility: z.enum(["EXCLUSIVE_FLUSH", "SHARED", "NONE"]),
  })
  .refine(
    (data) => {
      // Validate state and city combination server-side
      return isValidStateAndCity(data.state, data.district);
    },
    {
      message: "The selected city does not belong to the selected State/UT",
      path: ["district"],
    }
  );

export const HouseholdMemberSchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(2, "Full name must be at least 2 characters").max(100),
  relationshipToHead: z.string().min(1, "Relationship to head is required"),
  gender: z.enum(["MALE", "FEMALE", "TRANSGENDER", "OTHER"]),
  age: z.number().int().min(0, "Age cannot be negative").max(125, "Please verify age"),
  maritalStatus: z.enum(["NEVER_MARRIED", "MARRIED", "WIDOWED", "DIVORCED"]),
  isLiterate: z.boolean(),
  educationLevel: z.enum(["NONE", "PRIMARY", "SECONDARY", "GRADUATE", "POSTGRADUATE"]),
  primaryOccupation: z.string().min(2, "Occupation is required").max(100),
});

export const HouseholdInfoSchema = z.object({
  totalMembers: z.number().int().min(1, "Household must have at least 1 member").max(30),
  headName: z.string().min(2, "Head of household name is required").max(100),
  headGender: z.enum(["MALE", "FEMALE", "TRANSGENDER", "OTHER"]),
  headAge: z.number().int().min(18, "Head of household must be at least 18 years old").max(125),
});

export const CensusSubmissionSchema = z.object({
  dwelling: DwellingSchema,
  household: HouseholdInfoSchema,
  members: z.array(HouseholdMemberSchema).min(1, "At least 1 member must be provided"),
  acknowledgment: z.literal(true, {
    errorMap: () => ({ message: "You must acknowledge the data privacy declaration" }),
  }),
});

export type CensusSubmissionInput = z.infer<typeof CensusSubmissionSchema>;
