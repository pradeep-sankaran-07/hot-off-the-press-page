import React from 'react';

export interface HowToUseSectionProps {
  howToUse: string;
  helpLink?: string;
}

const HowToUseSection: React.FC<HowToUseSectionProps> = ({ howToUse, helpLink }) => {
  return (
    <div className="space-y-2">
      {howToUse.split('\n').map((line, index) => (
        <div key={index} className="flex items-start">
          <span className="mr-2" style={{ color: '#82BAD6' }}>{line.substring(0, 1)}</span>
          <span style={{ color: '#333333' }}>{line.substring(1).trim()}</span>
        </div>
      ))}
      {helpLink && (
        <div className="mt-3">
          <a href={helpLink} target="_blank" rel="noopener noreferrer" className="text-sm flex items-center hover:opacity-80 transition-opacity" style={{ color: '#82BAD6' }}>
            <span className="underline">Learn more</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      )}
    </div>
  );
};

export default HowToUseSection;
