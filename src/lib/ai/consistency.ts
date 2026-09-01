import { CensusFormData, ConsistencyAlert } from "@/types/census";

export function analyzeCensusConsistency(formData: Partial<CensusFormData>): ConsistencyAlert[] {
  const alerts: ConsistencyAlert[] = [];

  const household = formData.household;
  const members = formData.members || [];

  // Check 1: Household size declared vs member count listed
  if (household?.totalMembers !== undefined && members.length > 0) {
    if (household.totalMembers !== members.length) {
      alerts.push({
        id: "alert_member_count_mismatch",
        field: "household.totalMembers",
        severity: "WARNING",
        message: {
          en: `Please review: You declared a household size of ${household.totalMembers}, but currently have ${members.length} member(s) listed in the roster.`,
          hi: `कृपया समीक्षा करें: आपने परिवार के सदस्यों की संख्या ${household.totalMembers} बताई है, लेकिन सूची में ${members.length} सदस्य दर्ज हैं।`,
          mr: `कृपया पडताळणी करा: आपण कुटुंबातील सदस्यांची संख्या ${household.totalMembers} सांगितली आहे, परंतु यादीमध्ये ${members.length} सदस्य जोडलेले आहेत.`,
        },
        suggestedAction: "Adjust the total count or add/remove member cards to match.",
      });
    }
  }

  // Check 2: Head of Household Age
  if (household?.headAge !== undefined && household.headAge < 18) {
    alerts.push({
      id: "alert_head_age_underage",
      field: "household.headAge",
      severity: "WARNING",
      message: {
        en: `Please verify: The Head of Household age is listed as ${household.headAge} years. In census guidelines, the head is typically an adult (18+).`,
        hi: `कृपया पुष्टि करें: परिवार के मुखिया की आयु ${household.headAge} वर्ष दर्ज है। जनगणना नियमानुसार मुखिया सामान्यतः वयस्क (18+) होता है।`,
        mr: `कृपया खात्री करा: कुटुंब प्रमुखाचे वय ${household.headAge} वर्षे नोंदवले आहे. नियमानुसार कुटुंब प्रमुख साधारणतः १८ वर्षांवरील प्रौढ व्यक्ती असते.`,
      },
    });
  }

  // Check 3: Member Age vs. Education Anomalies
  members.forEach((member, index) => {
    const memberNum = index + 1;

    if (member.age < 5 && (member.educationLevel === "SECONDARY" || member.educationLevel === "GRADUATE" || member.educationLevel === "POSTGRADUATE")) {
      alerts.push({
        id: `alert_member_${index}_age_education`,
        field: `members[${index}].educationLevel`,
        severity: "WARNING",
        message: {
          en: `Please check Member #${memberNum} (${member.fullName || "Unnamed"}): Age is ${member.age}, but educational level is marked as '${member.educationLevel}'.`,
          hi: `कृपया सदस्य क्रमांक #${memberNum} (${member.fullName || "अनाम"}) की जांच करें: आयु ${member.age} वर्ष है, परंतु शिक्षा स्तर '${member.educationLevel}' चुना गया है।`,
          mr: `कृपया सदस्य क्रमांक #${memberNum} (${member.fullName || "अनामित"}) तपासा: वय ${member.age} वर्षे आहे, परंतु शिक्षण पातळी '${member.educationLevel}' निवडली आहे.`,
        },
        suggestedAction: "For children under 5, 'No formal schooling' or 'Primary' is customary.",
      });
    }

    // Check 4: Age < 18 Married anomaly check
    if (member.age < 18 && (member.maritalStatus === "MARRIED" || member.maritalStatus === "WIDOWED" || member.maritalStatus === "DIVORCED")) {
      alerts.push({
        id: `alert_member_${index}_age_marriage`,
        field: `members[${index}].maritalStatus`,
        severity: "INFO",
        message: {
          en: `Please confirm Member #${memberNum} (${member.fullName || "Unnamed"}): Age is listed as ${member.age} with marital status '${member.maritalStatus}'.`,
          hi: `कृपया सदस्य क्रमांक #${memberNum} (${member.fullName || "अनाम"}) की पुष्टि करें: आयु ${member.age} वर्ष और वैवाहिक स्थिति '${member.maritalStatus}' दर्ज है।`,
          mr: `कृपया सदस्य क्रमांक #${memberNum} (${member.fullName || "अनामित"}) ची खात्री करा: वय ${member.age} वर्षे आणि वैवाहिक स्थिती '${member.maritalStatus}' नोंदवली आहे.`,
        },
      });
    }
  });

  return alerts;
}
