import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Mount the React application to the DOM
ReactDOM.createRoot(document.getElementById('root')).render(
    // StrictMode enables additional checks and warnings during development
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
