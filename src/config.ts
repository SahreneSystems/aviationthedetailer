const env = import.meta.env;

export const config = {
  gcalEmbedUrl: (env.VITE_GCAL_EMBED_URL as string) || "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0Gr0j2NmFAuuZLvnlwTF5RKtHNUHqVqO4R62IlggYFR5Q6BrfgRsa5uBakUf-7I7B1aoRITPM3?gv=true",
  gcalBookingUrl: (env.VITE_GCAL_BOOKING_URL as string) || "https://calendar.app.google/HPoxnMkGKiXPTfQAA",
  photoFormUrl: (env.VITE_PHOTO_FORM_URL as string) || "",
  featurableId: (env.VITE_FEATURABLE_ID as string) || "",
  googleProfileUrl: (env.VITE_GOOGLE_PROFILE_URL as string) || "",
  googleReviewUrl: (env.VITE_GOOGLE_REVIEW_URL as string) || "",
  email: (env.VITE_EMAIL as string) || "aviationxthedetailer@icloud.com",
  instagramUrl: (env.VITE_INSTAGRAM_URL as string) || "https://www.instagram.com/aviation_ex_the_detailer/",
  instagramHandle: (env.VITE_INSTAGRAM_HANDLE as string) || "@aviation_ex_the_detailer",
  serviceArea: (env.VITE_SERVICE_AREA as string) || "",
};

// Set to false if the dark calendar looks wrong; the embed then shows Google's own light styling.
export const darkEmbed = true;

export type Asset = "Car" | "Aircraft" | "Boat";

export const services: Record<Asset, string[]> = {
  Car: ["Full detail", "Paintless dent removal", "Detail and dent removal", "Not sure, assess it"],
  Aircraft: ["Exterior detail", "Cabin detail", "Full detail", "Not sure, assess it"],
  Boat: ["Hull and deck detail", "Interior detail", "Full detail", "Not sure, assess it"],
};