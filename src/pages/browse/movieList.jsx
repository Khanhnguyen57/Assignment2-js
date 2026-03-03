import React, { useState, useEffect, useRef } from 'react'; 
import axios from './axios';
import MovieDetail from './movieDetail'; 
import './movieList.css';

const base_url = "https://image.tmdb.org/t/p/original/";

function MovieList({ title, fetchUrl, isLargeRow }) {
    const [movies , setMovie] = useState([]);
    
    // 1. Bổ sung State để lưu trữ phim đang được chọn
    const [selectedMovie, setSelectedMovie] = useState(null);

    const rowRef = useRef(null)

    useEffect(() => {
        async function fetchData() {
            const request = await axios.get(fetchUrl)
            setMovie(request.data.results)
            return request
        }
        fetchData()
    },[fetchUrl])

     useEffect(() => {
        const row = rowRef.current;
        const handleWheel = (e) => {
            if (e.deltaY === 0) return;
            // Ngăn trang web cuộn dọc
            e.preventDefault();
            // Thay vào đó là cuộn ngang
            row.scrollLeft += e.deltaY * 1.5; // Nhân 1.5 để cuộn nhanh hơn chút
        };

        if (row) {
            row.addEventListener('wheel', handleWheel, { passive: false });
        }

        return () => {
            if (row) {
                row.removeEventListener('wheel', handleWheel);
            }
        };
    }, []);

    // 2. Viết hàm xử lý khi người dùng click vào poster phim
    const handleClick = (movie) => {
        // Nếu click lại đúng bộ phim đang mở -> Đóng lại (set null)
        // Nếu click phim khác -> Cập nhật hiển thị phim mới
        if (selectedMovie && selectedMovie.id === movie.id) {
            setSelectedMovie(null);
        } else {
            setSelectedMovie(movie);
        }
    };

    return (
    <div className='row'>
        <h2>{title}</h2>
        <div className='row__posters' ref={rowRef}>
            {movies && movies.map((movie) => {
                const imagePath = isLargeRow ? movie.poster_path : movie.backdrop_path;
                if (!imagePath) return null;

                return (
                    <img
                        key={movie.id}
                        // 3. Thêm sự kiện onClick vào đây
                        onClick={() => handleClick(movie)} 
                        className={`row__poster ${isLargeRow ? "row__posterLarge" : ""}`}
                        src={`${base_url}${imagePath}`}
                        alt={movie.name || movie.title}
                    />
                );
            })}
        </div>
        
        {/* 4. Nhúng component MovieDetail xuống dưới danh sách phim */}
        {selectedMovie && (
            <MovieDetail movieData={selectedMovie} />
        )}
    </div>
    )
}

export default MovieList;