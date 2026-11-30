import React, { useState, useEffect } from "react";
import { popularMovies, searchMovies, popularTv } from "./api/index";
import Router from "./Router";
import useDebounce from "./hooks/useDebounce";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from './hooks/firebase';

import "./App.scss";
import usePagination from "./hooks/usePagination";

const App = () => {
  const [data, setData] = useState([]);
  const [tv, setTv] = useState([]);
  const [search, setSearch] = useState("");
  const { debounceSearch } = useDebounce(search);
  const { currentPage, handlePrevPage, handleNextPage } = usePagination();
   const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

   useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [movieRes, tvRes] = await Promise.all([
          debounceSearch.trim()
            ? searchMovies(debounceSearch, currentPage)
            : popularMovies(currentPage),

          popularTv(currentPage),
        ]);

        setData(movieRes.data.results);
        setTv(tvRes.data.results);
        
      } catch (error) {
        console.log("API Error:", error);
      }
    };

    fetchData();
  }, [currentPage, debounceSearch]);

  return (
    <div>
      <Router
        user = {user}
        loading = {loading}

        currentPage={currentPage}
        handleNextPage={handleNextPage}
        handlePrevPage={handlePrevPage}
        search={search}
        setSearch={setSearch}
        data={data}
        tv={tv}
      />
    </div>
  );
};

export default App;

