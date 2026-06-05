import React, { useState, useEffect } from 'react';
import { fetchRandomCatUrl, fetchRandomDogUrl } from './catService'; // Importăm și funcția pentru câini
import './App.css';

function App() {
  const [animalUrl, setAnimalUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(false);
  
  // Stare nouă pentru a ști ce animal avem selectat (implicit 'cat')
  const [animalType, setAnimalType] = useState('cat');

  // Funcția care aduce animalul în funcție de tipul selectat
  const fetchAnimal = async (type = animalType) => {
    setLoading(true);
    setErrorMsg(false);
    try {
      // Decidem ce funcție apelăm în funcție de tip
      const url = type === 'cat' ? await fetchRandomCatUrl() : await fetchRandomDogUrl();
      setAnimalUrl(url);
    } catch (error) {
      setErrorMsg(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnimal(animalType);
  }, [animalType]);

  const handleTypeChange = (type) => {
    setAnimalType(type);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>{animalType === 'cat' ? '🐱 Cat Odyssey' : '🐶 Dog Odyssey'}</h1>
        <p>Proiect ASSIST Learning - Frontend</p>
        
        {/* Switch-ul pentru selectarea animalului */}
        <div className="animal-selector">
          <button 
            className={`selector-btn ${animalType === 'cat' ? 'active' : ''}`}
            onClick={() => handleTypeChange('cat')}
          >
            Pisici
          </button>
          <button 
            className={`selector-btn ${animalType === 'dog' ? 'active' : ''}`}
            onClick={() => handleTypeChange('dog')}
          >
            Câini
          </button>
        </div>
        
        <div className="image-container">
          {errorMsg && <p className="error-text">Image can't be retrieved</p>}
          {loading ? (
            <p>Se încarcă {animalType === 'cat' ? 'pisicuța' : 'cățelușul'}...</p>
          ) : (
            !errorMsg && !!animalUrl && (
              <img 
                src={animalUrl} 
                alt={`Random ${animalType}`} 
                className="cat-image" // Poți păstra clasa sau o poți redenumi în animal-image
              />
            )
          )}
        </div>

        {/* Text dinamic pe buton */}
        <button onClick={() => fetchAnimal(animalType)} disabled={loading} className="fetch-button">
          {loading ? 'Așteaptă...' : animalType === 'cat' ? 'Vreau altă pisică!' : 'Vreau alt cățel!'}
        </button>
      </header>
    </div>
  );
}

export default App;