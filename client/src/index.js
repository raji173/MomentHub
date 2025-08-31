import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createStore, applyMiddleware, compose } from 'redux';
import { thunk } from 'redux-thunk';
import { ThemeProvider, createTheme } from '@mui/material/styles'; // ✅ MUI theme

import reducers from './reducers';
import App from './App';

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const store = createStore(reducers, composeEnhancers(applyMiddleware(thunk)));

const container = document.getElementById('root');
const root = createRoot(container);

// ✅ Create MUI theme
const theme = createTheme();

root.render(
  <Provider store={store}>
    <ThemeProvider theme={theme}> {/* ✅ Add ThemeProvider here */}
      <App />
    </ThemeProvider>
  </Provider>
);
