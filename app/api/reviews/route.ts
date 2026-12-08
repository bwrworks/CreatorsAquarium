import { NextResponse } from "next/server";
import {
  sendReviewNotification,
  ReviewPhotoAttachment,
} from "@/lib/email";

export const dynamic = "force-dynamic";

interface ReviewRequestBody {
  name?: string;
  locality?: string;
  service?: string;
  rating?: number;
  comment?: string;
  photos?: { filename?: string; dataUrl?: string }[];
}

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 1.5 * 1024 * 1024; // ~1.5 MB per compressed photo

export async function POST(request: Request) {
  try {
    const body: ReviewRequestBody = await request.json();

    const name = body.name?.trim() || "";
    const locality = body.locality?.trim() || "";
    const service = body.service?.trim() || "Aquarium Service";
    const comment = body.comment?.trim() || "";
    const rating = Number(body.rating);

    if (!name || !locality || !comment) {
      return NextResponse.json(
        { error: "Please fill in your name, Bengaluru locality, and review." },
        { status: 400 }
      );
    }

    if (comment.length < 10 || comment.length > 1000) {
      return NextResponse.json(
        { error: "Review must be between 10 and 1000 characters." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "Rating must be between 1 and 5 stars." },
        { status: 400 }
      );
    }

    const rawPhotos = Array.isArray(body.photos) ? body.photos.slice(0, MAX_PHOTOS) : [];
    const attachments: ReviewPhotoAttachment[] = [];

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

      const byteLength = Buffer.byteLength(base64Data, "base64");
      if (byteLength > MAX_PHOTO_BYTES) {
        return NextResponse.json(
          { error: "One of the uploaded photos exceeds the 1.5 MB limit." },
          { status: 400 }
        );
      }

      const ext = contentType === "image/png" ? "png" : contentType === "image/webp" ? "webp" : "jpg";
      const safeName = (item.filename || `client-tank-${i + 1}.${ext}`).replace(/[^a-zA-Z0-9._-]/g, "_");

      attachments.push({
        filename: safeName,
        contentType,
        base64Data,
      });
    }

    const emailResult = await sendReviewNotification({
      name,
      locality,
      service,
      rating,
      comment,
      photos: attachments,
    });

    return NextResponse.json({
      success: true,
      reviewId: `REV-${Date.now().toString().slice(-6)}`,
      emailDelivered: emailResult.success,
    });
  } catch (error) {
    console.error("Review submission error:", error);
    return NextResponse.json(
      { error: "Internal server error submitting review." },
      { status: 500 }
    );
  }
}
