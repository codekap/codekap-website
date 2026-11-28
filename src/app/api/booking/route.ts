import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { sendEmail, getInternalLeadTemplate, getClientBookingTemplate } from "@/lib/mail-sender";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, requirement, date, time } = body;

    // Validate fields
    if (!name || !email || !phone || !date || !time) {
      return NextResponse.json(
        { error: "Missing required fields: name, email, phone, date, time." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format." }, { status: 400 });
    }

    const bookingData = {
      id: `booking_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      name,
      email,
      phone,
      company: company || "N/A",
      requirement: requirement || "N/A",
      date,
      time,
      timezone: "Asia/Kolkata",
      created_at: new Date().toISOString()
    };

    // Store securely in bookings.json
    const filePath = path.join(process.cwd(), "storage", "knowledge", "bookings.json");
    const dirPath = path.dirname(filePath);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }

    let existingBookings = [];
    if (fs.existsSync(filePath)) {
      try {
        const fileContent = fs.readFileSync(filePath, "utf8");
        existingBookings = JSON.parse(fileContent);
      } catch (err) {
        console.error("Failed to parse existing bookings file:", err);
      }
    }

    // Check for duplicate bookings for the same slot
    const isDuplicate = existingBookings.some(
      (b: any) => b.date === date && b.time === time
    );

    if (isDuplicate) {
      return NextResponse.json(
        { error: "This time slot has already been booked. Please choose another slot." },
        { status: 400 }
      );
    }

    existingBookings.push(bookingData);

    try {
      fs.writeFileSync(filePath, JSON.stringify(existingBookings, null, 2), "utf8");
    } catch (err) {
      console.warn("Failed to write bookings.json:", err);
    }

    // Send emails
    const inboxEmail = process.env.CODEKAP_INBOX_EMAIL || "info@codekap.in";

    // Internal Email
    const internalHtml = getInternalLeadTemplate("Consultation Booking", {
      id: bookingData.id,
      name: bookingData.name,
      email: bookingData.email,
      phone: bookingData.phone,
      company: bookingData.company,
      requirement: bookingData.requirement,
      date: bookingData.date,
      time: bookingData.time,
      timezone: bookingData.timezone
    });

    const internalRes = await sendEmail({
      to: inboxEmail,
      subject: `New Consultation Booking — ${bookingData.name}`,
      html: internalHtml,
      replyTo: bookingData.email
    });

    if (!internalRes.success) {
      console.warn("Internal booking notification email failed:", internalRes.error);
    }

    // Client Confirmation
    const clientHtml = getClientBookingTemplate(bookingData.name, bookingData.date, bookingData.time);
    const clientRes = await sendEmail({
      to: bookingData.email,
      subject: "Your CodeKap Consultation is Confirmed",
      html: clientHtml
    });

    if (!clientRes.success) {
      console.warn("Client booking receipt email failed:", clientRes.error);
    }

    return NextResponse.json({ success: true, bookingId: bookingData.id });
  } catch (err: any) {
    console.error("Error creating booking:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
