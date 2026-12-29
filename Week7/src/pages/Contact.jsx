import { useState } from 'react';

function Contact() {
  const empty = { name: '', email: '', message: '' };
  const [values, setValues] = useState(empty);
  const [sent, setSent] = useState(null);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(values);
    setValues(empty);
  };

  return (
    <div>
      <h2>Contact</h2>
      <form onSubmit={handleSubmit}>
        <p><label>Name: <input name="name" value={values.name} onChange={handleChange} required /></label></p>
        <p><label>Email: <input type="email" name="email" value={values.email} onChange={handleChange} required /></label></p>
        <p><label>Message:<br />
          <textarea name="message" rows="4" cols="40" value={values.message} onChange={handleChange} required />
        </label></p>
        <button type="submit">Send</button>
      </form>
      {sent && (
        <p style={{ color: 'green' }}>
          Thank you {sent.name}! Your message was sent. We will reply to {sent.email}.
        </p>
      )}
    </div>
  );
}
export default Contact;
