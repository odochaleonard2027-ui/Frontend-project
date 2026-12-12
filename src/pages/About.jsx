import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div>
      <section className='text'>
        <div className='texts'>
          <h1>About Us</h1>
          
          <div className='text-one'>
            <h1>Welcome to Student Lodge and Accommodation Finder (SLAF), your Home Near Campus</h1>
            <p>
              Finding the perfect place to live while studying shouldn't be a stressful chore. At Student Lodge and Accommodation Finder (SLAF), we bridge the gap between students and safe, affordable, and comfortable off-campus accommodation. Whether you are a fresher looking for your very first student lodge or a final-year student seeking a quiet environment to focus on your project, we’ve got you covered. We list verified student lodges, self-contain apartments, and shared rooms situated right around FUTO. Our platform is built by people who understand student life, designed to help you secure a great place to stay with zero stress and zero agent scams.
            </p>
          </div>

          <div className='text-two'>
            <h1>Our Mission</h1>
            <p>
              Our mission is simple: To make student housing accessible, safe, and transparent. We believe that your living conditions directly impact your academic success. By providing clear listings, honest pricing, and direct communication, we ensure you can focus on what matters most—your education—while we handle your comfort.
            </p>
          </div>

          <div className='text-three'>
            <h1>Why Choose Our Student Lodges?</h1>
            <ul className="benefits-list">
              <li><strong>100% Verified Properties:</strong> Every single lodge listed on our platform is physically inspected by our team. No fake photos, no non-existent apartments. What you see is exactly what you get.</li>
              <li><strong>Student-Friendly Budgeting:</strong> We filter properties based on student pockets. From premium self-contain units with constant power to budget-friendly shared apartments, we have options for everyone.</li>
              <li><strong>Proximity to Campus:</strong> We prioritize locations that save you transport costs. Most of our listed lodges are within walking distance or a short, cheap shuttle ride to the lecture halls.</li>
              <li><strong>Safety & Amenities First:</strong> We explicitly highlight essential student needs: 24/7 security, reliable water supply, power backup options, and strong cellular/Wi-Fi network coverage for your online classes and research.</li>
            </ul>
          </div>

          <div className='text-four'>
            <h1>How It Works for Students</h1>
            <ol>
              <li><strong>Search & Filter:</strong> Browse through our updated catalog of lodges near your campus. Filter by price, room type (Single room, Self-contain, 2-Bedroom), or specific amenities like running water or solar power.</li>
              <li><strong>Virtual or Physical Tour:</strong> Look through high-quality photos and detailed descriptions. If you like a place, you can schedule a quick physical inspection or proceed online.</li>
              <li><strong>Secure Your Space:</strong> Connect safely with verified landlords or caretakers through our system, pay securely, and get your keys. No hidden "agent/agreement" shock fees.</li>
            </ol>
          </div>

          <div className='text-five'>
            <h1>Are You a Lodge Owner or Landlord?</h1>
            <p>
              We don't just help students find homes; we help property owners fill their rooms with reliable student tenants. If you own a student villa or lodge near campus, list your property with us today to enjoy consistent occupancy, vetted student occupants, and seamless management.
            </p>
            <div className="cta-buttons">
              <Link to="/LodgesDetails" className='btn-link'>
                <button className='btn'>Details on property</button>
              </Link>
              <Link to="/FindLodges" className='btn-link'>
                <button className='btn'>FindLodge</button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
