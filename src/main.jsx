import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * Loyihaning kirish nuqtasi (entry point).
 * Vite loyihalarida odatda shu fayl "src/main.jsx" deb ataladi va
 * "index.html" ichidagi <div id="root"></div> ga ulanadi.
 */

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<App />
	</React.StrictMode>,
);
