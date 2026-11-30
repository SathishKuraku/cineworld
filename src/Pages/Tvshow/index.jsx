
import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
    MovieCard,
    MovieImage,
    MovieTitle,
    MovieDescription,
    MovieRating,
} from './../../Layout1/Card'
import Pagination from '../../Components/Pagination'
import "./index.scss"

const index = ({ data , currentPage, handleNextPage, handlePrevPage}) => {

  const navigate = useNavigate();

  return (
    <div>
      <div className="tv-card-container">

        {data.map((item, index) => {
          return (
            <div
              key={item.id}
              onClick={() => navigate(`/tv/${item.id}`)}
            >
              <MovieCard>
                <MovieImage
                  src={`https://image.tmdb.org/t/p/original${item.poster_path}`}
                />

                <MovieTitle title={item.original_name} />

                <MovieDescription description={item.overview} />

                <MovieRating rating={item.vote_average} />
              </MovieCard>
            </div>

          );
        })}
        <Pagination 
         currentPage={currentPage}
         handleNextPage={handleNextPage}
         handlePrevPage={handlePrevPage}
      />

      </div>
    </div>
  );
};

export default index
