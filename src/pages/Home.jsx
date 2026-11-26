import { Link } from 'react-router-dom';
import { about, academic, education, job, profile, stack, stats } from '../data.js';
import ContactButton from '../components/ContactButton.jsx';
import {
  ArrowIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PinIcon,
} from '../components/Icons.jsx';

// --i drives the staggered entrance animation.
const order = (i) => ({ '--i': i });

export default function Home() {
  return (
    <div className="wrap">
      <div className="bento">
        {/* Intro */}
        <section className="tile tile--intro" style={order(0)}>
          <div className="intro__head">
            <p className="status">
              <span className="status__dot" /> {profile.availability}
            </p>
            <h1 className="display">{profile.name}</h1>
          </div>
          <p className="intro__role">{profile.headline}</p>
          <p className="lead">{profile.summary}</p>
          <div className="intro__foot">
            <span className="meta">
              <PinIcon /> {profile.location}
            </span>
            <div className="btn-row">
              <ContactButton className="btn btn--primary">
                <MailIcon /> Contact me
              </ContactButton>
            </div>
          </div>
        </section>

        {/* BorrowBuddy feature */}
        <Link id="work" to="/work/borrowbuddy" className="tile tile--bb tile--link" style={order(1)}>
          <div className="bb__text">
            <p className="kicker">Featured project · Case study</p>
            <h2 className="tile__title">BorrowBuddy</h2>
            <p className="muted">
              Community lending platform built on PostgreSQL, Express, React and Node.js. Prevents double bookings under
              concurrent requests using transactions and row-level locking.
            </p>
            <span className="tile__cta">
              Read the case study <ArrowIcon />
            </span>
          </div>
          <div className="bb__frame">
            <div className="bb__scene">
              <img className="bb__layer" style={{ '--n': -1 }} src="/work/borrowbuddy/requests.jpg" alt="" />
              <img className="bb__layer" style={{ '--n': 0 }} src="/work/borrowbuddy/home.jpg" alt="" />
              <img
                className="bb__layer"
                style={{ '--n': 1 }}
                src="/work/borrowbuddy/owner.jpg"
                alt="BorrowBuddy screens: owner requests, home page and borrower requests"
              />
            </div>
          </div>
        </Link>

        {/* Stats */}
        <section className="tile tile--stat tile--years" style={order(2)}>
          <span className="stat__num">{stats.years}</span>
          <span className="stat__label">Years of professional experience</span>
        </section>

        <Link to="/work/borrowbuddy#tests" className="tile tile--stat tile--tests tile--link" style={order(3)}>
          <span className="stat__num">{stats.tests}</span>
          <span className="stat__label">Automated API tests in BorrowBuddy</span>
        </Link>

        <a className="tile tile--social tile--li tile--link" href={profile.linkedin} target="_blank" rel="noreferrer" style={order(4)}>
          <LinkedInIcon width={26} height={26} />
          <span className="social__name">
            LinkedIn <ArrowUpRightIcon />
          </span>
        </a>

        <a className="tile tile--social tile--gh tile--link" href={profile.github} target="_blank" rel="noreferrer" style={order(5)}>
          <GitHubIcon width={26} height={26} />
          <span className="social__name">
            GitHub <ArrowUpRightIcon />
          </span>
        </a>

        {/* Skills */}
        <section id="skills" className="tile tile--stack" style={order(7)}>
          <p className="kicker">Skills</p>
          <div className="stack">
            {stack.map((g) => (
              <div className="stack__group" key={g.group}>
                <h3>{g.group}</h3>
                <ul className="chips">
                  {g.items.map((s) => (
                    <li className="chip" key={s}>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="tile tile--about" style={order(6)}>
          <p className="kicker">About me</p>
          <div className="about">
            {about.map((a) => (
              <div className="about__item" key={a.title}>
                <h3>{a.title}</h3>
                <p className="muted">{a.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="tile tile--exp" style={order(6)}>
          <div className="exp__head">
            <div>
              <p className="kicker">Experience</p>
              <h2 className="tile__title">{job.title}</h2>
              <p className="muted">
                {job.company} · Client: {job.client} · {job.location}
              </p>
            </div>
            <span className="pill">{job.period}</span>
          </div>
          <div className="exp__grid">
            {job.points.map((p) => (
              <div className="exp__item" key={p.title}>
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="tile tile--edu" style={order(8)}>
          <p className="kicker">Education</p>
          <h2 className="tile__title tile__title--sm">{education.degree}</h2>
          <p className="muted">{education.school}</p>
          <p className="muted">{education.period}</p>
          <p className="edu__cgpa">
            CGPA <strong>{education.cgpa}</strong> / 10
          </p>
        </section>

        {/* Academic */}
        <section className="tile tile--acad" style={order(9)}>
          <p className="kicker">Academic projects</p>
          <div className="acad">
            {academic.map((a) => (
              <div key={a.name}>
                <h3>{a.name}</h3>
                <p className="acad__year">{a.year}</p>
                <p className="muted">{a.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="tile tile--contact" style={order(10)}>
          <div>
            <h2 className="display display--sm">Let’s work together.</h2>
            <p className="lead">
              I’m open to full-stack and frontend developer roles. The quickest way to reach me is by email.
            </p>
          </div>
          <div className="contact__actions">
            <ContactButton className="btn btn--light">
              <MailIcon /> Email me
            </ContactButton>
            <a className="btn btn--outline-light" href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon /> Connect on LinkedIn
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
