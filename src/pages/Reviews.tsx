import { ArrowUpRight, Star } from "lucide-react";
import { Link } from "react-router";
import Seo from "@/components/Seo";
import { breadcrumbSchema } from "@/lib/seo-schema";
import Layout from "@/components/Layout";
import GoogleReviewCard from "@/components/GoogleReviewCard";
import GoogleIcon from "@/components/icons/GoogleIcon";
import { SITE } from "@/data/site";
import { GOOGLE_REVIEWS } from "@/data/reviews";
import { useGoogleRating } from "@/components/useGoogleRating";

export default function Reviews() {
  const rating = useGoogleRating();
  const score = rating.average.toFixed(1);
  return (
    <Layout>
      <Seo
        title={`Reviews of My Gadgets Whitton, Twickenham — ${score} from ${rating.count} Google reviews`}
        description={`${score} stars from ${rating.count} Google reviews for ${SITE.name}. Read customer experiences of our local repair shop at 23 High Street, Whitton, Twickenham.`}
        path="/reviews/"
        schema={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/reviews/" },
          ]),
        ]}
      />
      <section className="container-12 section-pad lg-reviews-page">
        <div className="lg-reviews-intro">
          <div>
            <h1 className="display-l">
              Kind words.
              <br />
              From our customers.
            </h1>
            <p className="lg-reviews-lede">
              The {score} rating from{" "}
              {rating.count} reviews is Google’s rating for the shop at
              23 High Street, Whitton, Twickenham. See{" "}
              <Link to="/repairs/macbook/">MacBook repair</Link>,{" "}
              <Link to="/repairs/console/">console repair</Link> and the{" "}
              <Link to="/shop/">refurbished MacBook shop</Link>.
            </p>
          </div>
          <div className="lg-google-rating-card">
            <div>
              <GoogleIcon size={26} />
              <span>My Gadgets Whitton</span>
            </div>
            <strong>
              {score}
              <span>/ 5</span>
            </strong>
            <div className="lg-stars" aria-label={`${score} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  size={20}
                  fill="currentColor"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p>Based on {rating.count} Google reviews</p>
            <a
              href={rating.profileUrl}
              target="_blank"
              rel="noopener"
              className="lg-text-link"
            >
              Read all {rating.count} reviews <ArrowUpRight size={17} />
            </a>
            <small>Rating checked {rating.checkedOn}</small>
          </div>
        </div>
        <div className="lg-reviews-heading">
          <h2 className="h2">Customer experiences</h2>
          <p>
            Selected reviews from Google. Visit our profile for the latest
            feedback.
          </p>
        </div>
        <div className="review-grid">
          {GOOGLE_REVIEWS.map((review) => (
            <GoogleReviewCard key={review.name} review={review} clamp={false} />
          ))}
        </div>
        <div className="lg-review-invite">
          <div>
            <h2 className="h2">Visited us recently?</h2>
            <p>
              We’d love to hear how it went. Your feedback helps the next person
              find their local repair shop.
            </p>
          </div>
          <a
            href={SITE.reviewHref}
            target="_blank"
            rel="noopener"
            className="lg-button lg-button-dark"
          >
            Share your experience on Google <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </Layout>
  );
}
