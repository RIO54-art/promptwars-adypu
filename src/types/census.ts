export type DwellingType = "PUCCA" | "SEMI_PUCCA" | "KUTCHA";
export type OwnershipStatus = "OWNED" | "RENTED" | "OTHER";
export type WaterSource = "TAP_INSIDE" | "WELL" | "HANDPUMP" | "OTHER";
export type SanitationFacility = "EXCLUSIVE_FLUSH" | "SHARED" | "NONE";

export interface DwellingInfo {
  state: string;
  district: string;
  subDistrict: string;
  villageTown: string;
  wardOrPin: string;
  dwellingType: DwellingType;
  ownershipStatus: OwnershipStatus;
  drinkingWaterSource: WaterSource;
  electricityAccess: boolean;
  sanitationFacility: SanitationFacility;
}

export type Gender = "MALE" | "FEMALE" | "TRANSGENDER" | "OTHER";
export type MaritalStatus = "NEVER_MARRIED" | "MARRIED" | "WIDOWED" | "DIVORCED";
export type EducationLevel = "NONE" | "PRIMARY" | "SECONDARY" | "GRADUATE" | "POSTGRADUATE";

export interface HouseholdMember {
  id: string;
  fullName: string;
  relationshipToHead: string;
  gender: Gender;
  age: number;
  maritalStatus: MaritalStatus;
  isLiterate: boolean;
  educationLevel: EducationLevel;
  primaryOccupation: string;
}

export interface HouseholdInfo {
  totalMembers: number;
  headName: string;
  headGender: Gender;
  headAge: number;
}

export interface CensusFormData {
  dwelling: DwellingInfo;
  household: HouseholdInfo;
  members: HouseholdMember[];
  acknowledgment: boolean;
}

export interface ConsistencyAlert {
  id: string;
  field: string;
  message: {
    en: string;
    hi: string;
    mr: string;
  };
  severity: "INFO" | "WARNING" | "CRITICAL";
  suggestedAction?: string;
}

export interface SubmissionReceipt {
  id: string;
  referenceCode: string;
  submissionHash: string;
  timestamp: string;
  state: string;
  district: string;
  totalMembers: number;
}
