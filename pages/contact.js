import Head from 'next/head';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import PhotoGrid from '../components/PhotoGrid';
import SiteFooter from '../components/SiteFooter';
import { pagePhotos, school } from '../data/site';

export default function Contact() {
  return (
    <>
      <Head>
        <title>{`Contact | ${school.name}`}</title>
        <meta name="description" content={`Contact ${school.name}. Phone ${school.phone}.`} />
      </Head>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Call or visit Reshami Public School."
          text={`${school.name} is located at ${school.place}, Uttar Pradesh ${school.pin}.`}
          image={pagePhotos.contact[0]}
        />
        <section className="contact">
          <div className="container contact-grid">
            <div>
              <p className="section-label">Reach Us</p>
              <h2>{school.name}</h2>
              <p className="contact-lead">
                {school.place}, Uttar Pradesh {school.pin}
              </p>
            </div>
            <div className="contact-card contact-page-card">
              <a href={school.phoneHref}>
                <small>Phone / WhatsApp</small>
                <strong>{school.phone}</strong>
              </a>
              <div>
                <small>Location</small>
                <strong>{school.place}</strong>
              </div>
              <div>
                <small>PIN Code</small>
                <strong>{school.pin}</strong>
              </div>
              <a href="/admissions">
                <small>Admission Enquiry</small>
                <strong>Open admissions page</strong>
              </a>
            </div>
          </div>
        </section>
        <PhotoGrid photos={pagePhotos.contact} title="Campus Photos" />
      </main>
      <SiteFooter />
    </>
  );
}
