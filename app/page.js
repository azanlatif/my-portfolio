import {
  MountainSnow,
  ArrowDown,
  ArrowUpRight,
  MapPin,
  ScanLine,
  AudioLines,
  Route,
  ArrowUp,
} from "lucide-react";
import Contact from "./contact";
const github = "https://github.com/azanlatif";
const projects = [
  [
    "PharmaScan AI",
    "PHARMASCAN-AI-Autonomous-Healthcare-Agent",
    "Scan a handwritten prescription or photograph a medicine to ask questions about it.",
    "Next.js · Gemini",
    ScanLine,
  ],
  [
    "Silent Speak",
    "SILENT-SPEAK",
    "An assistive tool that reads lip movements in real time using computer vision.",
    "Python · OpenCV",
    AudioLines,
  ],
  [
    "Move Muzaffarabad",
    "Move-Muzaffarabad",
    "A mobile project built for people getting around Muzaffarabad, Azad Kashmir.",
    "Kotlin · Android",
    Route,
  ],
];
export default function Home() {
  return (
    <>
      <header id="home">
        <a className="logo" href="#home">
          <MountainSnow size={36} />
          Azan Latif
        </a>
        <nav>
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
        </nav>
        <a className="outline" href="#contact">
          Get in touch <ArrowUpRight />
        </a>
      </header>
      <main>
        <section className="hero">
          <div>
            <small>
              <MapPin size={16} /> Azad Kashmir, Pakistan
            </small>
            <h1>
              Azan Latif<span>.</span>
            </h1>
            <h2>Full-stack developer & AI builder</h2>
            <p>
              I’m a software engineering student building web apps and AI tools
              from the mountains of Kashmir.
            </p>
            <div className="actions">
              <a className="button" href="#projects">
                View projects <ArrowDown />
              </a>
              <a href={github}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.4 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6A4.7 4.7 0 0 1 5.6 8c-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2a4.7 4.7 0 0 1 1.3 3.3c0 4.7-2.8 5.7-5.5 6 .5.4.8 1.2.8 2.3v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 0Z" />
                </svg>
                GitHub <ArrowUpRight />
              </a>
            </div>
          </div>
          <img
            src="/valley.png"
            alt="A hiker overlooking a mountain river in Kashmir"
          />
        </section>
        <section id="projects">
          <div className="row">
            <h3>
              Selected projects<span>.</span>
            </h3>
            <a href={github + "?tab=repositories"}>
              All repositories <ArrowUpRight />
            </a>
          </div>
          <div className="cards">
            {projects.map(([title, url, desc, stack, Icon]) => (
              <a className="card" key={url} href={github + "/" + url}>
                <div className="row">
                  <Icon size={34} />
                  <ArrowUpRight />
                </div>
                <h4>{title}</h4>
                <p>{desc}</p>
                <small>{stack}</small>
              </a>
            ))}
          </div>
        </section>
        <section id="about">
          <img src="/azan.jpg" alt="Azan Latif" />
          <div>
            <h3>
              About me<span>.</span>
            </h3>
            <p>
              I study software engineering at the University of Azad Jammu and
              Kashmir. I work with React, Node.js and MongoDB, and I use Python
              to explore computer vision. My projects start with questions like
              how a camera could help someone communicate without speaking.
            </p>
          </div>
        </section>
        <section id="contact">
          <div>
            <h3>
              Get in touch<span>.</span>
            </h3>
            <p>
              Have a project in mind or a question about my work? Send me a
              message.
            </p>
          </div>
          <Contact />
        </section>
      </main>
      <footer className="row">
        © Azan Latif
        <a href="#home">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
    </>
  );
}
