import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Validates email format.
 * @param email - The email address to validate
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Sanitizes input text to prevent simple XSS.
 * @param text - The text to sanitize
 */
function sanitizeInput(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

/**
 * Handles contact form submissions by validating inputs and sending emails via SMTP.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, fruits, quantity, destination, callback, message } = body;

    // Server-side validation
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ success: false, error: "Customer name / identification is required." }, { status: 400 });
    }

    if (!phone || typeof phone !== "string" || !phone.trim()) {
      return NextResponse.json({ success: false, error: "Phone number is required." }, { status: 400 });
    }

    if (!email || typeof email !== "string" || !email.trim() || !isValidEmail(email)) {
      return NextResponse.json({ success: false, error: "A valid corporate email domain is required." }, { status: 400 });
    }

    if (!fruits || !["dragonfruit", "pomegranate", "both"].includes(fruits)) {
      return NextResponse.json({ success: false, error: "A valid fruit selection is required." }, { status: 400 });
    }

    const parsedQuantity = parseInt(quantity, 10);
    if (isNaN(parsedQuantity) || parsedQuantity < 1) {
      return NextResponse.json({ success: false, error: "Expected volume must be at least 1 crate." }, { status: 400 });
    }

    if (!destination || typeof destination !== "string" || !destination.trim()) {
      return NextResponse.json({ success: false, error: "A valid target import hub destination is required." }, { status: 400 });
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ success: false, error: "Inquiry message details are required." }, { status: 400 });
    }

    const sanitizedName = sanitizeInput(name.trim());
    const sanitizedPhone = sanitizeInput(phone.trim());
    const sanitizedEmail = email.trim();
    const sanitizedFruits = fruits === "both" ? "Both Selections (Pitaya & Granatum)" : fruits === "dragonfruit" ? "Dragon Fruit Only" : "Pomegranate Only";
    const sanitizedDestination = sanitizeInput(destination.trim());
    const callbackRequested = callback ? "YES - Requesting immediate callback" : "NO";
    const sanitizedMessage = sanitizeInput(message.trim());

    // Extract SMTP configurations from environment variables
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || "desk@dragonandruby.com";

    console.log(`[Contact API] Received inquiry from ${sanitizedName} (${sanitizedEmail}) for ${sanitizedDestination} Hub.`);

    // If SMTP credentials are configured, send the actual email
    if (smtpHost && smtpPort && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort, 10),
        secure: parseInt(smtpPort, 10) === 465, // true for 465, false for other ports
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailOptions = {
        from: `"${sanitizedName}" <${smtpUser}>`, // Use authenticated sender alias
        replyTo: sanitizedEmail,
        to: receiverEmail,
        subject: `New Allocation Inquiry - ${sanitizedDestination} Hub`,
        text: `Name/Corp: ${sanitizedName}\nPhone: ${sanitizedPhone}\nEmail: ${sanitizedEmail}\nFruits: ${sanitizedFruits}\nQuantity: ${parsedQuantity} crates\nDestination Hub: ${sanitizedDestination}\nCallback Requested: ${callbackRequested}\n\nMessage:\n${sanitizedMessage}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #111; max-width: 600px; border: 1px solid #ff3d81; border-radius: 8px;">
            <h2 style="color: #ff3d81; border-bottom: 1px solid #eee; padding-bottom: 10px;">Dragon & Ruby Allocation Inquiry</h2>
            <p><strong>Customer Name / Corp:</strong> ${sanitizedName}</p>
            <p><strong>Phone Number:</strong> ${sanitizedPhone}</p>
            <p><strong>Mail ID:</strong> ${sanitizedEmail}</p>
            <p><strong>Fruit Selection:</strong> ${sanitizedFruits}</p>
            <p><strong>Expected Volume:</strong> ${parsedQuantity} Crates</p>
            <p><strong>Delivery Destination:</strong> ${sanitizedDestination} Hub</p>
            <p><strong>Callback Requested:</strong> <span style="color: ${callback ? '#ff3d81' : '#666'}; font-weight: bold;">${callbackRequested}</span></p>
            <div style="margin-top: 20px; padding: 15px; background-color: #fcf4f5; border-left: 3px solid #ff3d81;">
              <p style="margin: 0; font-style: italic; white-space: pre-wrap;">${sanitizedMessage}</p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log(`[Contact API] Email successfully transmitted to ${receiverEmail}`);
      return NextResponse.json({ success: true, message: "Inquiry successfully transmitted." });
    } else {
      // SMTP variables not present. Log to console and complete in mock developer mode
      console.warn(
        "[Contact API Warning] SMTP credentials are not configured in environment. Logging to terminal console instead."
      );
      console.log("---- DEMO EMAIL LOG ----");
      console.log(`TO: ${receiverEmail}`);
      console.log(`FROM: ${sanitizedEmail} (via ${sanitizedName})`);
      console.log(`SUBJECT: Allocation Inquiry - ${sanitizedDestination} Hub`);
      console.log(`PHONE: ${sanitizedPhone}`);
      console.log(`FRUITS: ${sanitizedFruits}`);
      console.log(`QUANTITY: ${parsedQuantity} crates`);
      console.log(`CALLBACK REQUESTED: ${callbackRequested}`);
      console.log(`MESSAGE BODY:\n${sanitizedMessage}`);
      console.log("------------------------");

      return NextResponse.json({
        success: true,
        message: "Inquiry processed in developer simulation mode (SMTP unconfigured). Check console logs.",
        devMode: true,
      });
    }
  } catch (error: any) {
    console.error("[Contact API Error] Processing failed:", error);
    return NextResponse.json(
      { success: false, error: "An internal server error occurred while processing the request." },
      { status: 500 }
    );
  }
}
