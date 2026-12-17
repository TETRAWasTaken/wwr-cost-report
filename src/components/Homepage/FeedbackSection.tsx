// Replace with your actual Google Form share link
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSf8pRLU_eYbxE181KaPfceRI8y30cVS2-0SQrcunZW2p_u8RQ/viewform?usp=dialog"

export default function FeedbackSection() {
  return (
    <section id="feedback" className="feedback-section" aria-label="Feedback and Suggestions">
      <div className="feedback-container">
        <div className="feedback-card glass">
          <div className="feedback-text-block">
            <div className="feedback-eyebrow">
              <span className="live-dot" />
              <span className="eyebrow-text">PADDOCK DEBRIEF // CONTINUOUS IMPROVEMENT</span>
            </div>
            <h2 className="feedback-title">
              FEEDBACK &amp; <span className="title-red">SUGGESTIONS</span>
            </h2>
            <p className="feedback-desc">
              Have any feedback or suggestions? Please fill the form to put them forward.
            </p>
          </div>

          <div className="feedback-action">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="feedback-submit-btn"
            >
              <span className="feedback-btn-label">SUBMIT FEEDBACK FORM</span>
              <span className="feedback-btn-arrow">↗</span>
            </a>
            <span className="feedback-note">OPENS GOOGLE FORMS IN A NEW TAB</span>
          </div>
        </div>
      </div>
    </section>
  )
}
