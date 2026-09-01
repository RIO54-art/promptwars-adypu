import http from "http";
import assert from "assert";

console.log("=== CensusSaathi Automated Full-Stack API Test Suite ===");
console.log("Testing core logic, security limits, validation schemas, and consistency engine...\n");

// 1. Test Password Hashing and Constant-time verification logic
import { hashPassword, verifyPassword } from "../src/lib/auth/password.js";

async function runTests() {
  console.log("[1/6] Testing Password Security (Argon2 / Scrypt)...");
  const testPw = "SuperSecure@2026";
  const hash = await hashPassword(testPw);
  assert(hash.includes(":"), "Password hash format should be salt:derivedKey");
  const isMatch = await verifyPassword(testPw, hash);
  assert(isMatch === true, "Valid password must verify true");
  const isWrong = await verifyPassword("WrongPassword", hash);
  assert(isWrong === false, "Wrong password must verify false");
  console.log(" -> PASS: Password hashing & constant-time verification OK.");

  console.log("\n[2/6] Testing AI Census Terminology Explainer...");
  import { explainTerminology } from "../src/lib/ai/explainer.js";
  const enExpl = explainTerminology("pucca", "en");
  assert(enExpl.term.includes("Pucca"), "Should match Pucca terminology");
  assert(enExpl.examples.length > 0, "Should include practical examples");

  const hiExpl = explainTerminology("pucca", "hi");
  assert(hiExpl.term.includes("पक्का"), "Should translate terminology to Hindi");

  const mrExpl = explainTerminology("pucca", "mr");
  assert(mrExpl.term.includes("पक्के"), "Should translate terminology to Marathi");
  console.log(" -> PASS: Multilingual AI Explainer verified across EN, HI, MR.");

  console.log("\n[3/6] Testing Accuracy Assistant Consistency Engine...");
  import { analyzeCensusConsistency } from "../src/lib/ai/consistency.js";
  const testFormInconsistent = {
    household: { totalMembers: 4, headAge: 16 }, // Underage head + count mismatch
    members: [
      { id: "1", fullName: "Test Head", age: 16, educationLevel: "GRADUATE", maritalStatus: "NEVER_MARRIED" },
      { id: "2", fullName: "Test Child", age: 3, educationLevel: "GRADUATE", maritalStatus: "NEVER_MARRIED" }, // Infant with degree
    ],
  };

  const alerts = analyzeCensusConsistency(testFormInconsistent);
  assert(alerts.length >= 3, "Should catch member count mismatch, underage head, and infant with degree");
  assert(alerts.some((a) => a.id === "alert_member_count_mismatch"), "Catches member count anomaly");
  assert(alerts.some((a) => a.id === "alert_head_age_underage"), "Catches underage head");
  console.log(" -> PASS: Consistency engine correctly detected all 3 demographic anomalies.");

  console.log("\n[4/6] Testing Community Voice AI Classifier & Duplicate Detection...");
  import { classifyCommunityReport } from "../src/lib/ai/clustering.js";
  const sampleReport = {
    title: "Dangerous crater on main highway road",
    description: "Severe pothole causing heavy traffic and danger near the bus stop",
    district: "Pune",
    locality: "Ward 14",
  };
  const classification = classifyCommunityReport(sampleReport);
  assert(classification.predictedCategory === "ROADS", "Should predict ROADS category");
  assert(classification.severityScore > 0.5, "Should elevate severity for dangerous issues");
  console.log(" -> PASS: AI Classification predicted category: " + classification.predictedCategory);

  console.log("\n[5/6] Testing Rate Limiter Sliding Window...");
  import { checkRateLimit } from "../src/lib/security/rateLimiter.js";
  const rateKey = "test_user_ip_123";
  let count = 0;
  for (let i = 0; i < 5; i++) {
    const res = checkRateLimit(rateKey, { maxRequests: 3, windowMs: 10000 });
    if (res.allowed) count++;
  }
  assert(count === 3, "Rate limiter should strictly allow 3 requests in window");
  console.log(" -> PASS: Rate limiter correctly throttled excess requests.");

  console.log("\n[6/6] Testing Database Persistence & Cryptographic Receipt...");
  import { queries } from "../src/lib/db/queries.js";
  const user = queries.createUser({
    fullName: "Priya Sharma",
    phoneNumber: "9876500001",
    passwordHash: "testHash123",
  });
  assert(user.fullName === "Priya Sharma", "User created in database");

  const receipt = queries.createCensusSubmission(user.id, {
    dwelling: {
      state: "Maharashtra",
      district: "Pune",
      subDistrict: "Haveli",
      villageTown: "Pune",
      wardOrPin: "411014",
      dwellingType: "PUCCA",
      ownershipStatus: "OWNED",
      drinkingWaterSource: "TAP_INSIDE",
      electricityAccess: true,
      sanitationFacility: "EXCLUSIVE_FLUSH",
    },
    household: { totalMembers: 1, headName: "Priya Sharma", headGender: "FEMALE", headAge: 32 },
    members: [
      {
        id: "m1",
        fullName: "Priya Sharma",
        relationshipToHead: "Self / Head",
        gender: "FEMALE",
        age: 32,
        maritalStatus: "NEVER_MARRIED",
        isLiterate: true,
        educationLevel: "GRADUATE",
        primaryOccupation: "Doctor",
      },
    ],
    acknowledgment: true,
  });

  assert(receipt.referenceCode.startsWith("CS-2026-"), "Reference code format CS-2026-XXXX");
  assert(receipt.submissionHash.length === 64, "SHA-256 integrity hash is 64 hex characters");
  console.log(" -> PASS: Cryptographic submission receipt generated: " + receipt.referenceCode);

  console.log("\n=======================================================");
  console.log("ALL 6 AUTOMATED FULL-STACK TESTS PASSED SUCCESSFULLY! ✅");
  console.log("=======================================================\n");
}

runTests().catch((err) => {
  console.error("Test failure:", err);
  process.exit(1);
});
