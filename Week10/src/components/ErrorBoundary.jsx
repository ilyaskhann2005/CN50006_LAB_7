import React from 'react';

// An error boundary catches errors thrown while its children render.
// At the moment this can only be written as a class component, because it
// needs the lifecycle methods getDerivedStateFromError and componentDidCatch.
class ErrorBoundary extends React.Component {
  state = { hasError: false, message: '' };

  static getDerivedStateFromError(error) {
    // runs during rendering: switch to the fallback screen
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error, info) {
    // runs after the error: a good place to log it
    console.error('ErrorBoundary caught:', error, info.componentStack);
  }

  reset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: 'crimson' }}>
          <p>Something went wrong: {this.state.message}</p>
          <button onClick={this.reset}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
