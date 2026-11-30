import React from 'react'
import axios from "axios"

const Apikey = "13aa48f0085ed489f660096992546aa6";
const BaseUrl = "https://api.themoviedb.org/3/";

export function popularMovies(currentPage){
    const response = axios.get(`${BaseUrl}movie/popular`,{
        params:{
            api_key:Apikey,
            page: currentPage,
        },
    });
    return response;
}

export function popularTv(currentPage){
    const response = axios.get(`${BaseUrl}tv/popular`,{
        params:{
            api_key:Apikey,
            page: currentPage,
        },
    });
    return response;
}


export function searchMovies(query,currentPage){
    const response = axios.get(`${BaseUrl}search/movie`,{
        params:{
            api_key:Apikey,
            page: currentPage,
            query:query,
        },
    });
    return response;
}

export function movieDetails(id){
    const response = axios.get(`${BaseUrl}movie/${id}`,{
        params:{
            api_key:Apikey,
        },
    });
    return response;
}

export function movieTrailer(id) {
  const response =axios.get(`${BaseUrl}movie/${id}/videos`, {
    params: {
      api_key: Apikey,
    },
  });
  return response;
}

export function movieCast(id) {
  const response = axios.get(`${BaseUrl}movie/${id}/credits`, {
    params: {
      api_key: Apikey,
    },
  });
  return response;
}

export function tvDetails(id) {
  const response = axios.get(`${BaseUrl}tv/${id}`, {
    params: {
      api_key: Apikey,
    },
  });
  return response;
}

export function tvTrailer(id) {
  const response = axios.get(`${BaseUrl}tv/${id}/videos`, {
    params: {
      api_key: Apikey,
    },
  });
  return response;
}

export function tvCast(id) {
  const response = axios.get(`${BaseUrl}tv/${id}/credits`, {
    params: {
      api_key: Apikey,
    },
  });
    return response;
}

export function personalDetails(id) {
  const response = axios.get(`${BaseUrl}person/${id}`, {
    params: {
      api_key: Apikey,
    },
  });
  return response;
}