import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

const emptyForm = { name: "", rating: 0, comment: "" };
const copy = {
  ka: {
    brand: "IS კლიმატი",
    back: "მთავარ გვერდზე დაბრუნება",
    title: "თქვენი გამოცდილება სხვებსაც დაეხმარება. ♡",
    intro: "ჩვენი Facebook Reels-ის კომენტარებსა და Google Maps-ზე ბევრი გულწრფელი შეფასებაა. თუ გსურთ, აქაც შეგიძლიათ დატოვოთ შეფასება ან კომენტარი, რათა სხვებმა უკეთ გაიგონ, როგორ მიმდინარეობს მომსახურების პროცესი და რას უნდა ელოდონ ჩვენთან კონსულტაციისას. <3",
    respectful: "გთხოვთ, კომენტარებში იყოთ პატივისცემით და კეთილგანწყობით. კონსტრუქციული კომენტარები ყველას ეხმარება.",
    formTitle: "გაგვიზიარეთ თქვენი გამოცდილება",
    nameLabel: "სახელი",
    namePlaceholder: "მაგალითად: ნინო გ.",
    nameHint: "კონფიდენციალურობისთვის მიუთითეთ მხოლოდ სახელი და გვარის პირველი ასო.",
    ratingLabel: "შეაფასეთ 1-დან 5 ვარსკვლავამდე",
    star: "ვარსკვლავი",
    stars: "ვარსკვლავი",
    commentLabel: "თქვენი კომენტარი",
    commentPlaceholder: "მოგვიყევით თქვენი გამოცდილების შესახებ...",
    previewTitle: "თქვენი კომენტარის წინასწარი ნახვა",
    previewName: "თქვენი სახელი",
    submit: "კომენტარის გამოქვეყნება",
    submitting: "იგზავნება…",
    publicNotice: "გამოქვეყნების შემდეგ კომენტარი ყველასთვის ხილული იქნება.",
    commentsTitle: "მომხმარებლების კომენტარები",
    emptyComments: "ჯერ კომენტარები არ არის. იყავით პირველი, ვინც საკუთარ გამოცდილებას გაგვიზიარებთ.",
    loading: "კომენტარები იტვირთება…",
    errors: {
      missingConfig: "კომენტარის დამატება გამორთულია, რადგან Supabase-ის URL და Publishable key ჯერ არ არის მითითებული .env.local ფაილში. დაამატეთ ისინი და გადატვირთეთ საიტი.",
      load: "კომენტარების ჩატვირთვა ვერ მოხერხდა. სცადეთ მოგვიანებით.",
      submit: "კომენტარის გამოქვეყნება ვერ მოხერხდა. სცადეთ მოგვიანებით.",
      unexpected: "მოთხოვნა ვერ შესრულდა. სცადეთ მოგვიანებით.",
    },
    success: "გმადლობთ! თქვენი კომენტარი გამოქვეყნდა.",
  },
  en: {
    brand: "IS Klimati",
    back: "Return to the main page",
    title: "Your experience can help someone else. ♡",
    intro: "We have many honest reviews in the comments on our Facebook Reels and on Google Maps. If you like, you can also leave a review or comment here, so others can learn what the service process is really like and what to expect from a consultation with us. <3",
    respectful: "Please be respectful and kind. Thoughtful, constructive comments help everyone.",
    formTitle: "Share your experience",
    nameLabel: "Your name",
    namePlaceholder: "For example: Alex M.",
    nameHint: "For privacy, only your first name and the first letter of your surname will be shown.",
    ratingLabel: "Rate your experience from 1 to 5 stars",
    star: "star",
    stars: "stars",
    commentLabel: "Your comment",
    commentPlaceholder: "Tell us about your experience...",
    previewTitle: "Preview of your comment",
    previewName: "Your name",
    submit: "Post comment",
    submitting: "Posting…",
    publicNotice: "Your comment will be visible to everyone after posting.",
    commentsTitle: "Customer comments",
    emptyComments: "No comments yet. Be the first to share your experience.",
    loading: "Loading comments…",
    errors: {
      missingConfig: "Comments are disabled because the Supabase URL and Publishable key are missing from .env.local. Add them and restart the app.",
      load: "Could not load comments. Please try again later.",
      submit: "Could not post your comment. Please try again later.",
      unexpected: "The request could not be completed. Please try again later.",
    },
    success: "Thank you! Your comment has been posted.",
  },
};

function publicDisplayName(value) {
  const parts = value.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2) return parts[0] || "";

  const surnameInitial = Array.from(parts.slice(1).join(" "))[0];
  return `${parts[0]} ${surnameInitial.toLocaleUpperCase()}.`;
}

function AnonymousAvatar() {
  return (
    <span className="community-review-avatar" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21c.3-4.1 3.4-7 7.5-7s7.2 2.9 7.5 7h-15Z" />
      </svg>
    </span>
  );
}

