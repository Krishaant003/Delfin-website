import '../styles/howitworks.css'

function HowItWorks() {
  return (
    <section id="how-it-works" className="how-it-works-section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">Your Study Workflow, Simplified</h2>
        <div className="steps-container">
          <div className="step animate-on-scroll">
            <div className="step-number" aria-hidden="true">01</div>
            <div className="icon-container">
              <img
                src="/images/icons/play-timer.svg"
                alt="Play button with timer representing starting a study session"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Start Session</h3>
            <p>
              Launch Delfin and start a study session. It quietly runs in the background,
              ready when you need it.
            </p>
          </div>

          <div className="step animate-on-scroll">
            <div className="step-number" aria-hidden="true">02</div>
            <div className="icon-container">
              <img
                src="/images/icons/microphone-chat.svg"
                alt="Microphone with chat bubble representing asking a question"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>You Ask</h3>
            <p>
              Ask any question about what you're studying — by voice or text. No need to
              switch apps or copy anything.
            </p>
          </div>

          <div className="step animate-on-scroll">
            <div className="step-number" aria-hidden="true">03</div>
            <div className="icon-container">
              <img
                src="/images/icons/camera-capture.svg"
                alt="Camera icon representing screen capture for context"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Capture</h3>
            <p>
              Delfin captures your screen to understand exactly what you're looking at,
              giving it the context it needs to help you.
            </p>
          </div>

          <div className="step animate-on-scroll">
            <div className="step-number" aria-hidden="true">04</div>
            <div className="icon-container">
              <img
                src="/images/icons/speaker-response.svg"
                alt="Speaker with response wave representing Delfin's answer"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Answer</h3>
            <p>
              Get a clear, contextual explanation — instantly, privately, and without ever
              leaving your study material.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
