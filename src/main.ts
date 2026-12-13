import './style.css'
import Lenis from 'lenis'
import { gsap } from 'gsap'

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  <div class="portfolio">

    <nav class="navbar">
      <a href="#" class="brand">PR<span>.</span></a>

      <div class="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" class="nav-contact">Let's Talk ↗</a>
    </nav>

    <section class="hero" id="home">

      <div class="hero-content">
        <p class="eyebrow">HELLO, I'M</p>

        <h1>PRATHISHA<span> RAJESH.</span></h1>

        <h2>Building ideas into <span>reality.</span></h2>

        <p class="description">
          Information Technology Student · Developer · Creative Thinker
          <br>
          Passionate about technology, creativity and solving real-world problems.
        </p>

        <div class="hero-buttons">
          <a href="#projects" class="primary-btn">Explore My Work ↗</a>
          <a href="#about" class="secondary-btn">More About Me</a>
        </div>

        <div class="social-text">
          AVAILABLE FOR OPPORTUNITIES
          <span>●</span>
        </div>
      </div>

      <div class="hero-visual">
        <div class="image-frame">
          <img
            src="/prathisha-portfolio-new/images/prathi%20pic.jpeg"
            alt="Prathisha Rajesh"
            class="profile-photo"
          >
        </div>

        <div class="floating-tag tag-one">Java ✦</div>
        <div class="floating-tag tag-two">Python ✦</div>
        <div class="floating-tag tag-three">Creative Mind ✦</div>
      </div>

      <div class="scroll-text">SCROLL TO EXPLORE ↓</div>
    </section>

    <section class="about section" id="about">
      <p class="section-label">01 / ABOUT ME</p>
      <h2>A little about <span>myself.</span></h2>
      <p>
        I'm Prathisha Rajesh, an Information Technology student who loves
        exploring technology, developing projects and learning
        new things.
      </p>
    </section>

    <section class="skills section" id="skills">

      <p class="section-label">02 / EXPERTISE</p>
      <h2>My <span>Tech Universe.</span></h2>

      <p class="orbit-description">
        A collection of technologies that keep me moving forward.
      </p>

      <div class="orbit-scene">

        <div class="orbit-ring ring-one"></div>
        <div class="orbit-ring ring-two"></div>

        <div class="orbit-center">
          <img
            src="/prathisha-portfolio-new/images/prathi%20pic.jpeg"
            alt="Prathisha Rajesh"
          >
          <div class="center-caption">
            <span>THE DEVELOPER</span>
            <strong>PRATHISHA</strong>
          </div>
        </div>

        <div class="orbit-track">

          <div class="skill-item" style="--angle: 0deg">
            <span>C</span>
          </div>

          <div class="skill-item" style="--angle: 36deg">
            <span>C++</span>
          </div>

          <div class="skill-item" style="--angle: 72deg">
            <span>Java</span>
          </div>

          <div class="skill-item" style="--angle: 108deg">
            <span>Python</span>
          </div>

          <div class="skill-item" style="--angle: 144deg">
            <span>HTML</span>
          </div>

          <div class="skill-item" style="--angle: 180deg">
            <span>CSS</span>
          </div>

          <div class="skill-item" style="--angle: 216deg">
            <span>JavaScript</span>
          </div>

          <div class="skill-item" style="--angle: 252deg">
            <span>TypeScript</span>
          </div>

          <div class="skill-item" style="--angle: 288deg">
            <span>SQL</span>
          </div>

          <div class="skill-item" style="--angle: 324deg">
            <span>React</span>
          </div>

        </div>

      </div>

      <p class="orbit-footer">
        ALWAYS LEARNING · ALWAYS BUILDING
      </p>

    </section>

    <section class="projects section" id="projects">
      <p class="section-label">03 / SELECTED WORK</p>
      <h2>Things I've <span>built.</span></h2>

      <div class="project-card">
        <p>01 — EMERGENCY RESPONSE</p>
        <h3>CrisisChain</h3>
        <p>An emergency reporting and response platform.</p>
      </div>

      <div class="project-card">
        <p>02 — ARTIFICIAL INTELLIGENCE</p>
        <h3>Autonomous Fraud Detection Agent</h3>
        <p>An intelligent project focused on fraud detection.</p>
      </div>
    </section>

    <section class="contact section" id="contact">
      <p class="section-label">04 / GET IN TOUCH</p>
      <h2>Let's create something <span>great.</span></h2>
      <a href="mailto:YOUR_EMAIL@gmail.com" class="primary-btn">
        Contact Me ↗
      </a>
    </section>

    <footer>
      <p>© 2026 PRATHISHA RAJESH ALL RIGHTS RESERVED.</p>
      <p>DESIGNED WITH CREATIVITY ✦</p>
    </footer>

    <!-- INTERACTIVE MINI PRATHISHA -->

    <div class="mini-character" id="miniCharacter">

      <div class="mini-speech" id="miniSpeech" role="status" aria-live="polite">
        Hey! Welcome to Prathisha's world! ✨
      </div>

      <button
        class="mini-character-button"
        id="miniCharacterButton"
        type="button"
        aria-label="Talk to Mini Prathisha"
        title="Click to talk to Mini Prathisha"
      >
        <img
          src="/prathisha-portfolio-new/images/mini-me.png.jpeg"
          alt="Mini Prathisha"
        >
      </button>

    </div>

  </div>
`

// MINI PRATHISHA INTERACTION

const miniCharacter =
  document.querySelector<HTMLDivElement>('#miniCharacter')!

const miniSpeech =
  document.querySelector<HTMLDivElement>('#miniSpeech')!

const miniButton =
  document.querySelector<HTMLButtonElement>('#miniCharacterButton')!

const miniMessages = [
  "Hey! Welcome to Prathisha's world! ✨",
  "Have a look at her projects! 💻",
  "Thanks for visiting! Stay awesome! 💗",
  "Keep exploring. There's more to see! 🚀",
  "A curious mind makes great things happen! 🌟",
  "Don't forget to check out the skills section! 💡",
  "Want to connect? Visit the contact section! 👋"
]

let messageIndex = 0
let speechTimeout: number | undefined

function showMiniMessage(message: string) {

  miniSpeech.textContent = message

  miniCharacter.classList.add(
    'show-message',
    'is-waving'
  )

  if (speechTimeout) {
    window.clearTimeout(speechTimeout)
  }

  speechTimeout = window.setTimeout(() => {

    miniCharacter.classList.remove(
      'show-message',
      'is-waving'
    )

  }, 5000)
}

// CLICK TO INTERACT

miniButton.addEventListener('click', () => {

  const message = miniMessages[messageIndex]

  showMiniMessage(message)

  messageIndex =
    (messageIndex + 1) % miniMessages.length

})

// FIRST GREETING

window.setTimeout(() => {

  showMiniMessage(miniMessages[0])

}, 1200)


// SMOOTH SCROLLING

const lenis = new Lenis()

function raf(time: number) {

  lenis.raf(time)

  requestAnimationFrame(raf)

}

requestAnimationFrame(raf)


// ENTRANCE ANIMATIONS

gsap.from('.hero-content > *', {

  y: 35,
  opacity: 0,
  duration: 1,
  stagger: 0.15,
  ease: 'power3.out'

})

gsap.from('.hero-visual', {

  x: 60,
  opacity: 0,
  duration: 1.2,
  ease: 'power3.out',
  delay: 0.3

})

gsap.from('.orbit-scene', {

  y: 40,
  opacity: 0,
  duration: 1.2,
  ease: 'power3.out'

})