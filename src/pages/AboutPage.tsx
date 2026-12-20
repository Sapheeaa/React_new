import { Link } from 'react-router-dom';

function AboutPage() {
  return (
    <div className="simple-page">
      <span className="catalog-badge">FAN PROJECT</span>

      <h1 className="catalog-title">About the catalog</h1>
      <Link to="/characters" className="about-back-link">
        ← Back to characters
      </Link>
      <p className="about-text">
        A small fan-made catalog of Rick &amp; Morty characters. Search by name, browse pages, and
        open a character to see their details.
      </p>

      <div className="about-card">
        <div className="about-card-label">AUTHOR</div>
        <h2>Sophia</h2>
        <p className="about-text">
          Fullstack student at RS School. This project is the second of nine assignments in the
          React framework part and focuses on client-side routing.{' '}
        </p>
      </div>

      <div className="about-card">
        <div className="about-card-label">COURSE</div>
        <h2>RS School React</h2>
        <p className="about-text">
          Learn more about the course and the program:{' '}
          <a href="https://rs.school/courses/reactjs" target="_blank" rel="noreferrer">
            rs.school/courses/reactjs
          </a>
        </p>
      </div>

      <p className="about-text">
        Character data comes from the Rick and Morty API. This project is not affiliated with the
        show or its creators.
      </p>
    </div>
  );
}

export default AboutPage;
