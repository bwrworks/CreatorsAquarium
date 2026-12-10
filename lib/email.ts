import { Resend } from "resend";

const DEFAULT_NOTIFICATION_EMAIL =
  process.env.NOTIFICATION_EMAIL || "24.sam2000@gmail.com";
const PRIMARY_FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "Creators Aquarium <contact@creatorsaquarium.com>";
const FALLBACK_FROM_EMAIL = "Creators Aquarium <onboarding@resend.dev>";
const REPLY_TO_EMAIL = "contact@creatorsaquarium.com";

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export interface EmailPhotoAttachment {
  filename: string;
  contentType: string;
  base64Data: string;
}

export interface InquiryPayload {
  name: string;
  phone: string;
  email?: string;
  locality: string;
  service?: string;
  mode?: "setup" | "maintenance";
  tankSize?: string;
  aquariumType?: string;
  tankType?: string;
  existingTankStatus?: string;
  needCabinet?: string;
  setupStyle?: string;
  budgetRange?: string;
  tankCondition?: string;
  serviceCadence?: string;
  preferredTime?: string;
  notes?: string;
  source?: string;
  photos?: EmailPhotoAttachment[];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildHtmlTemplate(data: InquiryPayload, isFallbackNotice = false): string {
  const cleanPhone = data.phone.replace(/[^0-9]/g, "");
  const waPhone = cleanPhone.startsWith("91") ? cleanPhone : `91${cleanPhone}`;
  const waReplyUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(
    `Hi ${data.name}, thank you for reaching out to Creators Aquarium regarding your inquiry in ${data.locality}.`
  )}`;

  const details: [string, string | undefined][] = [
    ["Customer Name", data.name],
    ["WhatsApp / Phone", data.phone],
    ["Email", data.email || "Not provided"],
    ["Bengaluru Locality", data.locality],
    ["Service / Mode", data.service || (data.mode === "setup" ? "New Aquarium Setup Consultation" : "Maintenance")],
    ["Tank Size", data.tankSize],
    ["Aquarium Type", data.aquariumType || data.tankType],
    ["Existing Tank Status", data.existingTankStatus],
    ["Cabinet Needed", data.needCabinet],
    ["Preferred Scape Style", data.setupStyle],
    ["Budget Guidance", data.budgetRange],
    ["Current Condition", data.tankCondition],
    ["Cadence / Frequency", data.serviceCadence],
    ["Preferred Contact Time", data.preferredTime],
    ["Attached Photos", data.photos?.length ? `${data.photos.length} photo(s) attached` : undefined],
    ["Customer Notes", data.notes],
    ["Inquiry Source", data.source || "Website Form"],
    ["Timestamp (IST)", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })],
  ];

  const rowsHtml = details
    .filter(([, val]) => Boolean(val))
    .map(
      ([label, val]) => `
      <tr>
        <td style="padding: 10px 14px; font-size: 12px; color: #64748B; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #E2E8F0; width: 35%; font-weight: 600;">
          ${escapeHtml(label)}
        </td>
        <td style="padding: 10px 14px; font-size: 14px; color: #0F172A; border-bottom: 1px solid #E2E8F0; font-weight: 500;">
          ${escapeHtml(val || "")}
        </td>
      </tr>`
    )
    .join("");

  const fallbackBanner = isFallbackNotice
    ? `
    <div style="background-color: #FEFCE8; border: 1px solid #FDE047; border-radius: 8px; padding: 12px 16px; margin-bottom: 20px; font-size: 12px; color: #854D0E; line-height: 1.5;">
      <strong>Domain Setup Note:</strong> This alert was delivered via the Resend onboarding sandbox. To send natively from <code>contact@creatorsaquarium.com</code>, verify <code>creatorsaquarium.com</code> in your <a href="https://resend.com/domains" style="color: #15803D; text-decoration: underline;">Resend Domains</a> dashboard.
    </div>`
    : "";

  const safeName = escapeHtml(data.name);
  const safeLocality = escapeHtml(data.locality);
  const safeService = escapeHtml(
    data.service || (data.mode === "setup" ? "New Turnkey Setup Consultation" : "Aquarium Maintenance")
  );
  const safeTankSize = escapeHtml(data.tankSize || "Custom Size");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>New Inquiry - Creators Aquarium</title>
</head>
<body style="margin: 0; padding: 24px; background-color: #F8FAF8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0F172A;">
  <div style="max-width: 620px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(15,23,42,0.08);">
    
    <!-- Header -->
    <div style="background-color: #0A0A0A; padding: 28px 24px 20px;">
      <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.15em; color: #D4D4D4; text-transform: uppercase; margin-bottom: 6px;">
        CREATORS AQUARIUM · NEW INQUIRY ALERT
      </div>
      <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #FFFFFF; letter-spacing: -0.01em;">
        ${safeName} · ${safeLocality}
      </h1>
      <p style="margin: 6px 0 0; font-size: 13px; color: #CBD5E1;">
        ${safeService} · ${safeTankSize}
      </p>
    </div>

    <!-- Content Body -->
    <div style="padding: 24px;">
      ${fallbackBanner}

      <!-- Action Buttons -->
      <div style="margin-bottom: 24px;">
        <a href="${waReplyUrl}" style="display: inline-block; background-color: #0A0A0A; color: #FFFFFF; text-decoration: none; padding: 12px 20px; border-radius: 6px; font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; text-align: center; margin-right: 10px;">
          Reply via WhatsApp
        </a>
        <a href="tel:${escapeHtml(cleanPhone)}" style="display: inline-block; background-color: #F5F5F5; color: #0A0A0A; border: 1px solid #D4D4D4; text-decoration: none; padding: 12px 18px; border-radius: 6px; font-weight: 600; font-size: 12px; text-align: center;">
          Call Customer
        </a>
      </div>

      <!-- Detail Table -->
      <table style="width: 100%; border-collapse: collapse; background-color: #FFFFFF; border-radius: 8px; overflow: hidden; border: 1px solid #E2E8F0;">
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <!-- Footer Note -->
      <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #E2E8F0; font-size: 11px; color: #64748B; line-height: 1.6;">
        <p style="margin: 0;">
          This inquiry was received from <a href="https://creatorsaquarium.com" style="color: #0284C7; text-decoration: none;">creatorsaquarium.com</a>.
          Reply directly to this email to reach <strong>${escapeHtml(REPLY_TO_EMAIL)}</strong>.
        </p>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}

export async function sendInquiryNotification(
  data: InquiryPayload
): Promise<{ success: boolean; id?: string; error?: string; usedFallback?: boolean }> {
  const subject = `[New Inquiry] ${data.name} · ${data.locality} (${data.service || (data.mode === "setup" ? "New Setup" : "Maintenance")})`;
  const toEmail = DEFAULT_NOTIFICATION_EMAIL;

  const resend = getResendClient();
  if (!resend) {
    console.warn("[Resend Warning] RESEND_API_KEY is not configured in environment variables.");
    return {
      success: false,
      error: "RESEND_API_KEY environment variable is not configured",
    };
  }

  const attachments = (data.photos || []).map((p) => ({
    filename: p.filename,
    content: Buffer.from(p.base64Data, "base64"),
    contentType: p.contentType,
  }));

  try {
    // 1. Try sending from custom branded domain
    const primaryAttempt = await resend.emails.send({
      from: PRIMARY_FROM_EMAIL,
      to: toEmail,
      replyTo: REPLY_TO_EMAIL,
      subject: subject,
      html: buildHtmlTemplate(data, false),
      attachments: attachments.length ? attachments : undefined,
    });

    if (!primaryAttempt.error) {
      return {
        success: true,
        id: primaryAttempt.data?.id,
        usedFallback: false,
      };
    }

    const errMsg = primaryAttempt.error.message || "";
    const isUnverifiedDomain =
      errMsg.includes("not verified") || primaryAttempt.error.name === "validation_error";

    // 2. If domain is pending verification, fall back to onboarding@resend.dev to ensure delivery
    if (isUnverifiedDomain) {
      console.warn(
        `[Resend Notice] Domain unverified on Resend. Falling back to sandbox sender: ${FALLBACK_FROM_EMAIL}`
      );
      const fallbackAttempt = await resend.emails.send({
        from: FALLBACK_FROM_EMAIL,
        to: toEmail,
        replyTo: REPLY_TO_EMAIL,
        subject: `[Creators Aquarium Alert] ${subject}`,
        html: buildHtmlTemplate(data, true),
        attachments: attachments.length ? attachments : undefined,
      });

      if (!fallbackAttempt.error) {
        return {
          success: true,
          id: fallbackAttempt.data?.id,
          usedFallback: true,
        };
      }

      console.error("[Resend Error on Fallback]:", fallbackAttempt.error);
      return {
        success: false,
        error: fallbackAttempt.error.message,
      };
    }

    console.error("[Resend Error]:", primaryAttempt.error);
    return {
      success: false,
      error: primaryAttempt.error.message,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[Resend Unexpected Exception]:", message);
    return {
      success: false,
      error: message,
    };
  }
}

export interface ReviewPhotoAttachment {
  filename: string;
  contentType: string;
  base64Data: string;
}

export interface ReviewSubmissionPayload {
  name: string;
  locality: string;
  service: string;
  rating: number;
  comment: string;
  photos?: ReviewPhotoAttachment[];
}

export async function sendReviewNotification(
  data: ReviewSubmissionPayload
): Promise<{ success: boolean; id?: string; error?: string; usedFallback?: boolean }> {
  const subject = `[New Client Review · ${data.rating}★] ${data.name} · ${data.locality}`;
  const toEmail = DEFAULT_NOTIFICATION_EMAIL;

  const resend = getResendClient();
  if (!resend) {
    console.warn("[Resend Warning] RESEND_API_KEY is not configured in environment variables.");
    return {
      success: false,
      error: "RESEND_API_KEY environment variable is not configured",
    };
  }

  const reviewSnippet = JSON.stringify(
    {
      id: `rev-${Date.now()}`,
      name: data.name,
      locality: data.locality,
      service: data.service,
      rating: data.rating,
      comment: data.comment,
      createdAt: new Date().toISOString().slice(0, 10),
      verified: true,
    },
    null,
    2
  );

  const safeName = escapeHtml(data.name);
  const safeLocality = escapeHtml(data.locality);
  const safeService = escapeHtml(data.service);
  const safeComment = escapeHtml(data.comment);
  const stars = "★".repeat(data.rating) + "☆".repeat(5 - data.rating);

  const buildReviewHtml = (isFallback = false) => `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New Client Review</title></head>
<body style="margin:0;padding:24px;background:#F8FAF8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0F172A;">
  <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;">
    <div style="background:#0A0A0A;padding:24px;">
      <div style="font-size:11px;font-weight:700;letter-spacing:0.14em;color:#D4D4D4;text-transform:uppercase;">
        CREATORS AQUARIUM · NEW CLIENT REVIEW (${stars})
      </div>
      <h1 style="margin:6px 0 0;font-size:20px;color:#FFFFFF;">${safeName} · ${safeLocality}</h1>
      <p style="margin:4px 0 0;font-size:13px;color:#CBD5E1;">${safeService}</p>
    </div>
    <div style="padding:24px;space-y:16px;">
      ${
        isFallback
          ? `<div style="background:#FEFCE8;border:1px solid #FDE047;border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:12px;color:#854D0E;">Sent via Resend sandbox sender.</div>`
          : ""
      }
      <p style="font-size:14px;line-height:1.6;color:#1E293B;background:#F8FAF8;padding:14px;border-radius:8px;border:1px solid #E2E8F0;">
        &ldquo;${safeComment}&rdquo;
      </p>
      <p style="font-size:12px;color:#475569;">
        Attached photos: <strong>${data.photos?.length || 0}</strong>
      </p>
      <div style="margin-top:16px;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#64748B;margin-bottom:6px;">
          Ready-to-publish snippet for lib/data/reviews.ts:
        </div>
        <pre style="background:#0F172A;color:#E2E8F0;padding:12px;border-radius:8px;font-size:11px;overflow:auto;">${escapeHtml(reviewSnippet)}</pre>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();

