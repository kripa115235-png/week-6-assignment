// Import React state to manage the form submission message
import { useState } from "react";

// Create the Contact page component
function Contact() {

  // Store the form submission status
  const [submitted, setSubmitted] = useState(false);

  // Handle form submission
  function handleSubmit(event) {

    // Prevent the browser from reloading the page
    event.preventDefault();

    // Display a confirmation message
    setSubmitted(true);
  }

  return (
    // Main contact page container
    <main className="page-container">

      {/* Contact page heading */}
      <section className="page-heading">
        <p className="small-heading">GET IN TOUCH</p>
        <h1>Contact Us</h1>
        <p>Send us a message using the form below.</p>
      </section>

      {/* Contact form container */}
      <section className="contact-card">

        {/* Accessible contact form */}
        <form onSubmit={handleSubmit}>

          {/* Name input with explicitly paired label */}
          <div className="form-group">
            <label htmlFor="name">Name</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />
          </div>

          {/* Email input with explicitly paired label */}
          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Message textarea with explicitly paired label */}
          <div className="form-group">
            <label htmlFor="message">Message</label>

            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message here"
              required
            ></textarea>
          </div>

          {/* Form submission button */}
          <button type="submit" className="submit-button">
            Send Message
          </button>

        </form>

        {/* Display confirmation after form submission */}
        {submitted && (
          <p className="success-message" role="status">
            Thank you! Your message has been submitted.
          </p>
        )}

      </section>

    </main>
  );
}

// Export Contact page
export default Contact;