
import { Link, useParams } from "react-router-dom";
import { lodges, formatPrice } from "../data/lodge";
import './LodgesDetails.css'
function LodgeDetails() {
  const { id } = useParams();

  const lodge = lodges.find((item) => item.id === id);

  if (!lodge) {
    return (
      <section className="section">
        <h1>Accommodation Not Found</h1>
        <Link to="/lodges">Return to accommodation listings</Link>
      </section>
    );
  }

  return (
    <section className="section details-page">
      <Link to="/lodges" className="back-link">
        ← Back to Listings
      </Link>

      <div className="details-placeholder">
        DEMONSTRATION PROPERTY PHOTO
      </div>

      <div className="details-content">
        <p className="demo-notice">
          Demonstration property. Availability and details
          have not been verified.
        </p>

        <h1>{lodge.name}</h1>

        <p><strong>Location:</strong> {lodge.location}</p>
        <p><strong>Accommodation:</strong> {lodge.type}</p>
        <p><strong>Room:</strong> {lodge.rooms}</p>

        <h2>{formatPrice(lodge.price)} per year and three months</h2>

        <h3>Description</h3>
        <p>{lodge.description}</p>

        <h3>Facilities</h3>

        <ul>
          {lodge.amenities.map((facility) => (
            <li key={facility}>{facility}</li>
          ))}
        </ul>

        <p className="notice">
          Inspection requests and landlord contact will be
          connected in a later development lesson.
        </p>
      </div>
    </section>
  );
}

export default LodgeDetails;