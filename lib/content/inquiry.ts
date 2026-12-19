export const inquiryTopics = [
  "General inquiry", "Admissions", "Scholarships", "Campus visit", "School transactions",
] as const;
export const inquiryCampuses = ["Main Campus", "Extension Campus", "Not sure yet"] as const;
export const inquiryYears = ["2027–2028", "2026–2027"] as const;

// Official Page username comes from the school's existing Facebook links.
export const messengerUrl = "https://m.me/SVISofficial";

export function buildInquiryMessage(kind: "admissions" | "contact", values: FormData): string {
  const value = (key: string) => String(values.get(key) || "").trim();
  const message = value("message");
  if (kind === "admissions") {
    return [
      "Good day, SVIS! I would like to inquire about admissions.",
      `Academic level: ${value("level")}`,
      `Preferred campus: ${value("campus")}`,
      `School year: ${value("year")}`,
      message ? `Questions: ${message}` : "Please advise on enrollment requirements and availability.",
      "Thank you!",
    ].join("\n");
  }
  return [
    "Good day, SVIS! I have an inquiry.",
    `Topic: ${value("topic")}`,
    message || "May I ask for more information?",
    "Thank you!",
  ].join("\n");
}
