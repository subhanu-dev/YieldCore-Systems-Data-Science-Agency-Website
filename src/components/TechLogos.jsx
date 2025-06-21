import React from 'react';

const TechLogos = () => {
  // Tech stack logos (replace with actual tech logos)
  const techs = [
    { name: 'Python', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg' },
    { name: 'TensorFlow', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Tensorflow_logo.svg' },
    { name: 'PyTorch', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/10/PyTorch_logo_icon.svg' },
    { name: 'AWS', logo: 'https://a0.awsstatic.com/libra-css/images/logos/aws_logo_smile_1200x630.png' },
    { name: 'Google Cloud', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Google_Cloud_logo.svg' },
    { name: 'Kubernetes', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg' }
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