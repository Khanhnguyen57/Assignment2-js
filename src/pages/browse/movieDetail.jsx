import React, {useState , useEffect} from "react";
import YouTube from "react-youtube";
import './MovieDetail.css'; 
const API_KEY = "ff6613b907c50bf0c61c8aa3aac59eb0";
const movieTrailerUrl = "https://api.themoviedb.org/3/movie";

function MovieDetail({movieData}) {
    const [trailerId , setTrailerId] = useState(null)

    const opts = {
        height: '400',
        width: '100%',
        playerVars: {
            autoplay: 0,
        },
    };

    useEffect(() =>{
        if(movieData){
           setTrailerId("")

            const fetchMovieTrailer = async () => {
                try{
                    const response  = await fetch(
                        `${movieTrailerUrl}/${movieData.id}/videos?api_key=${API_KEY}`
                    )
                    const data = await response.json()

                    if(data.results && data.results.length > 0){
                        const youtubeVideos = data.results.filter(
                            vid => vid.site === "YouTube"
                        );
                        
                        let targetVideo = youtubeVideos.find(
                            vid => vid.type === "Trailer"
                        );
                        
                       
                        if (!targetVideo) {
                            targetVideo = youtubeVideos.find(
                                vid => vid.type === "Teaser"
                            );
                        } 

                       
                        if (targetVideo) {
                            setTrailerId(targetVideo.key);
                        }
                    } 
                }  catch (error) {
                    console.error("Lỗi khi lấy trailer:", error);
                }
            }
            fetchMovieTrailer();
        }
    },[movieData])

    if (!movieData) return null;

    return (
        <div className="movieDetail">
            <div className="movieDetail__left">
                <h2>{movieData.title || movieData.name}</h2>
                <hr />
                
                <div className="movieDetail__rating">
                    <strong>Release Date: </strong> {movieData.release_date || movieData.first_air_date}
                </div>
                <div className="movieDetail__rating">
                    <strong>Vote: </strong> {movieData.vote_average} / 10
                </div>
                
                <p className="movieDetail__overview">
                    {movieData.overview}
                </p>
            </div>

            <div className="movieDetail__right">
                {trailerId ? (
                    <YouTube videoId={trailerId} opts={opts} />
                ) : (
                    <img 
                        src={`https://image.tmdb.org/t/p/original/${movieData.backdrop_path}`} 
                        alt={movieData.title || movieData.name}
                        className="movieDetail__backdrop"
                    />
                )}
            </div>
        </div>
    )
}

export default MovieDetail