import React, { useState } from 'react';
import Navbar from '../browse/navbar'; 
import MovieDetail from '../browse/movieDetail'; 
import './search.css';

const API_KEY = "ff6613b907c50bf0c61c8aa3aac59eb0";

const SearchForm = ({onSearch}) => {
    const [input , setInput] = useState('')

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(input)
    }

    const handleReset =() => {
        setInput('')
        onSearch('')
    }

    return(
        <div className='search-form'>
            <div className="search-form-control">
                <input
                    className='search-form-input'
                    type='text'
                    placeholder='Type keywords'
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <div className='search-icon'>
                    <svg className="svg-inline--fa fa-search fa-w-16" aria-hidden="true" data-prefix="fas" data-icon="search" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                    <path fill="#ccc" d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"></path>
                    </svg>
                </div>
            </div>

            <div className='search-btn-group'>
                <button className='btn-reset' onClick={handleReset}>Reset</button>
                <button className='btn-submit' onClick={handleSearch}>Search</button>
            </div>

        </div>
    )
}

const ResultList = ({movies , onMovieClick}) => {
    return (
    <div className='result-list'>
      <h2>Search Result</h2>
      <div className='row__posters search-resuls-container'>
        {movies.map((movie) => (
          movie.poster_path && (
            <img
              key={movie.id}
              className='row__poster search-poster'
              src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
              alt={movie.name}
              onClick={() => onMovieClick(movie)} 
            />
          )
        ))}
      </div>
    </div>
  );
}


const Search = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const searchMovie = async (query) => {
  setSelectedMovie(null); // Đóng detail cũ nếu có
  
  if (!query) {
    setMovies([]); 
    return;
  }
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${query}`
    );
    const data = await response.json();
    
    if (data.results) {
      setMovies(data.results);
    } else {
      setMovies([]);
    }
  } catch (error) {
    console.error("Lỗi khi tìm kiếm phim:", error);
  }
};

  const handleMovieClick = (movie) => {
    if (selectedMovie && selectedMovie.id === movie.id) {
      setSelectedMovie(null);
    } else {
      setSelectedMovie(movie);
    }
  };

  return (
    <div className='search-page'>
      <Navbar />
      <SearchForm onSearch={searchMovie} />
      <ResultList movies={movies} onMovieClick={handleMovieClick} />
      {selectedMovie && (
        <div className="search-movie-detail-container">
           <MovieDetail movieData={selectedMovie} />
        </div>
      )}
    </div>
  );
};

export default Search;