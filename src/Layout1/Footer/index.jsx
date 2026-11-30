import React from "react";
import { Link } from "react-router-dom";
import "./index.scss";

const Footer = () => {
  return (
    <footer className="main-footer">

      <div className="footer-top">

        <div className="footer-logo">
          <h2>CineWorld<span>.</span></h2>
          <p>
            Experience the world of cinema.
            Find movies, discover stories and enjoy entertainment.
          </p>
        </div>

        <div className="footer-column">
          <h3>Discover</h3>
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/tv">TV Shows</Link>
          <Link to="/trending">Trending</Link>
        </div>

        <div className="footer-column">
          <h3>Support</h3>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
        </div>

        <div className="footer-column">
          <h3>Follow Us</h3>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} CineWorld. All rights reserved.</p>
        <p>Made for people who love cinema ❤️</p>
      </div>

    </footer>
  );
};

export default Footer;