import Head from 'next/head';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import PhotoGrid from '../components/PhotoGrid';
import SiteFooter from '../components/SiteFooter';
import { pagePhotos, school } from '../data/site';

export default function About() {
  return (
    <>
      <Head>
        <title>{`About | ${school.name}`}</title>
        <meta name="description" content={`About ${school.name}, ${school.place}.`} />
      </Head>
      <Navbar />
      <main>
        <PageHero
          eyebrow="About"
          title="A school rooted in values, confidence, and care."
          text="Reshami Public School supports children with disciplined academics, cultural activities, sports, and a warm connection between teachers, students, and parents."
          image={pagePhotos.about[0]}
        />
        <section className="split-page">
          <div className="container split-grid">
            <div>
              <p className="section-label">Our School</p>
              <h2>Learning feels stronger when children feel seen.</h2>
            </div>
            <div className="content-card">
              <p>
                Located at {school.place}, {school.pin}, Reshami Public School serves families
                who want a balanced education: strong classroom learning, good manners, cultural
                participation, and regular guidance.
              </p>
              <p>
                The school environment encourages students to speak confidently, respect others,
                take part in school events, and develop habits that support lifelong learning.
              </p>
            </div>
          </div>
        </section>
        <section className="values-section">
          <div className="container value-grid">
            {['Discipline', 'Respect', 'Confidence', 'Creativity'].map((value) => (
              <article className="value-card" key={value}>
                <h3>{value}</h3>
                <p>Every school activity is planned to help students grow with {value.toLowerCase()}.</p>
              </article>
            ))}
          </div>
        </section>
        <PhotoGrid photos={pagePhotos.about} title="About Photos" />
      </main>
      <SiteFooter />
    </>
  );
}
