import './App.css';

// Propeller Aero logo, loaded from the company's website
const PROPELLER_LOGO_URL =
  'https://cdn-ikponof.nitrocdn.com/vGqfYAGlOLDkYkJqZhYIYKEsibdbZnkc/assets/images/optimized/rev-f684a87/www.propelleraero.com/wp-content/uploads/2023/05/footer-logo.svg';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={PROPELLER_LOGO_URL} className="App-logo" alt="Propeller Aero" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://www.propelleraero.com/dirtmate/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn about DirtMate
        </a>
      </header>
    </div>
  );
}

export default App;
