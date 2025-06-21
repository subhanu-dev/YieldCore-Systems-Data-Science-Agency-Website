import React from 'react';

const ClientLogos = () => {
  // Sample client logos (replace with actual client logos)
  const logos = [
    { name: 'Client 1', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=Client+1' },
    { name: 'Client 2', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=Client+2' },
    { name: 'Client 3', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=Client+3' },
    { name: 'Client 4', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=Client+4' },
    { name: 'Client 5', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=Client+5' },
    { name: 'Client 6', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=Client+6' }
  ];

  return (
    <div className="flex items-center gap-16 px-8">
      {logos.map((client, index) => (
        <div 
          key={index} 
          className="flex-shrink-0 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
        >
          <img src={client.logo} alt={client.name} className="h-12 md:h-16 w-auto" />
        </div>
      ))}
    </div>
  );
};

export default ClientLogos;