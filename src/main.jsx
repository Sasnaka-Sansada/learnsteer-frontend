import { sentryEnabled } from './instrument'
import { reactErrorHandler } from '@sentry/react'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // Import this
import { Provider } from 'react-redux'
import { store } from './store/store'
import App from './App.jsx'
import './index.css'
import './Globals.css'
// With Sentry on, React's root error hooks report errors; each callback keeps the error
// visible in the browser console as before. With Sentry off, React's defaults stay in place.
const logError = (error) => console.error(error)
const rootOptions = sentryEnabled
    ? {
          onUncaughtError: reactErrorHandler(logError),
          onCaughtError: reactErrorHandler(logError),
          onRecoverableError: reactErrorHandler(logError),
      }
    : undefined

ReactDOM.createRoot(document.getElementById('root'), rootOptions).render(
    <React.StrictMode>
        <Provider store={store}>
            <BrowserRouter> {/* Wrap App here */}
                <App />
            </BrowserRouter>
        </Provider>
    </React.StrictMode>,
)