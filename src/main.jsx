import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
// opsz build: headings get optical sizing (tighter, sharper shapes at large sizes)
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
