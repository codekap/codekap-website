import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { sendEmail, getInternalLeadTemplate, getClientCareerTemplate } from "@/lib/mail-sender";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      type, name, email, phone, role, 
      education, experience, duration, message,
      portfolio, linkedin, github, 
      resumeBase64, resumeFilename, resumeMimeType, 
      termsAgreed 
    } = body;

    // Validate fields based on application type
    const isInternship = type === "internship";

    if (!name || !email || !phone || !role || !education || !termsAgreed) {
      return NextResponse.json(
        { error: "Missing required fields or terms agreement." },
        { status: 400 }
      );
    }

    if (!isInternship && !experience) {
      return NextResponse.json(
        { error: "Experience is required for job applications." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format." }, { status: 400 });
    }

    // Validate resume upload if provided
    let resumePath = "";
    let resumeRef = "Not Uploaded";

    if (resumeBase64 && resumeFilename) {
      // Validate mime type
      const allowedMimeTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ];
      
      const fileExt = path.extname(resumeFilename).toLowerCase();
      const allowedExtensions = [".pdf", ".doc", ".docx"];

      if (!allowedMimeTypes.includes(resumeMimeType) && !allowedExtensions.includes(fileExt)) {
        return NextResponse.json(
          { error: "Invalid file type. Only PDF, DOC, and DOCX files are allowed." },
          { status: 400 }
        );
      }

      // Check size limit: 5MB
      const buffer = Buffer.from(resumeBase64, "base64");
      if (buffer.length > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Resume file size exceeds the 5MB limit." },
          { status: 400 }
        );
      }

      // Store resume securely (randomized name to prevent direct traversal/publicity)
      const secureDir = path.join(process.cwd(), "storage", "resumes");
      if (!fs.existsSync(secureDir)) {
        fs.mkdirSync(secureDir, { recursive: true });
      }

      const secureName = `resume_${Date.now()}_${Math.random().toString(36).substr(2, 6)}${fileExt}`;
      resumePath = path.join(secureDir, secureName);
      fs.writeFileSync(resumePath, buffer);
      
      // Store reference to filename
      resumeRef = `/api/resumes/download?file=${secureName}`;
    }

    const appData = {
      id: `app_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      type: type || "job",
      name,
      email,
      phone,
      role,
      education,
      experience: isInternship ? "N/A" : experience,
      duration: isInternship ? (duration || "N/A") : "N/A",
      message: message || "N/A",
      portfolio: portfolio || "N/A",
      linkedin: linkedin || "N/A",
      github: github || "N/A",
      resumeRef,
      termsAgreed,
      created_at: new Date().toISOString()
    };

    // Store in applications.json
    const filePath = path.join(process.cwd(), "storage", "knowledge", "applications.json");
    const dirPath = path.dirname(filePath);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }

    let existingApps = [];
    if (fs.existsSync(filePath)) {
      try {
        const fileContent = fs.readFileSync(filePath, "utf8");
        existingApps = JSON.parse(fileContent);
      } catch (err) {
        console.error("Failed to parse existing applications file:", err);
      }
    }

    existingApps.push(appData);

    try {
      fs.writeFileSync(filePath, JSON.stringify(existingApps, null, 2), "utf8");
    } catch (err) {
      console.warn("Failed to write applications.json:", err);
    }

    // Send emails
    const inboxEmail = process.env.CODEKAP_INBOX_EMAIL || "info@codekap.in";

    // Internal Email Notification
    const internalHtml = getInternalLeadTemplate(`Career Application (${appData.type.toUpperCase()})`, {
      id: appData.id,
      name: appData.name,
      email: appData.email,
      phone: appData.phone,
      role: appData.role,
      education: appData.education,
      experience: isInternship ? "N/A" : `${appData.experience} Years`,
      duration: isInternship ? appData.duration : "N/A",
      message: appData.message,
      portfolio: appData.portfolio,
      linkedIn: appData.linkedin,
      gitHub: appData.github,
      resumeLink: appData.resumeRef !== "Not Uploaded" ? `https://codekap.in${appData.resumeRef}` : "None"
    });

    const internalRes = await sendEmail({
      to: inboxEmail,
      subject: `New ${appData.type === "internship" ? "Internship" : "Job"} Application — ${appData.name}`,
      html: internalHtml,
      replyTo: appData.email
    });

    if (!internalRes.success) {
      console.warn("Internal careers alert email failed:", internalRes.error);
    }

    // Client Receipt
    const clientHtml = getClientCareerTemplate(appData.name, appData.role);
    const clientRes = await sendEmail({
      to: appData.email,
      subject: `Application Received — CodeKap`,
      html: clientHtml
    });

    if (!clientRes.success) {
      console.warn("Client careers confirmation email failed:", clientRes.error);
    }

    return NextResponse.json({ success: true, applicationId: appData.id });
  } catch (err: any) {
    console.error("Error creating career application:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
