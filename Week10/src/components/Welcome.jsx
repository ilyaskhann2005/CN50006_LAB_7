import React from 'react';

// The simplest class component: it extends React.Component,
// reads data from this.props and returns JSX from render().
class Welcome extends React.Component {
  render() {
    return (
      <h3>
        Hello, {this.props.name}! You are studying {this.props.course}.
      </h3>
    );
  }
}

export default Welcome;
