import anicca from "./index.js";

console.log("==========================================");
console.log("       🌟 anicca.JS FULL TEST SUITE       ");
console.log("==========================================");

// 1. Parsing & Formatting
console.log("\n[1. Parsing & Formatting]");
const now = anicca();
console.log("Default Format:  ", now.format());
console.log("Custom Format:   ", now.format("dddd, MMMM D, YYYY - HH:mm:ss A"));
console.log("Timezone (Yangon):", anicca("Asia/Yangon").format("HH:mm:ss"));

// 2. Manipulation (Immutable)
console.log("\n[2. Manipulation]");
const original = anicca("2026-02-14");
const nextMonth = original.add(1, "month");
const lastYear = original.subtract(1, "year");
console.log("Original:   ", original.format("YYYY-MM-DD"));
console.log("Add 1 Month:", nextMonth.format("YYYY-MM-DD"));
console.log("Sub 1 Year: ", lastYear.format("YYYY-MM-DD"));
console.log(
  "Start of Month:",
  original.startOf("month").format("YYYY-MM-DD HH:mm:ss"),
);

// 3. Human Logic (Relative Time & Social)
console.log("\n[3. Human Logic]");
const past = anicca().subtract(2, "hours");
const wayPast = anicca("2025-01-01");
console.log("2 Hours Ago: ", past.ago()); // No parameter: compare to now
console.log("Specific Ago:", anicca().ago(wayPast)); // With parameter
console.log("Is Today?:   ", now.isToday());
console.log("Is Tomorrow?:", now.add(1, "day").isTomorrow());
console.log("Is Weekend?: ", now.isWeekend());

// 4. Business & Finance
console.log("\n[4. Business & Finance]");
const feb14 = anicca("2026-02-14"); // Saturday
const feb18 = anicca("2026-02-18"); // Wednesday
console.log("Quarter:        ", feb14.quarter()); // Q1
console.log("Fiscal Year:    ", feb14.fiscalYear(3)); // Starting April
console.log("Is Business Day:", feb14.isBusinessDay()); // False (Saturday)
console.log(
  "Business Days between Feb 14 & 18:",
  feb14.diffBusinessDays(feb18),
);

// 5. Range & Week
console.log("\n[5. Range & Week]");
console.log("ISO Week Number:", now.week());
console.log("Days in current Month:", now.daysInMonth());

const start = "2026-02-01";
const end = "2026-02-05";
const dateRange = anicca.range(start, end); // Static method call
console.log(`Generated Range (${start} to ${end}):`);
dateRange.forEach((d) => console.log(" -> " + d.format("YYYY-MM-DD")));

// 6. Duration API
console.log("\n[6. Duration API]");
const fiveHoursInMs = anicca.duration(5, "hour");
const twoDaysInMs = anicca.duration(2, "day");
console.log("5 Hours in MS:", fiveHoursInMs);
console.log("2 Days in MS: ", twoDaysInMs);

// 7. Validation
console.log("\n[7. Validation]");
console.log("Is Valid Date?:  ", anicca("invalid-date").isValid());
console.log("Native Date Obj: ", now.toDate() instanceof Date);
console.log(
  "Time ago with TZ",
  anicca("Asia/Yangon").ago("2026-02-14T10:00:00"),
);

console.log("\n==========================================");
console.log("          ✅ ALL TESTS COMPLETED          ");
console.log("==========================================");
