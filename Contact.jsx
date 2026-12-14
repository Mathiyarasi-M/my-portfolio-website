import { useState } from 'react';

function Contact() {

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    alert('Form submitted successfully!');

    setForm({
      name: '',
      email: '',
      message: ''
    });
  }

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact Me</h2>

      <form className="contact-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn">
          Send Message
        </button>

      </form>
    </section>
  );
}

export default Contact;