import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact";
describe("contactSchema", () => {
  it("accepts a valid enquiry", () => expect(contactSchema.safeParse({ name: "Alex Example", email: "alex@example.com", subject: "Website project", message: "I would like to discuss a responsive business website.", website: "" }).success).toBe(true));
  it("rejects invalid email addresses", () => expect(contactSchema.safeParse({ name: "Alex Example", email: "invalid", subject: "Website project", message: "I would like to discuss a responsive business website.", website: "" }).success).toBe(false));
  it("rejects undersized messages", () => expect(contactSchema.safeParse({ name: "Alex Example", email: "alex@example.com", subject: "Website project", message: "Too short", website: "" }).success).toBe(false));
});
