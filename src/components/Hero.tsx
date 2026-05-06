import '../styles/hero.css'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-content">
        <h1 className="hero-heading animate-on-scroll">
          Your intelligent study companion that sees what you see.
        </h1>
        <p className="hero-subheading animate-on-scroll">
          Ask questions and get explanations, without losing your focus.
        </p>
        <a href="#features" className="btn-primary animate-on-scroll">Get Started</a>
      </div>
    </section>
  )
}

export default Hero
