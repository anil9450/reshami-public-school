import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import PhotoGrid from '../components/PhotoGrid';
import SiteFooter from '../components/SiteFooter';
import { academics, admissionSteps, facilities, pagePhotos, school } from '../data/site';

const pageCards = [
  ['About', '/about', 'Meet the school, its values, and the caring environment behind daily learning.', pagePhotos.about[0]],
  ['Academics', '/academics', 'Explore class-wise learning, activities, classroom practice, and student growth.', pagePhotos.academics[0]],
  ['Facilities', '/facilities', 'See campus spaces, transport, sports, events, classrooms, and student support.', pagePhotos.facilities[0]],
  ['Admissions', '/admissions', 'Know the admission process, contact details, and how to begin an enquiry.', pagePhotos.admissions[0]],
  ['Contact', '/contact', 'Call or visit Reshami Public School at Atariya, Dharammarpur, Ghazipur.', pagePhotos.contact[0]],
];

export default function Home() {
  return (
    <>
      <Head>
        <title>{school.name} | Atariya, Dharammarpur, Ghazipur</title>
        <meta
          name="description"
          content={`${school.name}, ${school.place} ${school.pin}. Admissions and school enquiries: ${school.phone}.`}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />

      <main>
        <section className="hero" id="home">
          <div className="hero-media" aria-hidden="true">
            <img src="/campus.jpeg" alt="" />
          </div>
          <div className="hero-shade" />
          <div className="hero-inner">
            <div className="hero-copy">
              <img className="hero-logo" src="/logo.jpeg" alt="Reshami Public School logo" />
              <p className="kicker">Admissions Open</p>
              <h1>{school.name}</h1>
              <p className="hero-subtitle">
                Quality education with discipline, values, activities, and care at {school.place} {school.pin}.
              </p>
              <div className="hero-actions">
                <a className="primary-action" href={school.phoneHref}>
                  Call {school.phone}
                </a>
                <Link className="secondary-action" href="/admissions">
                  Admission Details
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="intro-band">
          <div className="container intro-grid">
            <div>
              <p className="section-label">Welcome</p>
              <h2>A complete school website with separate pages for every important section.</h2>
            </div>
            <div className="intro-text">
              <p>
                Reshami Public School brings academics, activities, cultural values, sports,
                and parent support together in one caring campus environment.
              </p>
              <p>
                Use the pages below to explore the school, see real event photos, and contact
                the office for admission enquiries.
              </p>
            </div>
          </div>
        </section>

        <section className="page-links-section">
          <div className="container">
            <div className="route-grid">
              {pageCards.map(([title, href, text, image]) => (
                <Link className="route-card" href={href} key={href}>
                  <img src={image} alt="" />
                  <span>{title}</span>
                  <p>{text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="academics">
          <div className="container">
            <div className="section-heading">
              <p className="section-label">Academics</p>
              <h2>Learning support from early classes to senior preparation.</h2>
            </div>
            <div className="academic-grid">
              {academics.map((item) => (
                <article className="academic-card" key={item.title}>
                  <span>{item.range}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="facilities">
          <div className="container">
            <div className="section-heading align-left">
              <p className="section-label">Facilities</p>
              <h2>Everything students need for disciplined, active school life.</h2>
            </div>
            <div className="facility-grid">
              {facilities.map(([title, text]) => (
                <article className="facility-item" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="admissions">
          <div className="container admission-grid">
            <div>
              <p className="section-label">Admissions</p>
              <h2>Start the admission enquiry with one call.</h2>
              <p>
                For seat availability, class details, required documents, and school visit
                timing, contact the office directly.
              </p>
              <Link className="primary-action dark" href="/admissions">
                View Admission Page
              </Link>
            </div>
            <div className="steps">
              {admissionSteps.map(([title, text], index) => (
                <div className="step" key={title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PhotoGrid photos={pagePhotos.life} title="School Life" />
      </main>

      <SiteFooter />
    </>
  );
}
