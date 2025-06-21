import React from 'react';

const TechLogos = () => {
  // Tech stack logos (replace with actual tech logos)
  const techs = [
    { name: 'Python', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=Python' },
    { name: 'TensorFlow', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=TensorFlow' },
    { name: 'PyTorch', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=PyTorch' },
    { name: 'AWS', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=AWS' },
    { name: 'Google Cloud', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=GCP' },
    { name: 'Kubernetes', logo: 'https://dummyimage.com/120x60/e0e0e0/333333&text=K8s' }
  ];

  return (
    <div className="flex items-center gap-16 px-8">
      {techs.map((tech, index) => (
        <div 
          key={index} 
          className="flex-shrink-0 opacity-70 hover:opacity-100 transition-all duration-300"
        >
          <img src={tech.logo} alt={tech.name} className="h-10 md:h-14 w-auto" />
        </div>
      ))}
    </div>
  );
};

export default TechLogos;