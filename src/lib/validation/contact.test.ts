import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact";

describe("contactSchema", () => {
  const validEnquiry = {
    name: "Alex Example",
    email: "alex@example.com",
    subject: "Website project",
    message: "I would like to discuss a responsive business website.",
    website: "",
  };

  it("accepts a valid enquiry", () => {
    expect(contactSchema.safeParse(validEnquiry).success).toBe(true);
  });

  it("rejects invalid email addresses", () => {
    expect(contactSchema.safeParse({ ...validEnquiry, email: "invalid" }).success).toBe(false);
  });

  it("rejects undersized messages", () => {
    expect(contactSchema.safeParse({ ...validEnquiry, message: "Too short" }).success).toBe(false);
  });

  it("accepts a filled honeypot so the action can discard the submission", () => {
    const result = contactSchema.safeParse({ ...validEnquiry, website: "automated-bot" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.website).toBe("automated-bot");
  });
});
