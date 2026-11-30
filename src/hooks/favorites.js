
import {
  doc,
  setDoc,
  deleteDoc,
  collection,
  onSnapshot
} from "firebase/firestore";

import { db } from "./firebase";

// Add movie to Favorites
export const addFavorite = async (userId, movie) => {
  await setDoc(
    doc(db, "users", userId, "favorites", String(movie.id)),
    {
      id: movie.id,
      title: movie.title || movie.name,
      poster_path: movie.poster_path,
      overview: movie.overview,
      vote_average: movie.vote_average,
      release_date: movie.release_date || movie.first_air_date,
      media_type: movie.media_type || "movie"
    }
  );
};

// Remove movie from Favorites
export const removeFavorite = async (userId, movieId) => {
  await deleteDoc(
    doc(db, "users", userId, "favorites", String(movieId))
  );
};

// Get user's Favorites
export const getFavorites = (userId, callback) => {
  return onSnapshot(
    collection(db, "users", userId, "favorites"),
    (snapshot) => {
      callback(snapshot.docs.map((doc) => doc.data()));
    },
    (error) => {
      console.log("Favorites Error:", error);
    }
  );
};
