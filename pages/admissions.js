import Head from 'next/head';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import PhotoGrid from '../components/PhotoGrid';
import SiteFooter from '../components/SiteFooter';
import { admissionSteps, pagePhotos, school } from '../data/site';

export default function Admissions() {
  return (
    <>
      <Head>
        <title>{`Admissions | ${school.name}`}</title>
        <meta name="description" content={`Admissions at ${school.name}. Call ${school.phone}.`} />
      </Head>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Admissions"
          title="Admission enquiries are open."
          text={`For seat availability, class details, documents, and school visit timing, call ${school.phone}.`}
          image={pagePhotos.admissions[0]}
        />
        <section className="admissions">
          <div className="container admission-grid">
            <div>
              <p className="section-label">Process</p>
              <h2>Simple steps to begin admission.</h2>
              <p>
                Parents can contact the school office, visit the campus, submit the required
                information, and complete the admission process after confirmation.
              </p>
              <a className="primary-action dark" href={school.phoneHref}>
                Call {school.phone}
              </a>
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
        <section className="admission-banner">
          <div className="container">
            <p className="section-label">Office Contact</p>
            <h2>{school.phone}</h2>
            <p>{school.place}, Uttar Pradesh {school.pin}</p>
          </div>
        </section>
        <PhotoGrid photos={pagePhotos.admissions} title="Admission Photos" />
      </main>
      <SiteFooter />
    </>
  );
}