function ReviewsPage() {
  const [language, setLanguage] = useState("ka");
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [submitting, setSubmitting] = useState(false);
  const [errorKey, setErrorKey] = useState(supabase ? "" : "missingConfig");
  const [success, setSuccess] = useState(false);
  const t = copy[language];
  const errorMessage = errorKey ? t.errors[errorKey] || t.errors.unexpected : "";
  const showPreview = Boolean(form.name.trim() || form.comment.trim() || form.rating);

  useEffect(() => {
    if (!supabase) return undefined;
    let active = true;

    async function loadReviews() {
      const { data, error: loadError } = await supabase
        .from("site_reviews")
        .select("id, display_name, rating, comment, created_at")
        .order("created_at", { ascending: false });

      if (!active) return;
      if (loadError) {
        setErrorKey("load");
      } else {
        setReviews(data || []);
      }
      setLoading(false);
    }

    loadReviews().catch(() => {
      if (active) {
        setErrorKey("load");
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!supabase) {
      setErrorKey("missingConfig");
      return;
    }

    setSubmitting(true);
    setErrorKey("");
    setSuccess(false);
    try {
      const { data, error: insertError } = await supabase
        .from("site_reviews")
        .insert({
          display_name: publicDisplayName(form.name),
          rating: form.rating,
          comment: form.comment.trim(),
        })
        .select("id, display_name, rating, comment, created_at")
        .single();

      if (insertError) {
        setErrorKey("submit");
      } else {
        setReviews((current) => [data, ...current]);
        setForm(emptyForm);
        setSuccess(true);
      }
    } catch {
      setErrorKey("unexpected");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={`reviews-page lang-${language}`}>
      <header className="reviews-page-header">
        <a className="reviews-page-brand" href="/" aria-label={t.brand}>
          <span className="brand-logo-crop"><img src="/assets/is-klimati-logo.png" alt="" /></span>
          <span>{t.brand}</span>
        </a>
        <div className="language-switch" aria-label="Language selector">
          <button className={language === "ka" ? "selected" : ""} onClick={() => setLanguage("ka")} aria-pressed={language === "ka"}>ქარ</button>
          <button className={language === "en" ? "selected" : ""} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
        </div>
      </header>

      <main className="reviews-page-main">
        <a className="reviews-back-link" href="/">← {t.back}</a>
        <section className="reviews-intro" aria-labelledby="reviews-page-title">
          <p>{t.intro}</p>
          <span className="reviews-heart" aria-hidden="true">♡</span>
          <h1 id="reviews-page-title">{t.title}</h1>
          <p className="respect-reminder"><span aria-hidden="true">✦</span>{t.respectful}</p>
        </section>

        <section className="review-form-card" aria-labelledby="review-form-title">
          <h2 id="review-form-title">{t.formTitle}</h2>
          <form onSubmit={handleSubmit}>
            <label className="review-field">
              <span>{t.nameLabel}</span>
              <input
                type="text"
                autoComplete="name"
                maxLength={80}
                placeholder={t.namePlaceholder}
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                required
              />
              <small>{t.nameHint}</small>
            </label>

            <fieldset className="review-rating-field">
              <legend>{t.ratingLabel}</legend>
              <div className="review-star-options">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <label className={form.rating >= rating ? "selected" : ""} key={rating}>
                    <input
                      type="radio"
                      name="rating"
                      value={rating}
                      checked={form.rating === rating}
                      onChange={() => setForm((current) => ({ ...current, rating }))}
                      required
                    />
                    <span aria-hidden="true">★</span>
                    <span className="visually-hidden">{rating} {rating === 1 ? t.star : t.stars}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="review-field">
              <span>{t.commentLabel}</span>
              <textarea
                maxLength={1500}
                rows={5}
                placeholder={t.commentPlaceholder}
                value={form.comment}
                onChange={(event) => setForm((current) => ({ ...current, comment: event.target.value }))}
                required
              />
            </label>
            {showPreview && (
              <aside className="review-draft-preview" aria-label={t.previewTitle}>
                <strong>{t.previewTitle}</strong>
                <div className="community-review-topline">
                  <div className="community-review-author">
                    <AnonymousAvatar />
                    <strong>{publicDisplayName(form.name) || t.previewName}</strong>
                  </div>
                  <span className="community-review-rating" aria-label={`${form.rating} ${form.rating === 1 ? t.star : t.stars}`}>
                    {"★".repeat(form.rating)}{"☆".repeat(5 - form.rating)}
                  </span>
                </div>
                {form.comment.trim() && <p>{form.comment}</p>}
              </aside>
            )}
            <p className="review-public-notice">{t.publicNotice}</p>
            <button className="button button-primary review-submit" type="submit" disabled={submitting || !supabase}>
              {submitting ? t.submitting : t.submit}
            </button>
          </form>
          {success && <p className="review-success" role="status">{t.success}</p>}
          {errorMessage && <p className="review-error" role="alert">{errorMessage}</p>}
        </section>

        <section className="community-comments" aria-labelledby="community-comments-title">
          <div className="community-comments-heading">
            <h2 id="community-comments-title">{t.commentsTitle}</h2>
          </div>
          {loading ? (
            <p className="comments-state" role="status">{t.loading}</p>
          ) : reviews.length === 0 ? (
            <p className="comments-state">{t.emptyComments}</p>
          ) : (
            <div className="community-review-list">
              {reviews.map((review) => (
                <article className="community-review" key={review.id}>
                  <div className="community-review-topline">
                    <div className="community-review-author">
                      <AnonymousAvatar />
                      <strong>{review.display_name}</strong>
                    </div>
                    <span className="community-review-rating" aria-label={`${review.rating} ${review.rating === 1 ? t.star : t.stars}`}>
                      {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                    </span>
                  </div>
                  <p>{review.comment}</p>
                  <div className="community-review-footer">
                    <time dateTime={review.created_at}>
                      {new Intl.DateTimeFormat(language === "ka" ? "ka-GE" : "en", { dateStyle: "medium" }).format(new Date(review.created_at))}
                    </time>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default ReviewsPage;
