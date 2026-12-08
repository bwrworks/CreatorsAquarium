"use client";

import React, { useState, useId } from "react";
import Image from "next/image";
import {
  Star,
  Camera,
  X,
  CheckCircle2,
  Loader2,
  MessageSquarePlus,
  MapPin,
} from "lucide-react";
import { BENGALURU_LOCALITIES } from "@/lib/constants";
import type { ClientReview } from "@/lib/data/reviews";

interface ReviewSectionProps {
  initialReviews: ClientReview[];
}

interface UploadedPhoto {
  filename: string;
  dataUrl: string;
}

const MAX_PHOTOS = 3;

async function compressImageFile(file: File): Promise<UploadedPhoto> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Unsupported image format"));
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        const baseName = file.name.replace(/\.[^.]+$/, "") || "tank-photo";
        resolve({
          filename: `${baseName}.jpg`,
          dataUrl,
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function ReviewSection({ initialReviews }: ReviewSectionProps) {
  const formId = useId();
  const [showForm, setShowForm] = useState(false);
  const [submittedReviews, setSubmittedReviews] = useState<ClientReview[]>([]);

  const [name, setName] = useState("");
  const [locality, setLocality] = useState(BENGALURU_LOCALITIES[0]);
  const [service, setService] = useState("Custom Aquarium Setup");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const allReviews = [...submittedReviews, ...initialReviews];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg("");
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const remaining = MAX_PHOTOS - photos.length;
    if (remaining <= 0) {
      setErrorMsg(`You can attach up to ${MAX_PHOTOS} photos per review.`);
      return;
    }

    const selected = files.slice(0, remaining);
    setUploadingPhotos(true);
    try {
      const compressed = await Promise.all(selected.map(compressImageFile));
      setPhotos((prev) => [...prev, ...compressed].slice(0, MAX_PHOTOS));
    } catch {
      setErrorMsg("Could not process one of the selected photos. Please try JPG or PNG.");
    } finally {
      setUploadingPhotos(false);
      e.target.value = "";
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const trimmedName = name.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (trimmedComment.length < 10) {
      setErrorMsg("Please write at least 10 characters in your review.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          locality,
          service,
          rating,
          comment: trimmedComment,
          photos,
        }),
      });

      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(body.error || "Could not submit review. Please try again.");
        setSubmitting(false);
        return;
      }

      const newPreview: ClientReview = {
        id: body.reviewId || `rev-${Date.now()}`,
        name: trimmedName,
        locality,
        service,
        rating,
        comment: trimmedComment,
        photos: photos.map((p) => p.dataUrl),
        createdAt: new Date().toISOString().slice(0, 10),
        verified: false,
      };

      setSubmittedReviews((prev) => [newPreview, ...prev]);
      setName("");
      setComment("");
      setPhotos([]);
      setRating(5);
      setShowForm(false);
      setSuccessMsg(
        "Thank you! Your review and photos have been sent to our team for verification and publishing."
      );
    } catch {
      setErrorMsg("Network error submitting your review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAF8] border border-[#DCE4DF] text-xs text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/15 transition-colors placeholder-[#94A3B8]";

  return (
    <section id="reviews" className="py-16 border-b border-[#DCE4DF] bg-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
              CLIENT FEEDBACK &amp; TANK PHOTOS
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
              Client Reviews
            </h2>
            <p className="text-xs sm:text-sm text-[#475569]">
              Already worked with Creators Aquarium in Bengaluru? Share your experience and upload photos of your tank.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm((prev) => !prev);
              setSuccessMsg("");
              setErrorMsg("");
            }}
            className="px-5 py-3 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer self-start sm:self-auto shadow-xs"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>{showForm ? "Close Review Form" : "Write a Review"}</span>
          </button>
        </div>

        {/* Success Message */}
        {successMsg && (
          <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs sm:text-sm text-[#065F46] flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#15803D] flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Interactive Review + Photo Upload Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF8] border border-[#DCE4DF] space-y-5 shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-[#DCE4DF] pb-4">
              <div>
                <h3 className="text-lg font-serif font-bold text-[#0F172A]">
                  Share Your Aquarium Review
                </h3>
                <p className="text-xs text-[#64748B]">
                  Attach up to 3 photos of your setup or maintenance result (optional).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                aria-label="Close review form"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium"
              >
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor={`${formId}-name`}
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
                >
                  Your Name <span className="text-[#15803D]">*</span>
                </label>
                <input
                  id={`${formId}-name`}
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Karthik Shetty"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor={`${formId}-locality`}
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
                >
                  Bengaluru Area <span className="text-[#15803D]">*</span>
                </label>
                <select
                  id={`${formId}-locality`}
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className={inputClass}
                >
                  {BENGALURU_LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${formId}-service`}
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
                >
                  Service Taken
                </label>
                <select
                  id={`${formId}-service`}
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={inputClass}
                >
                  <option value="Custom Aquarium Setup">Custom Aquarium Setup</option>
                  <option value="Routine Maintenance">Routine Maintenance</option>
                  <option value="Deep Clean & Overhaul">Deep Clean &amp; Overhaul</option>
                  <option value="Planted Aquascape Care">Planted Aquascape Care</option>
                  <option value="Marine Fish-Only Care">Marine Fish-Only Care</option>
                  <option value="Monthly AMC Plan">Monthly AMC Plan</option>
                  <option value="Aquarium Relocation">Aquarium Relocation</option>
                </select>
              </div>
            </div>

            {/* Star Rating Selector */}
            <div>
              <span className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1.5">
                Your Rating <span className="text-[#15803D]">*</span>
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 cursor-pointer transition-transform hover:scale-110"
                    aria-label={`Rate ${star} out of 5 stars`}
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? "fill-amber-400 text-amber-500"
                          : "text-[#CBD5E1]"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-semibold text-[#475569]">
                  {rating} / 5
                </span>
              </div>
            </div>

            {/* Review Comment */}
            <div>
              <label
                htmlFor={`${formId}-comment`}
                className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
              >
                Your Review <span className="text-[#15803D]">*</span>
              </label>
              <textarea
                id={`${formId}-comment`}
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell future Bengaluru tank owners how your setup or maintenance visit went..."
                className={inputClass}
              />
            </div>

            {/* Optional Photo Upload */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={`${formId}-photos`}
                  className="text-[11px] uppercase tracking-wider font-semibold text-[#475569]"
                >
                  Upload Tank Photos (Optional · Max {MAX_PHOTOS})
                </label>
                <span className="text-[11px] text-[#64748B]">
                  {photos.length}/{MAX_PHOTOS} selected
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {photos.length < MAX_PHOTOS && (
                  <label
                    htmlFor={`${formId}-photos`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#EFF4F1] border border-dashed border-[#94A89C] text-xs font-semibold text-[#0F172A] cursor-pointer transition-colors"
                  >
                    {uploadingPhotos ? (
                      <Loader2 className="w-4 h-4 animate-spin text-[#15803D]" />
                    ) : (
                      <Camera className="w-4 h-4 text-[#15803D]" />
                    )}
                    <span>{uploadingPhotos ? "Processing..." : "Choose Photos"}</span>
                    <input
                      id={`${formId}-photos`}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                )}

                {photos.map((photo, idx) => (
                  <div
                    key={`${photo.filename}-${idx}`}
                    className="relative w-20 h-16 rounded-lg overflow-hidden border border-[#DCE4DF] bg-white"
                  >
                    <Image
                      src={photo.dataUrl}
                      alt={`Uploaded tank photo ${idx + 1}`}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#0B1F2A]/85 text-white flex items-center justify-center cursor-pointer"
                      aria-label={`Remove photo ${idx + 1}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting || uploadingPhotos}
                className="px-6 py-3 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Review...</span>
                  </>
                ) : (
                  <span>Submit Review</span>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Reviews Grid or Inviting Empty State */}
        {allReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allReviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl bg-[#F8FAF8] border border-[#DCE4DF] p-6 flex flex-col justify-between space-y-4 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= rev.rating
                              ? "fill-amber-400 text-amber-500"
                              : "text-[#CBD5E1]"
                          }`}
                        />
                      ))}
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        rev.verified
                          ? "bg-[#ECFDF5] text-[#15803D] border border-[#A7F3D0]"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {rev.verified ? "Verified Client" : "Pending Approval"}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>

                  {rev.photos && rev.photos.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      {rev.photos.map((photoSrc, i) => (
                        <div
                          key={i}
                          className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]"
                        >
                          <Image
                            src={photoSrc}
                            alt={`${rev.name} aquarium photo ${i + 1}`}
                            fill
                            unoptimized={photoSrc.startsWith("data:")}
                            sizes="120px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#DCE4DF] flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#0F172A] block">{rev.name}</span>
                    <span className="text-[11px] text-[#64748B] flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#15803D]" />
                      {rev.locality} · {rev.service}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#64748B] font-mono">
                    {rev.createdAt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !showForm && (
            <div className="p-8 rounded-2xl bg-[#F8FAF8] border border-dashed border-[#CBD5E1] text-center space-y-3">
              <div className="flex items-center justify-center gap-1 text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <h3 className="text-lg font-serif font-bold text-[#0F172A]">
                Share Your Tank With Bengaluru Aquarists
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] max-w-md mx-auto">
                We only publish authentic reviews from real clients. If we built, cleaned, or relocated your aquarium, leave a review and attach photos of your setup.
              </p>
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="px-5 py-2.5 rounded-lg bg-white hover:bg-[#EFF4F1] border border-[#DCE4DF] text-xs font-bold uppercase tracking-wider text-[#15803D] cursor-pointer transition-colors"
              >
                Write the First Review + Upload Photos
              </button>
            </div>
          )
        )}
      </div>
    </section>
  );
}
