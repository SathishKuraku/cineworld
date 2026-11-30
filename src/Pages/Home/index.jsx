
import React from "react";

import {
  MovieCard,
  MovieImage,
  MovieTitle,
  MovieDescription,
  MovieRating,
} from "./../../Layout1/Card";

import Pagination from "../../Components/Pagination";
import FavoriteButton from "../../Components/FavoriteButton";
import { Link } from "react-router-dom";

import "./index.scss";

const index = ({
  data,
  currentPage,
  handleNextPage,
  handlePrevPage,
  user
}) => {
  return (
    <div>
      <div className="movie-card-container">
        {data.map((item) => {
          return (
            <MovieCard key={item.id}>
              <Link to={`/movie/${item.id}`}>
                <MovieImage
                  src={`https://image.tmdb.org/t/p/original${item.poster_path}`}
                />
              </Link>

              <MovieTitle title={item.original_title} />

              <MovieDescription
                description={item.overview}
              />

              <MovieRating rating={item.vote_average} />

              <FavoriteButton
                item={item}
                user={user}
              />

            </MovieCard>
          );
        })}
      </div>

      <Pagination
        currentPage={currentPage}
        handleNextPage={handleNextPage}
        handlePrevPage={handlePrevPage}
      />
    </div>
  );
};

export default index;
