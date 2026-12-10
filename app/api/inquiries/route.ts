import { NextResponse } from "next/server";
import {
  sendInquiryNotification,
  InquiryPayload,
  EmailPhotoAttachment,
} from "@/lib/email";

export const dynamic = "force-dynamic";

interface IncomingPhoto {
  filename?: string;
  dataUrl?: string;
}

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 1.5 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const raw = (await request.json()) as Omit<InquiryPayload, "photos"> & {
      photos?: IncomingPhoto[];
    };
    const { name, phone, locality } = raw;

    if (!name?.trim() || !phone?.trim() || !locality?.trim()) {
      return NextResponse.json(
        { error: "Missing required fields (name, phone, locality)" },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit WhatsApp or phone number" },
        { status: 400 }
      );
    }

    const rawPhotos = Array.isArray(raw.photos) ? raw.photos.slice(0, MAX_PHOTOS) : [];
    const attachments: EmailPhotoAttachment[] = [];

    for (let i = 0; i < rawPhotos.length; i++) {
      const item = rawPhotos[i];
      if (!item?.dataUrl) continue;

      const match = item.dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (!match) {
        return NextResponse.json(
          { error: "Invalid image format. Please upload JPG, PNG, or WebP photos." },
          { status: 400 }
        );
      }

      const contentType = match[1].toLowerCase();
      const base64Data = match[2];

      if (!ALLOWED_MIME_TYPES.has(contentType)) {
        return NextResponse.json(
          { error: "Only JPG, PNG, and WebP photos are supported." },
          { status: 400 }
        );
      }

      if (Buffer.byteLength(base64Data, "base64") > MAX_PHOTO_BYTES) {
        return NextResponse.json(
          { error: "Each uploaded photo must be under 1.5 MB." },
          { status: 400 }
        );
      }

      const ext = contentType === "image/png" ? "png" : contentType === "image/webp" ? "webp" : "jpg";
      const safeName = (item.filename || `tank-photo-${i + 1}.${ext}`).replace(/[^a-zA-Z0-9._-]/g, "_");
      attachments.push({
        filename: safeName,
        contentType,
        base64Data,
      });
    }

    const emailResult = await sendInquiryNotification({
      ...raw,
      photos: attachments,
    });

    return NextResponse.json({
      success: true,
      message: "Inquiry registered successfully.",
      inquiryId: `CA-${Date.now().toString().slice(-6)}`,
      emailDelivered: emailResult.success,
      usedFallback: emailResult.usedFallback,
    });
  } catch (error) {
    console.error("Inquiry registration error:", error);
    return NextResponse.json(
      { error: "Internal server error registering inquiry" },
      { status: 500 }
    );
  }
}
