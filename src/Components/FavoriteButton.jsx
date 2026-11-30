
import React, { useEffect, useState } from "react";
import {
  addFavorite,
  removeFavorite,
  getFavorites
} from "../hooks/favorites";

const FavoriteButton = ({ item, user }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (!user) {
      setIsFavorite(false);
      return;
    }

    const unsubscribe = getFavorites(user.uid, (movies) => {
      setIsFavorite(
        movies.some((movie) => movie.id === item.id)
      );
    });

    return () => unsubscribe();
  }, [user, item.id]);

  const handleFavorite = async () => {
    if (!user) {
      alert("Please login to add favorites");
      return;
    }

    try {
      if (isFavorite) {
        await removeFavorite(user.uid, item.id);
      } else {
        await addFavorite(user.uid, item);
      }
    } catch (error) {
      console.log("Favorite Error:", error);
    }
  };

  return (
    <button
      className="favorite-btn"
      onClick={handleFavorite}
    >
      {isFavorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
    </button>
  );
};

export default FavoriteButton;
