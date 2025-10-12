import { useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import { Link } from "react-router-dom";

export default function Home() {
  const [movies, setMovies] = useState([]);

  const fetchMovies = async (query) => {
    const res = await axios.get(
      `https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=${query}`
    );
    setMovies(res.data.Search || []);
  };

  return (
    <div>
      <h2 className="mb-4">Find Movies</h2>
      <SearchBar onSearch={fetchMovies} />

      <div className="row">
        {movies.length === 0 ? (
          <p>No movies yet. Try searching!</p>
        ) : (
          movies.map((movie) => (

            <div className="col-md-3 mb-3" key={movie.imdbID}>
              <div className="card">
                <img src={movie.Poster} alt={movie.Title} className="card-img-top" />
                <div className="card-body">
                  <h6 className="card-title">{movie.Title}</h6>
                  <Link to={`/movie/${movie.imdbID}`} className="btn btn-primary btn-sm">
                    View Details
                  </Link>
                  <p>{movie.Year}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
