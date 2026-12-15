const env = import.meta.env;

export const config = {
  gcalEmbedUrl: (env.VITE_GCAL_EMBED_URL as string) || "",
  gcalBookingUrl: (env.VITE_GCAL_BOOKING_URL as string) || "",
  photoFormUrl: (env.VITE_PHOTO_FORM_URL as string) || "",
  featurableId: (env.VITE_FEATURABLE_ID as string) || "",
  googleProfileUrl: (env.VITE_GOOGLE_PROFILE_URL as string) || "",
  googleReviewUrl: (env.VITE_GOOGLE_REVIEW_URL as string) || "",
  email: (env.VITE_EMAIL as string) || "",
  instagramUrl: (env.VITE_INSTAGRAM_URL as string) || "",
  instagramHandle: (env.VITE_INSTAGRAM_HANDLE as string) || "",
  serviceArea: (env.VITE_SERVICE_AREA as string) || "",
};

export type Asset = "Car" | "Aircraft" | "Boat";

export const services: Record<Asset, string[]> = {
  Car: ["Full detail", "Paintless dent removal", "Detail and dent removal", "Not sure, assess it"],
  Aircraft: ["Exterior detail", "Cabin detail", "Full detail", "Not sure, assess it"],
  Boat: ["Hull and deck detail", "Interior detail", "Full detail", "Not sure, assess it"],
};
