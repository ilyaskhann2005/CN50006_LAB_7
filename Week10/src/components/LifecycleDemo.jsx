import React from 'react';

// Clock shows the lifecycle methods of a class component.
//   constructor          : runs first, sets the initial state
//   render               : returns the JSX
//   componentDidMount    : runs once after the first render (start timers here)
//   componentDidUpdate   : runs after every update
//   componentWillUnmount : runs just before removal (clean up here)
class Clock extends React.Component {
  constructor(props) {
    super(props);
    this.state = { time: new Date(), ticks: 0 };
    this.timerId = null;
    console.log('Clock: constructor');
  }

  componentDidMount() {
    this.props.onLog('componentDidMount: timer started');
    this.timerId = setInterval(() => {
      this.setState((prev) => ({ time: new Date(), ticks: prev.ticks + 1 }));
    }, 1000);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.ticks !== this.state.ticks && this.state.ticks % 5 === 0) {
      this.props.onLog(`componentDidUpdate: ${this.state.ticks} ticks`);
    }
  }

  componentWillUnmount() {
    clearInterval(this.timerId);
    this.props.onLog('componentWillUnmount: timer stopped');
  }

  render() {
    return (
      <p>
        Time: <strong>{this.state.time.toLocaleTimeString()}</strong> (ticks: {this.state.ticks})
      </p>
    );
  }
}

// The parent shows or hides the Clock so that mounting and unmounting can be seen.
class LifecycleDemo extends React.Component {
  state = { show: true, logs: [] };

  addLog = (message) => {
    const line = `${new Date().toLocaleTimeString()}  ${message}`;
    this.setState((prev) => ({ logs: [...prev.logs, line].slice(-8) }));
  };

  toggle = () => {
    this.setState((prev) => ({ show: !prev.show }));
  };

  render() {
    return (
      <div>
        <button onClick={this.toggle}>
          {this.state.show ? 'Unmount Clock' : 'Mount Clock'}
        </button>

        {this.state.show && <Clock onLog={this.addLog} />}

        <h4>Lifecycle log (latest 8)</h4>
        <ul>
          {this.state.logs.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default LifecycleDemo;
