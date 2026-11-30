import React,{useState,useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Button from '../../Components/Button'
import { movieDetails, movieTrailer, movieCast } from '../../api'
import YouTube from 'react-youtube';
import Modal from '../../Components/Modal'
import useModal from '../../hooks/useModal'
import dateFormat from '../../utils/dateFormatter'
import "./index.scss"

const index = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState({});
    const [Trailer, setTrailer] = useState({});
    const [cast, setCast] = useState([]);
    const {isOpen, openModal, closeModal} = useModal();

    useEffect(()=>{
        movieDetails(id).then((res)=>{setData(res.data);})
        movieCast(id).then((res)=>{setCast(res.data.cast);})
    },[]);

    async function handleClickTrailer(){
      await movieTrailer(id).then((res) => {
        if (res.data.results.length > 0) {
          setTrailer(res.data.results[0]);
          openModal();
        } else {
          alert("Trailer not available");
        }
      });
    }
  return (
    <div className='movie-details'>
      <div className="left">
        <img src={`https://image.tmdb.org/t/p/original${data.backdrop_path}`}/>
      </div>
      <div className="right">
        <div className="details_movies">{data.original_title}</div>
        <div className="details_movies">{data.overview}</div>
        <div className="details_movies">{dateFormat(data.release_date)}</div>
        <div className="details_movies">{data.vote_average}</div>
        
        <div className="cast-details">
          {cast.slice(0, 12).map((item, index) => {
            return (
              <img
                key={item.id}
                onClick={() => navigate(`/person/${item.id}`)}
                className="cast-img"
                src={`https://image.tmdb.org/t/p/original${item.profile_path}`} alt={item.name}
              />
              
            );
          })}
        </div>
        <Button onClick={handleClickTrailer} title="Watch Trailer"></Button>
        <Modal isOpen={isOpen} onClose={closeModal} title="Movie Details">
          <h3>{data.original_title}</h3>
          
          <YouTube videoId={Trailer.key} opts={{playerVars: {
            origin: window.location.origin
          } }}
          />
          <button onClick={closeModal}>Close</button>
        </Modal>
      </div>
    </div>
  )
}

export default index
