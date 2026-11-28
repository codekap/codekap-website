import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { sendEmail, getInternalLeadTemplate, getClientReceiptTemplate } from "@/lib/mail-sender";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, companyName, websiteUrl, scores, overallScore } = body;

    // Validate request
    if (!name || !email) {
      return NextResponse.json(
        { error: "Missing required fields: name, email." },
        { status: 400 }
      );
    }

    const leadData = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      name,
      email,
      phone: phone || "N/A",
      companyName: companyName || "N/A",
      websiteUrl: websiteUrl || "N/A",
      overallScore: overallScore || 0,
      scores: scores || {}
    };

    // Store securely in a local JSON file in root of project
    const leadsFilePath = path.join(process.cwd(), "leads.json");
    
    let existingLeads = [];
    if (fs.existsSync(leadsFilePath)) {
      try {
        const fileContent = fs.readFileSync(leadsFilePath, "utf8");
        existingLeads = JSON.parse(fileContent);
      } catch (err) {
        console.error("Failed to parse existing leads file, resetting:", err);
      }
    }

    existingLeads.push(leadData);
    
    try {
      fs.writeFileSync(leadsFilePath, JSON.stringify(existingLeads, null, 2), "utf8");
    } catch (err) {
      console.warn("Failed to write to leads.json:", err);
    }
    
    // Output lead to server logs for verification
    console.log("================= NEW LEAD SECURED =================");
    console.log(`Lead ID: ${leadData.id}`);
    console.log(`Name: ${leadData.name}`);
    console.log(`Email: ${leadData.email}`);
    console.log("====================================================");

    // Send emails
    const inboxEmail = process.env.CODEKAP_INBOX_EMAIL || "info@codekap.in";
    const typeLabel = leadData.overallScore > 0 ? "Website Analyzer Audit" : "Website Inquiry";

    // Internal notification
    const internalHtml = getInternalLeadTemplate(typeLabel, {
      id: leadData.id,
      name: leadData.name,
      email: leadData.email,
      phone: leadData.phone,
      company: leadData.companyName,
      website: leadData.websiteUrl,
      score: leadData.overallScore > 0 ? `${leadData.overallScore}%` : "N/A",
      details: typeof leadData.scores === "object" ? JSON.stringify(leadData.scores) : "N/A"
    });

    const internalRes = await sendEmail({
      to: inboxEmail,
      subject: `New Consultation Request — CodeKap`,
      html: internalHtml,
      replyTo: leadData.email
    });

    if (!internalRes.success) {
      console.warn("Internal alert email failed:", internalRes.error);
    }

    // Client confirmation
    const clientHtml = getClientReceiptTemplate(leadData.name, leadData.websiteUrl !== "N/A" ? `Website Audit for ${leadData.websiteUrl}` : "Digital Solutions & Custom Software");
    const clientRes = await sendEmail({
      to: leadData.email,
      subject: "We've received your enquiry — CodeKap",
      html: clientHtml
    });

    if (!clientRes.success) {
      console.warn("Client receipt email failed:", clientRes.error);
    }

    return NextResponse.json({ success: true, leadId: leadData.id });
  } catch (err: any) {
    console.error("Error securing lead:", err);
    return NextResponse.json(
      { error: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
