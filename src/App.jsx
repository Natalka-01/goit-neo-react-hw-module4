import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import ImageGallery from './components/ImageGallery/ImageGallery';
import Loader from './components/Loader/Loader';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import LoadMoreBtn from './components/LoadMoreBtn/LoadMoreBtn';
import ImageModal from './components/ImageModal/ImageModal';
import { fetchImages } from './api/images-api';

function App() {
  // --- State management ---
  const [query, setQuery] = useState("");           // Stores the user's search term
  const [images, setImages] = useState([]);         // Stores the array of fetched images
  const [isLoading, setIsLoading] = useState(false); // Tracks the loading status
  const [error, setError] = useState(false);         // Tracks if an API error occurred
  const [page, setPage] = useState(1);               // Tracks current page for pagination
  const [totalPages, setTotalPages] = useState(0);   // Stores total pages available from API
  const [selectedImage, setSelectedImage] = useState(null); // Stores image data for the modal

  // --- Effect hook to handle API requests ---
  useEffect(() => {
    // Don't run the effect on the initial mount or if the query is empty
    if (!query) return;

    async function getImages() {
      try {
        setIsLoading(true);
        setError(false);
        
        const data = await fetchImages(query, page);
        
        // Append new images to the existing array (important for pagination)
        setImages(prev => [...prev, ...data.results]);
        setTotalPages(data.total_pages);
      } catch {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    }
    getImages();
  }, [query, page]); // Rerun if query or page changes

  // --- Handler for new search submissions ---
  const handleSearch = (newQuery) => {
    setQuery(newQuery);
    setImages([]); // Clear previous results for a new search
    setPage(1);    // Reset to the first page
  };

  return (
    <div>
      <SearchBar onSubmit={handleSearch} />

      {/* Show error message if the fetch fails */}
      {error && <ErrorMessage />}

      {/* Render gallery only if we have images */}
      {images.length > 0 && (
        <ImageGallery items={images} onImageClick={setSelectedImage} />
      )}

      {/* Always show loader below the gallery during fetching */}
      {isLoading && <Loader />}

      {/* Show "Load More" only if there are images, not loading, and more pages exist */}
      {images.length > 0 && !isLoading && page < totalPages && (
        <LoadMoreBtn onClick={() => setPage(p => p + 1)} />
      )}

      {/* Modal for viewing a full-size image */}
      <ImageModal 
        isOpen={!!selectedImage} 
        onClose={() => setSelectedImage(null)} 
        image={selectedImage} 
      />
    </div>
  );
}

export default App;