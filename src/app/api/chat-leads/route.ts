import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { sendEmail, getInternalLeadTemplate, getClientReceiptTemplate } from "@/lib/mail-sender";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, requirement, budget, timeline } = body;

    const leadData = {
      id: `lead_chat_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      name: name || "",
      email: email || "",
      phone: phone || "",
      company: company || "",
      requirement: requirement || "",
      budget: budget || "",
      timeline: timeline || "",
      source: "CodeKap Chatbot",
      created_at: new Date().toISOString(),
      status: "new"
    };

    // 1. Store lead in JSON file
    const filePath = path.join(process.cwd(), "storage", "knowledge", "chat-leads.json");
    const dirPath = path.dirname(filePath);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }

    let existingLeads = [];
    if (fs.existsSync(filePath)) {
      try {
        const fileContent = fs.readFileSync(filePath, "utf8");
        existingLeads = JSON.parse(fileContent);
      } catch (err) {
        console.error("Failed to parse existing chat leads file:", err);
      }
    }

    existingLeads.push(leadData);

    try {
      fs.writeFileSync(filePath, JSON.stringify(existingLeads, null, 2), "utf8");
    } catch (err: any) {
      console.warn("Failed to write chat-leads.json:", err.message);
    }

    // 2. Server output log
    console.log("================= NEW CHAT LEAD SECURED =================");
    console.log(`Lead ID: ${leadData.id}`);
    console.log(`Name: ${leadData.name}`);
    console.log(`Email: ${leadData.email}`);
    console.log(`Phone: ${leadData.phone}`);
    console.log("=========================================================");

    // 3. Send Transactional Emails
    const inboxEmail = process.env.CODEKAP_INBOX_EMAIL || "info@codekap.in";
    
    // Internal Email
    const internalHtml = getInternalLeadTemplate("Chatbot Inquiry", {
      id: leadData.id,
      name: leadData.name,
      email: leadData.email,
      phone: leadData.phone,
      company: leadData.company,
      requirement: leadData.requirement,
      budget: leadData.budget,
      timeline: leadData.timeline,
      source: leadData.source
    });
    
    const internalMailRes = await sendEmail({
      to: inboxEmail,
      subject: `New Website Inquiry — CodeKap`,
      html: internalHtml,
      replyTo: leadData.email || undefined
    });

    if (!internalMailRes.success) {
      console.warn("Internal chat-lead email alert failed to send:", internalMailRes.error);
    }

    // Client Confirmation Email
    if (leadData.email) {
      const clientHtml = getClientReceiptTemplate(leadData.name || "Client", leadData.requirement || "Custom Software Services");
      const clientMailRes = await sendEmail({
        to: leadData.email,
        subject: "We've received your enquiry — CodeKap",
        html: clientHtml
      });
      
      if (!clientMailRes.success) {
        console.warn("Client chat-lead receipt email failed to send:", clientMailRes.error);
      }
    }

    return NextResponse.json({ success: true, leadId: leadData.id });
  } catch (err: any) {
    console.error("Error securing chat lead:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
