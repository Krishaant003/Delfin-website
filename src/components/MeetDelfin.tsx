import '../styles/meetdelfin.css'

function MeetDelfin() {
  return (
    <section id="meet-delfin" className="meet-delfin-section">
      <div className="container">
        <div className="meet-delfin-layout">
          <div className="meet-delfin-text animate-on-scroll">
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '24px' }}>
              A Better Way to Study — Meet Delfin
            </h2>
            <p>
              Dolphins are curious, social, and intelligent. They swim beside you — not ahead
              of you, not behind you. That's exactly how Delfin works.
            </p>
            <p>
              Delfin is an AI study companion that lives on your device. It sees your screen,
              understands your context, and answers your questions — all without sending a
              single byte to the cloud.
            </p>
            <p>
              Whether you're studying for an exam, reading a research paper, or working through
              a complex topic, Delfin is right there with you — ready to help the moment you
              need it, invisible when you don't.
            </p>
          </div>

          <div className="meet-delfin-visual animate-on-scroll">
            <img
              src="/images/logo.png"
              alt="Delfin logo"
              className="meet-delfin-logo"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default MeetDelfin
