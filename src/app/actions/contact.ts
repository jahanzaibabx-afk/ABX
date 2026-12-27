"use server";

import { contactSchema } from "@/lib/validation/contact";

export type ContactActionState = { status: "idle" | "success" | "error"; message: string };

export async function submitContact(
  _previous: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    website: formData.get("website") ?? "",
  });

  if (!parsed.success) {
    return { status: "error", message: "Please review the fields and try again." };
  }

  if (parsed.data.website) {
    return { status: "success", message: "Your enquiry has been received." };
  }

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL || !process.env.CONTACT_FROM_EMAIL) {
    return { status: "error", message: "The enquiry service is not configured yet. Please use the published contact details." };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: parsed.data.email,
      subject: `Website enquiry: ${parsed.data.subject}`,
      text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`,
    });
    if (error) throw new Error("Email delivery failed.");
    return { status: "success", message: "Your enquiry has been sent." };
  } catch {
    return { status: "error", message: "The enquiry could not be sent. Please try again later." };
  }
}
