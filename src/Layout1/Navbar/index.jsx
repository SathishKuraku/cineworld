import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./index.scss";

const Navbar = ({ search, setSearch, onLogout, data }) => {
  return (
    <header className="main-navbar">

      <Link to="/" className="brand">
        <span>▶</span> CineWorld
      </Link>

      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/tv">TvShows</NavLink>
        <NavLink to="/movies">Movies</NavLink>
        <NavLink to="/trending">Trending</NavLink>
      </nav>

      <div className="nav-right">

        <div className="search-box">
          <input
            type="search"
            placeholder="Find a movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search.trim() !== "" && (
            <div className="search-results">

              {data?.length > 0 ? (
                data.slice(0, 5).map((item) => (
                  <Link
                    key={item.id}
                    to={`/movie/${item.id}`}
                    className="search-item"
                    onClick={() => setSearch("")}
                  >
                    <img
                      src={`https://image.tmdb.org/t/p/w92${item.poster_path}`}
                      alt={item.title}
                    />

                    <span>{item.title}</span>
                  </Link>
                ))
              ) : (
                <p>No movies found</p>
              )}

            </div>
          )}
        </div>

        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>

      </div>
    </header>
  );
};

export default Navbar;