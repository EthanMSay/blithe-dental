
import "server-only";
import type { PatientReview } from "@/components/ReviewsCarousel";

type GoogleReview = {
  rating?: number;
  publishTime?: string;
  authorAttribution?: {
    displayName?: string;
  };
  text?: {
    text?: string;
  };
  originalText?: {
    text?: string;
  };
};

type PlaceDetails = {
  reviews?: GoogleReview[];
};

export async function getGoogleReviews(): Promise<PatientReview[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    console.error("Google Places environment variables are missing.");
    return [];
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "reviews",
        },
        next: { revalidate: 86400 },
      }
    );

    if (!response.ok) {
      console.error(
        "Google Places API error:",
        response.status,
        await response.text()
      );
      return [];
    }

    const data: PlaceDetails = await response.json();

    return (data.reviews ?? [])
      .filter(
        (review) =>
          review.rating === 5 &&
          Boolean(review.originalText?.text ?? review.text?.text)
      )
      .sort(
        (a, b) =>
          Date.parse(b.publishTime ?? "") -
          Date.parse(a.publishTime ?? "")
      )
      .slice(0, 3)
      .map((review) => ({
        name: review.authorAttribution?.displayName ?? "Google Reviewer",
        rating: 5,
        source: "Google" as const,
        text: review.originalText?.text ?? review.text?.text ?? "",
      }));
  } catch (error) {
    console.error("Failed to fetch Google reviews:", error);
    return [];
  }
}
