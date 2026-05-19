import {
  FROM_EMAIL,
  MAILJET_API_KEY,
  MAILJET_SECRET_KEY,
  TO_EMAIL,
} from "astro:env/server";
import type { APIRoute } from "astro";

// Ensure this runs on the server (Vercel Function)
export const prerender = false;

// Create the Basic Auth header value (API_KEY:SECRET_KEY base64 encoded)
const AUTH_HEADER = Buffer.from(
  `${MAILJET_API_KEY}:${MAILJET_SECRET_KEY}`,
).toString("base64");

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.formData();
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const message = data.get("message") as string;

    // Catch simple bots with the honeypot field
    if (data.get("_gotcha")) {
      return new Response(null, { status: 403 });
    }

    // Simple Validation
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({
          message: "Missing required fields (name, email, or message).",
        }),
        { status: 400 },
      );
    }

    // Prepare the Mailjet Payload
    const mailjetPayload = {
      Messages: [
        {
          From: {
            Email: FROM_EMAIL,
            Name: "HarmonyCarlberg.com Contact Form",
          },
          To: [
            {
              Email: TO_EMAIL,
              Name: "Harmony Carlberg",
            },
          ],
          Subject: `New Professional Connection from ${name}`,
          TextPart: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
          HTMLPart: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #171817;">
              <h2 style="font-family: serif; border-bottom: 1px solid #a39382; padding-bottom: 10px;">New Portfolio Contact</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <hr style="border: 0; border-top: 1px solid #f4f1ee; margin: 20px 0;">
              <p><strong>Message:</strong></p>
              <p style="white-space: pre-wrap; background: #fdf8f7; padding: 15px; border-left: 4px solid #171817;">${message}</p>
            </div>
          `,
          Headers: {
            "Reply-To": email,
          },
        },
      ],
    };

    // Call the Mailjet API
    const response = await fetch("https://api.mailjet.com/v3.1/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${AUTH_HEADER}`,
      },
      body: JSON.stringify(mailjetPayload),
    });

    if (response.ok) {
      return new Response(
        JSON.stringify({ message: "Message sent successfully!" }),
        { status: 200 },
      );
    } else {
      const errorData = await response.json();
      console.error(
        "--- MAILJET API ERROR ---",
        JSON.stringify(errorData, null, 2),
      );

      return new Response(
        JSON.stringify({
          message: "Failed to send message. Please try again later.",
        }),
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Serverless Function Error:", error);
    return new Response(
      JSON.stringify({
        message: "An unexpected error occurred. Please try again later.",
      }),
      { status: 500 },
    );
  }
};
