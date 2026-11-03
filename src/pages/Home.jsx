
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">

          <p className="small-heading">
            YOUR COMFORT, OUR PRIORITY
          </p>

          <h1>
            Find Your Perfect
            <span> Student Accommodation</span>
          </h1>

          <p className="hero-text">
            Discover affordable and comfortable lodges
            around FUTO. Your next home is just a search away.
          </p>

          <Link to="/lodges" className="hero-btn">
            Explore Accommodation
          </Link>

        </div>
      </section>

      <section className="about-section">
        <h2>Welcome to Students Lodge</h2>

        <p>
          We help FUTO students discover accommodation
          that suits their needs and budgets.
        </p>

        <Link to="/lodges" className="hero-btn">
          Find a Lodge
        </Link>
      </section>

    </div>
  );
}

export default Home;
