import '../styles/b2b.css'

function B2B() {
  return (
    <section id="b2b" className="b2b-section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">Solving Learning Needs in Regulated Industries</h2>
        <div className="b2b-grid">
          <article className="card b2b-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/medical-cross.svg"
                alt="Medical cross representing healthcare use case"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Healthcare</h3>
            <p>
              Medical professionals can reference clinical guidelines, drug interactions, and
              patient notes without any data leaving the hospital network.
            </p>
          </article>

          <article className="card b2b-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/scales-justice.svg"
                alt="Scales of justice representing legal and compliance use case"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Legal &amp; Compliance</h3>
            <p>
              Lawyers and compliance officers can analyze contracts and regulations with full
              confidence that privileged information never touches a third-party server.
            </p>
          </article>

          <article className="card b2b-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/finance-graph.svg"
                alt="Finance graph representing financial audit use case"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Finance &amp; Audit</h3>
            <p>
              Financial analysts and auditors can work through sensitive reports and filings
              with an AI assistant that keeps all data strictly on-premises.
            </p>
          </article>

          <article className="card b2b-card animate-on-scroll">
            <div className="icon-container">
              <img
                src="/images/icons/shield-defense.svg"
                alt="Shield representing industrial and defense use case"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>
            <h3>Industrial &amp; Defense</h3>
            <p>
              Engineers and defense contractors can access technical documentation and
              specifications in air-gapped or classified environments where cloud tools
              are prohibited.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default B2B
