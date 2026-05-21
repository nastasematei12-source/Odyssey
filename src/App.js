import React, { useState, useEffect } from 'react';
import { fetchRandomCatUrl } from './catService'; // Importăm funcția nouă
import './App.css';

function App() {
  const [catUrl, setCatUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(false);

  // Funcția locală care gestionează stările componentei
  const fetchCat = async () => {
    setLoading(true);
    setErrorMsg(false); // Resetăm eroarea la fiecare încercare nouă
    try {
      const url = await fetchRandomCatUrl();
      setCatUrl(url);
    } catch (error) {
      setErrorMsg(true);
    } finally {
      setLoading(false);
    }
  };

  // Rulează funcția o singură dată la început
  useEffect(() => {
    fetchCat();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🐱 Cat Odyssey</h1>
        <p>Proiect ASSIST Learning - Frontend</p>
        
        <div className="image-container">
          {errorMsg && <p className="error-text">Image can't be retrieved</p>}
          {loading ? (
            <p>Se încarcă pisicuța...</p>
          ) : (
            // Afișăm imaginea doar dacă avem un URL valid și nu avem eroare
            !errorMsg && !!catUrl && <img src={catUrl} alt="Random Cat" className="cat-image" />
          )}
        </div>

        <button onClick={fetchCat} disabled={loading} className="fetch-button">
          {loading ? 'Așteaptă...' : 'Vreau altă pisică!'}
        </button>
      </header>
    </div>
  );
}

export default App;