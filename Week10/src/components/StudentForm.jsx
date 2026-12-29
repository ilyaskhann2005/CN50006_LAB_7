import React from 'react';

const emptyForm = { name: '', email: '', course: 'MERN' };

// A controlled form in a class component. All fields live in one state object.
class StudentForm extends React.Component {
  state = { form: { ...emptyForm }, submitted: null };

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState((prev) => ({ form: { ...prev.form, [name]: value } }));
  };

  handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading
    this.setState((prev) => ({ submitted: prev.form, form: { ...emptyForm } }));
  };

  render() {
    const { form, submitted } = this.state;

    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <input
            name="name"
            value={form.name}
            onChange={this.handleChange}
            placeholder="Name"
            required
          />{' '}
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={this.handleChange}
            placeholder="Email"
            required
          />{' '}
          <select name="course" value={form.course} onChange={this.handleChange}>
            <option>MERN</option>
            <option>React</option>
            <option>Node</option>
          </select>{' '}
          <button type="submit">Submit</button>
        </form>

        <p>Typing now: {form.name || '...'} / {form.email || '...'} / {form.course}</p>

        {submitted && (
          <p style={{ color: 'green' }}>
            Submitted: {submitted.name}, {submitted.email}, {submitted.course}
          </p>
        )}
      </div>
    );
  }
}

export default StudentForm;
