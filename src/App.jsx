import React, { useState, useReducer, useCallback, useMemo } from 'react';
import useFetchPhotos from './hooks/useFetchPhotos';
import { favouritesReducer, initialState } from './reducers/favouritesReducer';
import SearchBar from './components/SearchBar';
import PhotoGrid from './components/PhotoGrid';
import './index.css';

function App() {
  const { photos, loading, error } = useFetchPhotos(30);
  const [searchTerm, setSearchTerm] = useState('');
  const [favourites, dispatch] = useReducer(favouritesReducer, initialState);

  // Requirement 7: useCallback on the search filter handler
  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  // Requirement 5: heart icon toggles a photo as a favourite
  const toggleFavourite = useCallback((photo) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: photo });
  }, []);

  // Requirement 7: useMemo to compute the filtered photo list
  const filteredPhotos = useMemo(() => {
    if (!searchTerm) return photos;
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [photos, searchTerm]);

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <header className="max-w-7xl mx-auto px-6 mb-12 flex flex-col items-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-4">
          Photo Gallery
        </h1>
        <p className="text-gray-500 text-lg">Beautiful photos from around the world</p>
      </header>

      <main className="max-w-7xl mx-auto">
        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />

        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="spinner"></div>
            <p className="mt-4 text-gray-600 font-medium">Fetching amazing photos...</p>
          </div>
        )}

        {error && (
          <div className="max-w-md mx-auto p-6 bg-red-50 border border-red-200 rounded-2xl text-center">
            <p className="text-red-600 font-semibold mb-2">Oops! Something went wrong</p>
            <p className="text-red-500 text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {filteredPhotos.length > 0 ? (
              <PhotoGrid
                photos={filteredPhotos}
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
              />
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-500 text-xl font-medium">No photos found for "{searchTerm}"</p>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="mt-20 py-8 border-t border-gray-200 text-center text-gray-400 text-sm">
        <p>Built with React + Vite + Tailwind CSS</p>
      </footer>
    </div>
  );
}

export default App;
