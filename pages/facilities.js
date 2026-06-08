import Head from 'next/head';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import PhotoGrid from '../components/PhotoGrid';
import SiteFooter from '../components/SiteFooter';
import { facilities, pagePhotos, school } from '../data/site';

export default function Facilities() {
  return (
    <>
      <Head>
        <title>{`Facilities | ${school.name}`}</title>
        <meta name="description" content={`Facilities and campus life at ${school.name}.`} />
      </Head>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Facilities"
          title="Campus spaces for study, play, activity, and school life."
          text="The school provides classrooms, activity spaces, transport support, sports events, and a safe environment for students."
          image={pagePhotos.facilities[0]}
        />
        <section className="facilities">
          <div className="container">
            <div className="section-heading align-left">
              <p className="section-label">Facilities</p>
              <h2>Practical support for daily school routine.</h2>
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
        <section className="campus-section">
          <div className="container campus-grid">
            <div className="campus-photo">
              <img src="/campus.jpeg" alt="Reshami Public School campus building" />
            </div>
            <div className="campus-panel">
              <p className="section-label">Campus</p>
              <h2>A bright campus for learning and movement.</h2>
              <div className="highlight-list">
                <span>School building</span>
                <span>Transport support</span>
                <span>Events and stage activities</span>
                <span>Sports participation</span>
              </div>
            </div>
          </div>
        </section>
        <PhotoGrid photos={pagePhotos.facilities} title="Facility Photos" />
      </main>
      <SiteFooter />
    </>
  );
}
