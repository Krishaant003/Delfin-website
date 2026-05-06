import '../styles/features.css'

function Features() {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">Beyond Traditional Study Tools</h2>
        <div className="features-grid">
          <article className="card feature-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/desktop-offline.svg"
                alt="Desktop computer with no cloud connection, representing offline operation"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Runs Completely Offline</h3>
            <p>
              Delfin runs entirely on your device. No internet connection required — it works
              in libraries, on planes, or anywhere you study. Your workflow never depends on
              someone else's server.
            </p>
          </article>

          <article className="card feature-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/shield-lock.svg"
                alt="Shield with lock representing data privacy and security"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Your Data Stays Private</h3>
            <p>
              Everything you study, every question you ask, every answer you receive — it all
              stays on your machine. No cloud storage, no data collection, no privacy policy
              to worry about.
            </p>
          </article>

          <article className="card feature-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/brain-screen.svg"
                alt="Brain overlaid on a screen representing intelligent screen understanding"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Sees Your Screen. Understands Context.</h3>
            <p>
              Delfin captures what's on your screen and uses it as context for your questions.
              No copy-pasting, no switching apps — just ask, and Delfin already knows what
              you're looking at.
            </p>
          </article>

          <article className="card feature-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/target-focus.svg"
                alt="Target reticle representing focused, distraction-free studying"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Study Without Distractions</h3>
            <p>
              Delfin is designed to stay out of your way. It answers your questions and steps
              back, so you can stay in flow and keep your attention on what matters.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Features
