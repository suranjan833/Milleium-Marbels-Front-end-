import { NextResponse } from "next/server";

interface ContactRequestBody {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body: ContactRequestBody = await request.json();

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const subject = body.subject?.trim() || "General Inquiry";
    const message = body.message?.trim() || "";

    if (!name) {
      return NextResponse.json(
        { success: false, message: "Name is required." },
        { status: 400 }
      );
    }

    if (!phone && !email) {
      return NextResponse.json(
        { success: false, message: "Please provide either a phone number or email." },
        { status: 400 }
      );
    }

    // Split name into first_name and last_name
    const nameParts = name.split(/\s+/).filter(Boolean);
    const firstName = nameParts[0] || "Valued";
    const lastName = nameParts.slice(1).join(" ") || "Inquiry";

    // Format current date as YYYY-MM-DD
    const today = new Date().toISOString().split("T")[0];

    // Combine subject and message into remark
    const remark = [
      subject ? `Subject: ${subject}` : null,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    const frappeUrl =
      process.env.FRAPPE_SITE_URL || "https://kargwal.frappe.cloud";
    const apiKey = process.env.FRAPPE_API_KEY;
    const apiSecret = process.env.FRAPPE_API_SECRET;
    const salesPerson =
      process.env.FRAPPE_DEFAULT_SALES_PERSON || "Aanchal Jaiswal";
    const salesEmail =
      process.env.FRAPPE_DEFAULT_SALES_EMAIL ||
      "kargwalenterprises1990@gmail.com";
    const leadType = process.env.FRAPPE_DEFAULT_LEAD_TYPE || "Client";
    const leadSource = process.env.FRAPPE_DEFAULT_SOURCE || "Website";

    if (!apiKey || !apiSecret) {
      console.error("Frappe API credentials are not configured in environment variables.");
      return NextResponse.json(
        { success: false, message: "Server configuration error. Please try again later." },
        { status: 500 }
      );
    }

    const payload = {
      first_name: firstName,
      last_name: lastName,
      lead_name: name,
      email_id: email || undefined,
      mobile_no: phone || undefined,
      phone: phone || undefined,
      custom_client_contact_number: phone || undefined,
      custom_source: leadSource,
      custom_date: today,
      custom_sqft: "0",
      custom_sales_person: salesPerson,
      custom_sales_persons_email: salesEmail,
      type: leadType,
      status: "Lead",
      custom_comment_and_additional_info: "Pending",
      custom_remark: remark || "Inquiry via website contact form",
    };

    const frappeResponse = await fetch(`${frappeUrl}/api/resource/Lead`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `token ${apiKey}:${apiSecret}`,
      },
      body: JSON.stringify(payload),
    });

    const frappeData = await frappeResponse.json();

    if (!frappeResponse.ok) {
      console.error("Frappe CRM API error:", frappeData);
      return NextResponse.json(
        {
          success: false,
          message:
            frappeData._error_message ||
            frappeData.message ||
            "Failed to submit your inquiry. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      lead_id: frappeData.data?.name,
      message: "Thank you! Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact API route unexpected error:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred. Please try again.",
      },
      { status: 500 }
    );
  }
}

