import Head from 'next/head';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import PhotoGrid from '../components/PhotoGrid';
import SiteFooter from '../components/SiteFooter';
import { academics, pagePhotos, school } from '../data/site';

export default function Academics() {
  return (
    <>
      <Head>
        <title>{`Academics | ${school.name}`}</title>
        <meta name="description" content={`Academics and learning at ${school.name}.`} />
      </Head>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Academics"
          title="Classroom learning with activities, practice, and attention."
          text="From early learning to senior preparation, students receive steady academic support with activities that build confidence and understanding."
          image={pagePhotos.academics[0]}
        />
        <section className="academics">
          <div className="container">
            <div className="section-heading">
              <p className="section-label">Classes</p>
              <h2>Academic support for every stage.</h2>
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
        <section className="split-page">
          <div className="container split-grid">
            <div className="content-card">
              <p className="section-label">Learning Method</p>
              <h2>Practice, participation, and progress.</h2>
            </div>
            <div className="two-column-list">
              <span>Daily reading and writing practice</span>
              <span>Maths and science concept clarity</span>
              <span>Activity-based learning for young children</span>
              <span>Regular revision and class interaction</span>
              <span>Cultural, art, and speech participation</span>
              <span>Guidance from teachers and school staff</span>
            </div>
          </div>
        </section>
        <PhotoGrid photos={pagePhotos.academics} title="Academic Photos" />
      </main>
      <SiteFooter />
    </>
  );
}
