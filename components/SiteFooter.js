import { school } from '../data/site';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>{school.name}</strong>
          <span>{school.place} {school.pin}</span>
        </div>
        <a href={school.phoneHref}>{school.phone}</a>
      </div>
    </footer>
  );
}
