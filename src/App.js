import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="hero-section">
          <img src={logo} className="App-logo" alt="logo" />
          <h1 className="main-title">Welcome to My React Application</h1>
          <p className="subtitle">
            This is a customized React app created for OSS class assignment
          </p>
        </div>
        <div className="content-section">
          <div className="feature-card">
            <h3>Modern Design</h3>
            <p>Clean and responsive user interface</p>
          </div>
          <div className="feature-card">
            <h3>React Powered</h3>
            <p>Built with the latest React features</p>
          </div>
          <div className="feature-card">
            <h3>Open Source</h3>
            <p>Contributing to the open source community</p>
          </div>
        </div>
        <footer className="App-footer">
          <a
            className="App-link"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn More About React
          </a>
        </footer>
      </header>
    </div>
  );
}

export default App;
