import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Provider} from 'react-redux';
import {data} from './app/store.js';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={data}>
        <App />
      </Provider>
    </StrictMode>,
);
