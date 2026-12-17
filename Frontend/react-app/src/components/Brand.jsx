import React from "react";
import { Link } from "react-router-dom";
import "./Brand.css";

const Brand = ({ className = "" }) => (
  <Link to="/" className={`brand ${className}`} aria-label="Velora Health home">
    <span className="brand-mark" aria-hidden="true">+</span>
    <span className="brand-name">
      Velora
      <span className="brand-descriptor">HEALTH</span>
    </span>
  </Link>
);

export default Brand;
