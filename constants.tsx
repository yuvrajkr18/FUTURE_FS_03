
import React from 'react';

export const BRAND_NAME = "Starbucks Reimagined";
export const CONCEPT = "Eco-Futurism";

export const COLORS = {
  primary: "#0B3D2E", // Deep Forest
  secondary: "#1B5E20", // Lush Green
  accent: "#B87333", // Copper
  text: "#E0F2F1", // Mint Frost
  background: "#051A14" // Obsidian Green
};

export const Logo = () => (
  <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 hover:rotate-12">
    <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="2"/>
    <path d="M50 20C40 20 30 30 30 50C30 70 40 80 50 80C60 80 70 70 70 50C70 30 60 20 50 20Z" stroke="currentColor" strokeWidth="2"/>
    <path d="M50 35C45 35 40 40 40 50C40 60 45 65 50 65C55 65 60 60 60 50C60 40 55 35 50 35Z" fill="currentColor" fillOpacity="0.5"/>
    <circle cx="50" cy="50" r="10" fill="currentColor"/>
  </svg>
);
