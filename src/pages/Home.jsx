
import { Link } from "react-router-dom";
import './Home.css'
function Home() {
  const locations = [
    "Ihiagwa",
    "Eziobodo",
    "Umuchima",
    "Obinze",
    "Mgbirichi"
  ];

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">STUDENT ACCOMMODATION FINDER</p>

          <h1>Find Your Space. Feel at Home.</h1>

          <p>
            Discover accommodation around FUTO and its
            surrounding communities.
          </p>

          <Link to="/lodges" className="btn btn-primary">
            Explore Accommodation
          </Link>
        </div>
      </section>

      <section className="section" id="about">
        <h2>Find Accommodation Around FUTO</h2>

        <p>
          Students Lodge helps students discover accommodation
          options by location, room type and budget.
        </p>

        <div className="location-grid">
          {locations.map((location) => (
            <Link
              key={location}
              to={`/lodges?location=${encodeURIComponent(location)}`}
              className="location-card"
            >
              {location}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;