import { useState } from 'react';

const initialValues = {
  fullName: '',
  email: '',
  password: '',
  age: '',
  gender: '',
  country: '',
  hobbies: [],
  bio: '',
  agree: false,
};

// Controlled form: every input gets its value from state (value=...)
// and updates that state when it changes (onChange=...).
function ControlledForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  // One handler for all inputs, using the input's name attribute
  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox' && name === 'hobbies') {
      // several checkboxes: add or remove the value in an array
      setValues({
        ...values,
        hobbies: checked ? [...values.hobbies, value] : values.hobbies.filter((h) => h !== value),
      });
    } else if (type === 'checkbox') {
      setValues({ ...values, [name]: checked });
    } else {
      setValues({ ...values, [name]: value });
    }
  }

  function validate() {
    const newErrors = {};
    if (values.fullName.trim().length < 3) newErrors.fullName = 'Name must be at least 3 characters';
    if (!/^\S+@\S+\.\S+$/.test(values.email)) newErrors.email = 'Enter a valid email';
    if (values.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (values.age !== '' && (Number(values.age) < 16 || Number(values.age) > 100))
      newErrors.age = 'Age must be between 16 and 100';
    if (!values.agree) newErrors.agree = 'You must accept the terms';
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(values);
      setValues(initialValues);        // clear the form
    }
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setSubmitted(null);
  }

  const err = (field) => errors[field] && <div style={{ color: 'crimson' }}>{errors[field]}</div>;
  const row = { margin: '10px 0' };

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate>
        <div style={row}>
          <label>Full name: <input type="text" name="fullName" value={values.fullName} onChange={handleChange} /></label>
          {err('fullName')}
        </div>
        <div style={row}>
          <label>Email: <input type="email" name="email" value={values.email} onChange={handleChange} /></label>
          {err('email')}
        </div>
        <div style={row}>
          <label>Password: <input type="password" name="password" value={values.password} onChange={handleChange} /></label>
          {err('password')}
        </div>
        <div style={row}>
          <label>Age: <input type="number" name="age" value={values.age} onChange={handleChange} /></label>
          {err('age')}
        </div>
        <div style={row}>
          Gender:{' '}
          {['Male', 'Female', 'Other'].map((g) => (
            <label key={g} style={{ marginRight: '10px' }}>
              <input type="radio" name="gender" value={g} checked={values.gender === g} onChange={handleChange} /> {g}
            </label>
          ))}
        </div>
        <div style={row}>
          <label>
            Country:{' '}
            <select name="country" value={values.country} onChange={handleChange}>
              <option value="">-- choose --</option>
              <option>United Kingdom</option>
              <option>Pakistan</option>
              <option>Other</option>
            </select>
          </label>
        </div>
        <div style={row}>
          Hobbies:{' '}
          {['Reading', 'Sport', 'Coding', 'Music'].map((h) => (
            <label key={h} style={{ marginRight: '10px' }}>
              <input type="checkbox" name="hobbies" value={h} checked={values.hobbies.includes(h)} onChange={handleChange} /> {h}
            </label>
          ))}
        </div>
        <div style={row}>
          <label>About you:<br />
            <textarea name="bio" rows="3" cols="40" value={values.bio} onChange={handleChange} />
          </label>
        </div>
        <div style={row}>
          <label>
            <input type="checkbox" name="agree" checked={values.agree} onChange={handleChange} /> I accept the terms
          </label>
          {err('agree')}
        </div>
        <button type="submit">Submit</button>{' '}
        <button type="button" onClick={handleReset}>Reset</button>
      </form>

      <h3>Live state</h3>
      <pre style={{ background: '#f2f2f2', padding: '8px' }}>{JSON.stringify(values, null, 2)}</pre>

      {submitted && (
        <>
          <h3>Submitted data</h3>
          <pre style={{ background: '#e6f4ea', padding: '8px' }}>{JSON.stringify(submitted, null, 2)}</pre>
        </>
      )}
    </div>
  );
}

export default ControlledForm;
