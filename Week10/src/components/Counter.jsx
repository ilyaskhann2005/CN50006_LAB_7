import React from 'react';

// State lives in this.state and is changed only with this.setState().
// Event handlers need the correct value of "this". Two common ways are shown:
//   1. bind in the constructor (reset)
//   2. arrow function class properties (increase, decrease)
class Counter extends React.Component {
  constructor(props) {
    super(props);                       // always call super(props) first
    this.state = { count: 0 };
    this.reset = this.reset.bind(this); // way 1: bind in the constructor
  }

  // way 2: arrow function, "this" is fixed automatically
  increase = () => {
    this.setState({ count: this.state.count + 1 });
  };

  // When the new state depends on the old state, pass a function to setState
  decrease = () => {
    this.setState((prevState) => ({ count: prevState.count - 1 }));
  };

  reset() {
    this.setState({ count: 0 });
  }

  render() {
    return (
      <div>
        <h3>Count: {this.state.count}</h3>
        <button onClick={this.increase}>+1</button>{' '}
        <button onClick={this.decrease}>-1</button>{' '}
        <button onClick={this.reset}>Reset</button>
      </div>
    );
  }
}

export default Counter;
