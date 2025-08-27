import React, { useState } from "react";

function About() {
  const [details, setDetails] = useState(false);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">About Us</h2>
      <div className="accordion" id="aboutAccordion">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button 
              className="accordion-button" 
              type="button" 
              onClick={() => setDetails(!details)}
            >
              {details ? "Hide Details" : "Show Details"}
            </button>
          </h2>
          {details && (
            <div className="accordion-collapse collapse show">
              <div className="accordion-body">
                iNotebook is built using <strong>MERN Stack</strong> (MongoDB, Express, React, Node.js).  
                It helps you manage your notes in a modern and secure way 🚀
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default About;
