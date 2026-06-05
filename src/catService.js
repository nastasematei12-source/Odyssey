export const fetchRandomCatUrl = async () => {
  try {
    const response = await fetch('https://api.thecatapi.com/v1/images/search');
    
    if (!response.ok) {
      throw new Error('Răspunsul rețelei nu a fost ok');
    }
    
    const data = await response.json();
    return data[0].url; // Returnăm doar URL-ul imaginii
  } catch (error) {
    console.error("Eroare la descărcarea datelor din API:", error);
    throw error; // Re-aruncăm eroarea pentru a o putea prinde în componentă
  }
};
export const fetchRandomDogUrl = async () => {
  const response = await fetch('https://api.thedogapi.com/v1/images/search');
  const data = await response.json();
  return data[0].url;
};