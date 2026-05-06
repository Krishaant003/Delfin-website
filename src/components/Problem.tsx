import '../styles/problem.css'

function Problem() {
  return (
    <section id="problem" className="problem-section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">The Struggles Students Face Today</h2>
        <div className="problem-grid">
          <article className="card problem-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/overlapping-docs.svg"
                alt="Overlapping documents representing information overload"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Information Overload</h3>
            <p>
              Too many tabs, PDFs, and tools open at once. Switching between sources breaks
              your focus and slows your understanding.
            </p>
          </article>

          <article className="card problem-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/passive-consumption.svg"
                alt="Person passively consuming content without active engagement"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Passive Consumption</h3>
            <p>
              Reading without understanding. Watching without retaining. Most study tools
              deliver content but don't help you actually learn it.
            </p>
          </article>

          <article className="card problem-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/broken-links.svg"
                alt="Broken links representing tool fragmentation"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Tool Fragmentation</h3>
            <p>
              Your notes are in one app, your questions in another, your resources somewhere
              else. No single tool connects your entire study workflow.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Problem
