import { useState } from 'react';

// State holds an object. Copy the old values, then change one field.
function StudentForm() {
  const [form, setForm] = useState({ name: '', email: '', course: 'MERN' });
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();           // stop the page from reloading
    setSubmitted(form);
  };

  return (
    <div>
      <h3>4. Form with an object in state</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />{' '}
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />{' '}
        <select name="course" value={form.course} onChange={handleChange}>
          <option>MERN</option>
          <option>Python</option>
          <option>Java</option>
        </select>{' '}
        <button type="submit">Submit</button>
      </form>
      {submitted && (
        <p>Submitted: {submitted.name}, {submitted.email}, {submitted.course}</p>
      )}
    </div>
  );
}
export default StudentForm;
