
import { useParams, Link } from "react-router-dom";

const lodges = [
  {
    id: 1,
    name: "Royal Students Lodge",
    location: "Ihiagwa",
    type: "Self-contained",
    price: 350000,
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1000",
    description: "A comfortable demonstration accommodation for students around FUTO.",
    facilities: ["Water Supply", "Electricity", "Security", "Parking Space"],
  },
  {
    id: 2,
    name: "Green Valley Hostel",
    location: "Eziobodo",
    type: "Shared Apartment",
    price: 180000,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000",
    description: "An affordable demonstration apartment for students.",
    facilities: ["Water Supply", "Electricity", "Shared Kitchen"],
  },
  {
    id: 3,
    name: "Campus View Apartments",
    location: "Umuchima",
    type: "Self-contained",
    price: 420000,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000",
    description: "A modern demonstration apartment with convenient facilities.",
    facilities: ["Water Supply", "Electricity", "Security"],
  },
];

function LodgeDetails() {

  const { id } = useParams();

  const lodge = lodges.find(
    (item) => item.id === Number(id)
  );

  if (!lodge) {
    return <h2>Accommodation not found.</h2>;
  }

  return (
    <div className="details-page">

      <Link to="/lodges" className="back-link">
        ← Back to Lodges
      </Link>

      <img
        src={lodge.image}
        alt={lodge.name}
        className="details-image"
      />

      <div className="details-content">

        <span className="lodge-type">
          {lodge.type}
        </span>

        <h1>{lodge.name}</h1>

        <p>{lodge.location}, Near FUTO</p>

        <h2>
          ₦{lodge.price.toLocaleString("en-NG")}/year
        </h2>

        <h3>About this accommodation</h3>

        <p>{lodge.description}</p>

        <h3>Available Facilities</h3>

        <ul>
          {lodge.facilities.map((facility) => (
            <li key={facility}>{facility}</li>
          ))}
        </ul>

        <button className="register-btn">
          Request Inspection
        </button>

      </div>

    </div>
  );
}

export default LodgeDetails;
