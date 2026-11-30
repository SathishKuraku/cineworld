import React from "react";
import { Navigate } from "react-router-dom";

const index = ({ user, loading, children }) => {

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default index;