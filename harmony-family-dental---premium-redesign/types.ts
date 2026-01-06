
// Added React import to provide access to the React namespace for types like ReactNode
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
}