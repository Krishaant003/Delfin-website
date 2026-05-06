import '../styles/roadmap.css'

function Roadmap() {
  return (
    <section id="roadmap" className="roadmap-section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">What’s Next for Delfin</h2>
        <div className="roadmap-grid">
          <article className="card roadmap-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/memory-brain.svg"
                alt="Brain with memory nodes representing extended memory capability"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Longer Memory</h3>
            <p>
              Delfin will remember more of your study sessions, building a richer understanding
              of your learning history and preferences over time.
            </p>
          </article>

          <article className="card roadmap-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/subjects-book.svg"
                alt="Open book representing subject-specific tuning"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>More Subjects, Tuned</h3>
            <p>
              Specialized models fine-tuned for medicine, law, engineering, and more — so
              Delfin speaks your subject's language with precision.
            </p>
          </article>

          <article className="card roadmap-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/collaborative-users.svg"
                alt="Two users collaborating representing collaborative study mode"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Collaborative Mode</h3>
            <p>
              Study with friends using a shared local session. Ask questions together, share
              context, and learn as a group — all still offline.
            </p>
          </article>

          <article className="card roadmap-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/rocket-model.svg"
                alt="Rocket representing faster and smarter AI models"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Smarter, Faster Models</h3>
            <p>
              As local AI hardware improves, Delfin will ship updated models that are faster,
              more accurate, and more capable — with no subscription required.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Roadmap
