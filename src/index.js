import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import ErrorBoundry from './ErrorBoundry';
const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <ErrorBoundry>
      <App />
    </ErrorBoundry>
  </StrictMode>
);
