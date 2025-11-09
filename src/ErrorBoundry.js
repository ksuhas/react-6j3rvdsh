import React from 'react';

export default class ErrorBoundry extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    console.log('From getDerivedStateFromError');
    return { hasError: true };
  }

  componentDidCatch(error, reason) {
    console.log('From componentDidCatch');
    console.error('Error occured......', error, reason);
  }

  render() {
    if (this.state.hasError) {
      return <h5>Something went Wrong !!!</h5>;
    }
    return this.props.children;
  }
}
