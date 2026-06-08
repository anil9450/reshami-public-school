export default function PhotoGrid({ photos, title = 'School Photos' }) {
  return (
    <section className="photo-section">
      <div className="container">
        <div className="section-heading">
          <p className="section-label">{title}</p>
          <h2>Moments from Reshami Public School.</h2>
        </div>
        <div className="photo-grid">
          {photos.map((photo, index) => (
            <figure className="photo-card" key={photo}>
              <img src={photo} alt={`Reshami Public School photo ${index + 1}`} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
