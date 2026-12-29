import React from 'react';

// Child component: receives data and a function through props.
class StudentCard extends React.Component {
  render() {
    const { name, id, age, selected, onSelect } = this.props;

    return (
      <div
        style={{
          border: selected ? '2px solid crimson' : '1px solid gray',
          padding: '8px 12px',
          margin: '8px 0',
          width: '260px',
        }}
      >
        <h4 style={{ margin: '4px 0' }}>{name}</h4>
        <p style={{ margin: '4px 0' }}>ID: {id}</p>
        <p style={{ margin: '4px 0' }}>
          Age: {age} ({age >= 18 ? 'Adult' : 'Minor'})
        </p>
        <button onClick={() => onSelect(id)}>{selected ? 'Selected' : 'Select'}</button>
      </div>
    );
  }
}

// Parent component: owns the data and the "selected" state.
class Students extends React.Component {
  students = [
    { id: 'u2997352', name: 'Muhammad Ilyas', age: 21 },
    { id: 'u1001', name: 'Ali', age: 17 },
    { id: 'u1002', name: 'Sara', age: 20 },
  ];

  state = { selectedId: null };

  handleSelect = (id) => {
    this.setState({ selectedId: id });
  };

  render() {
    const selected = this.students.find((s) => s.id === this.state.selectedId);

    return (
      <div>
        {this.students.map((s) => (
          <StudentCard
            key={s.id}
            name={s.name}
            id={s.id}
            age={s.age}
            selected={s.id === this.state.selectedId}
            onSelect={this.handleSelect}
          />
        ))}
        <p>Selected student: {selected ? selected.name : 'none'}</p>
      </div>
    );
  }
}

export default Students;
