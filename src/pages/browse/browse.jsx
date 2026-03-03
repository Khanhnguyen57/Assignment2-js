import React, { useState, useEffect } from 'react';
import Navbar from "./navbar";
import MovieList from "./movieList";
import axios from './axios'; // Import instance axios bạn đã tạo ở bài trước
import './browse.css';

const API_KEY = "ff6613b907c50bf0c61c8aa3aac59eb0";

// Tốt nhất nên tách cái này ra file requests.js riêng, nhưng để đây cũng chạy được
const requests = {
    fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US`,
    fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_network=213`,
    fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US`,
    fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
    fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&with_genres=35`,
    fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&with_genres=27`,
    fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&with_genres=10749`,
    fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&with_genres=99`,
    fetchSearch: `/search/movie?api_key=${API_KEY}&language=en-US`,
};

function Browse() {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        async function fetchData() {
            const request = await axios.get(requests.fetchNetflixOriginals);
            
            setMovie(
                request.data.results[
                    Math.floor(Math.random() * request.data.results.length)
                ]
            );
            return request;
        }
        fetchData();
    }, []);

    function truncate(str, n) {
        return str?.length > n ? str.slice(0, n - 1) + "..." : str;
    }

    return (
        <div className="browsePage">
            <Navbar />
            
            <header className="banner"
                style={{
                    backgroundSize: "cover",
                    backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
                    backgroundPosition: "center center",
                }}
            >
                <div className="bannerContent">
                    <h1 className="bannerTitle">
                        {movie?.title || movie?.name || movie?.original_name}
                    </h1>
                    <div className="banner-buttons">
                        <button className="banner-button">Play</button>
                        <button className="banner-button">My List</button>
                    </div>
                    <div className='banner-describe'>
                        {truncate(movie?.overview, 150)}
                    </div>
                </div>
            </header>

            
            <div className="filmContainer">
                <MovieList
                    title="Netflix Originals"
                    fetchUrl={requests.fetchNetflixOriginals}
                    isLargeRow={true}
                />
                <MovieList title="Xu hướng" fetchUrl={requests.fetchTrending} />
                <MovieList title="Xếp hạng cao" fetchUrl={requests.fetchTopRated} />
                <MovieList title="Hành động" fetchUrl={requests.fetchActionMovies} />
                <MovieList title="Phim Hài" fetchUrl={requests.fetchComedyMovies} />
                <MovieList title="Kinh dị" fetchUrl={requests.fetchHorrorMovies} />
                <MovieList title="Lãng mạn" fetchUrl={requests.fetchRomanceMovies} />
                <MovieList title="Tài liệu" fetchUrl={requests.fetchDocumentaries} />
            </div>
        </div>
    );
}

export default Browse;