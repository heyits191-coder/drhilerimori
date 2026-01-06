
import React from 'react';
import { Review } from './types';

export const CLINIC_NAME = "DR. HILERI MORI";
export const BRAND_SUBTEXT = "HARMONY FAMILY DENTAL CLINIC";
export const HERO_TITLE = "Bringing smiles to life";
export const HERO_SUBTITLE = "Basics to advance dental care, from kids to adults";

export const COLORS = {
  primary: "#1a1a1a",
  accent: "#fb923c", // Brand orange from screenshot
  bg: "#ffffff",
  text: "#2c2c2c"
};

export const REVIEWS: Review[] = [
  {
    id: "1",
    author: "Amit Shah",
    text: "Dr. Hileri is extremely professional and patient. She explained the entire root canal process clearly and ensured I was comfortable throughout. Highly recommended!",
    rating: 5
  },
  {
    id: "2",
    author: "Priya Mehta",
    text: "The clinic atmosphere is very calm and clean. My kids actually enjoy their dental visits now. The pediatric care here is exceptional.",
    rating: 5
  },
  {
    id: "3",
    author: "Rahul Verma",
    text: "Found this clinic through Google and I'm glad I did. Excellent cosmetic work on my veneers. The results look so natural. Best dental experience in the city.",
    rating: 5
  },
  {
    id: "4",
    author: "Sneha Kapoor",
    text: "Very hygiene conscious and modern equipment. Dr. Hileri takes her time with each patient. I never felt rushed or unheard.",
    rating: 5
  }
];

export const Icons = {
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>
  ),
  YouTube: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2h15a2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2Z"/><path d="m10 15 5-3-5-3z"/></svg>
  ),
  Instagram: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
  ),
  WhatsApp: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-10.4 8.38 8.38 0 0 1 4.4 1.2L21 3Z"/></svg>
  )
};
