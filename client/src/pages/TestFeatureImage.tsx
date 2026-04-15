import React, { useState } from 'react';

export default function TestFeatureImage() {
  const [imageSrc] = useState<string>('/images/pick-and-pack.png');
  const [error] = useState<string | null>(null);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Feature Image Analysis</h1>
      
      {error && (
        <div className="p-4 bg-red-100 text-red-800 rounded mb-4">
          Error: {error}
        </div>
      )}
      
      {imageSrc && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold mt-4 mb-2">Image Source URL</h2>
          <pre className="p-3 bg-gray-100 rounded">{imageSrc}</pre>
          
          <h2 className="text-xl font-semibold mt-4 mb-2">Image Preview</h2>
          <img src={imageSrc} alt="Feature" className="h-24 mb-2" />
          
          <h2 className="text-xl font-semibold mt-4 mb-2">Image Element</h2>
          <pre className="p-3 bg-gray-100 rounded overflow-x-auto">
            {`<img src="${imageSrc}" alt="Feature" />`}
          </pre>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-xl font-semibold mt-4 mb-2">Our Logo Images</h2>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p>Exakta Logo</p>
            <img src="/images/exakta.jpeg" alt="Exakta Logo" className="h-12" />
            <pre className="text-xs mt-2 bg-gray-100 p-2 rounded">{'/images/exakta.jpeg'}</pre>
          </div>
          <div>
            <p>Bennett Graphics Logo</p>
            <img src="/images/bennett-graphics.jpeg" alt="Bennett Graphics Logo" className="h-12" />
            <pre className="text-xs mt-2 bg-gray-100 p-2 rounded">{'/images/bennett-graphics.jpeg'}</pre>
          </div>
          <div>
            <p>Printpost Logo</p>
            <img src="/images/printpost.png" alt="Printpost Logo" className="h-12" />
            <pre className="text-xs mt-2 bg-gray-100 p-2 rounded">{'/images/printpost.png'}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}