// Destructuring takes the props out of the object.
// onSelect is a function passed down from the parent.
function StudentCard({ name, id, age, onSelect }) {
  const status = age >= 18 ? 'Adult' : 'Minor';

  return (
    <div style={{ border: '1px solid #999', padding: '8px', margin: '8px 0' }}>
      <h3>{name}</h3>
      <p>ID: {id}</p>
      <p>Age: {age} ({status})</p>
      <p>Next year age: {age + 1}</p>
      <button onClick={() => onSelect(name)}>Select</button>
    </div>
  );
}

export default StudentCard;
