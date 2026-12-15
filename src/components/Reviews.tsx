import { ReactGoogleReviews } from "react-google-reviews";
import "react-google-reviews/dist/index.css";
import { config } from "../config";

// Hidden until a Featurable widget ID is set, so the page never shows fake reviews.
export default function Reviews() {
  if (!config.featurableId) return null;
  return (
    <section id="reviews" className="section container">
      <h2>Google reviews</h2>
      <ReactGoogleReviews layout="carousel" featurableId={config.featurableId} />
      <p className="row small">
        {config.googleProfileUrl && (
          <a href={config.googleProfileUrl} target="_blank" rel="noreferrer">Read all reviews on Google</a>
        )}
        {config.googleReviewUrl && (
          <a href={config.googleReviewUrl} target="_blank" rel="noreferrer">Leave a review</a>
        )}
      </p>
    </section>
  );
}
