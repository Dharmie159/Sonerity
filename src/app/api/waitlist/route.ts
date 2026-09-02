import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { error: "Email address is required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const airtableToken = process.env.AIRTABLE_TOKEN;
    const airtableBaseId = process.env.AIRTABLE_BASE_ID;
    const airtableTableName = process.env.AIRTABLE_TABLE_NAME || "Waitlist";

    const isPlaceholderToken =
      !airtableToken ||
      airtableToken.includes("your_airtable") ||
      airtableToken === "patPlaceholder";

    const isPlaceholderBase =
      !airtableBaseId ||
      airtableBaseId.includes("your_airtable") ||
      airtableBaseId === "appPlaceholder";

    // If real Airtable credentials are provided, send to Airtable API
    if (!isPlaceholderToken && !isPlaceholderBase && airtableToken && airtableBaseId) {
      const airtableUrl = `https://api.airtable.com/v0/${airtableBaseId}/${encodeURIComponent(
        airtableTableName
      )}`;

      const airtableResponse = await fetch(airtableUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${airtableToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fields: {
            Email: cleanEmail,
            "Submitted At": new Date().toISOString(),
          },
        }),
      });

      if (!airtableResponse.ok) {
        const errorData = await airtableResponse.json().catch(() => ({}));
        console.error("Airtable API error:", errorData);

        // If field names differ, try fallback payload with just Email
        const fallbackResponse = await fetch(airtableUrl, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${airtableToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fields: {
              Email: cleanEmail,
            },
          }),
        });

        if (!fallbackResponse.ok) {
          const fallbackError = await fallbackResponse.json().catch(() => ({}));
          console.error("Airtable fallback error:", fallbackError);
          return NextResponse.json(
            { error: "Failed to join waitlist. Please try again later." },
            { status: 500 }
          );
        }
      }
    } else {
      // In development or when env vars are pending, log and respond success
      console.log(`[Waitlist Signup Received]: ${cleanEmail}`);
    }

    return NextResponse.json({
      success: true,
      message: "Successfully joined waitlist.",
    });
  } catch (error) {
    console.error("Waitlist API server error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
