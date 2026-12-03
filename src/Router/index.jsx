
import React, { lazy, Suspense } from "react";
import { Routes, Route, BrowserRouter, Outlet } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../hooks/firebase";

import Navbar from "../Layout1/Navbar";
import Footer from "../Layout1/Footer";
import Loader from "../Components/Loader";
import MovieDetails from "../Pages/MovieDetails";
import TvDetails from "../Pages/TvDetails";
import PersonalDetails from "../Pages/PersonalDetails";

import Login from "../Components/Login";
import ProtectedRoute from "../Components/ProtectedRoute";
import Signup from "../Components/Signup";

const Home = lazy(() => import("../Pages/Home"));
const Tv = lazy(() => import("../Pages/Tvshow"));


const Layout = ({ search, setSearch, data }) => {
  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        data={data}
        onLogout={() => signOut(auth)}
      />

      <Outlet />

      <Footer />
    </>
  );
};

const index = ({
  data,
  search,
  setSearch,
  currentPage,
  handleNextPage,
  handlePrevPage,
  tv,
  user,
  loading,
}) => {

  return (
    <BrowserRouter>
      <Routes>


        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/*protect the page */}
        {/* <Route
          element={
            <ProtectedRoute user={user} loading={loading}>
              <Layout search={search} setSearch={setSearch} data={data} />
            </ProtectedRoute>
          }
        > */}

        <Route
          element={
            <Layout
              search={search}
              setSearch={setSearch}
              data={data}
              user={user}
            />
          }
        >

          <Route
            path="/"
            element={
              <Suspense fallback={<Loader />}>
                <Home
                  data={data}
                  currentPage={currentPage}
                  handleNextPage={handleNextPage}
                  handlePrevPage={handlePrevPage}
                  user={user}
                />
              </Suspense>
            }
          />

          <Route
            path="/tv"
            element={
              <Suspense fallback={<Loader />}>
                <Tv
                  data={tv}
                  currentPage={currentPage}
                  handleNextPage={handleNextPage}
                  handlePrevPage={handlePrevPage}
                />
              </Suspense>
            }
          />

          <Route
            path="/movie/:id"
            element={
              <Suspense fallback={<Loader />}>
                <MovieDetails />
              </Suspense>
            }
          />

          <Route
            path="/tv/:id"
            element={
              <Suspense fallback={<Loader />}>
                <TvDetails />
              </Suspense>
            }
          />

          <Route
            path="/person/:id"
            element={
              <Suspense fallback={<Loader />}>
                <PersonalDetails />
              </Suspense>
            }
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default index;
