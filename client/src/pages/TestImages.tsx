import React from 'react';

export default function TestImages() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Testing Image Access</h1>
      
      <h2 className="text-xl font-semibold mt-4 mb-2">Exakta Logo</h2>
      <img src="/images/exakta.jpeg" alt="Exakta Logo" className="h-12 mb-6" />
      
      <h2 className="text-xl font-semibold mt-4 mb-2">Bennett Graphics Logo</h2>
      <img src="/images/bennett-graphics.jpeg" alt="Bennett Graphics Logo" className="h-12 mb-6" />
      
      <h2 className="text-xl font-semibold mt-4 mb-2">Printpost Logo</h2>
      <img src="/images/printpost.png" alt="Printpost Logo" className="h-12 mb-6" />
      
      <h2 className="text-xl font-semibold mt-4 mb-2">Feature Image (for comparison)</h2>
      <img src="/images/pick-and-pack.png" alt="Pick and Pack Feature" className="h-24" />
    </div>
  );
}