  const attachments = (data.photos || []).map((p) => ({
    filename: p.filename,
    content: Buffer.from(p.base64Data, "base64"),
    contentType: p.contentType,
  }));

  try {
    const primaryAttempt = await resend.emails.send({
      from: PRIMARY_FROM_EMAIL,
      to: toEmail,
      replyTo: REPLY_TO_EMAIL,
      subject,
      html: buildReviewHtml(false),
      attachments: attachments.length ? attachments : undefined,
    });

    if (!primaryAttempt.error) {
      return { success: true, id: primaryAttempt.data?.id, usedFallback: false };
    }

    const errMsg = primaryAttempt.error.message || "";
    const isUnverifiedDomain =
      errMsg.includes("not verified") || primaryAttempt.error.name === "validation_error";

    if (isUnverifiedDomain) {
      const fallbackAttempt = await resend.emails.send({
        from: FALLBACK_FROM_EMAIL,
        to: toEmail,
        replyTo: REPLY_TO_EMAIL,
        subject: `[Creators Aquarium Review] ${subject}`,
        html: buildReviewHtml(true),
        attachments: attachments.length ? attachments : undefined,
      });

      if (!fallbackAttempt.error) {
        return { success: true, id: fallbackAttempt.data?.id, usedFallback: true };
      }

      return { success: false, error: fallbackAttempt.error.message };
    }

    return { success: false, error: primaryAttempt.error.message };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return { success: false, error: message };
  }
}
