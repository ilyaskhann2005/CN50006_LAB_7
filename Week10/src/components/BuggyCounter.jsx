import React from 'react';

// Throws an error on purpose when the count reaches 3,
// so that the ErrorBoundary can be seen working.
class BuggyCounter extends React.Component {
  state = { count: 0 };

  increase = () => {
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  render() {
    if (this.state.count === 3) {
      throw new Error('The counter reached 3 and crashed!');
    }

    return (
      <div>
        <p>Click the button. It crashes when the count reaches 3.</p>
        <h3>Count: {this.state.count}</h3>
        <button onClick={this.increase}>Increase</button>
      </div>
    );
  }
}

export default BuggyCounter;
