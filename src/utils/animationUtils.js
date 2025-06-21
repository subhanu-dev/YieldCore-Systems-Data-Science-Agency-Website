/**
 * Animation Utilities
 * 
 * A collection of advanced animation utility functions for creating
 * interactive and visually striking effects throughout the website.
 */

/**
 * Creates a particle system with configurable parameters
 * @param {HTMLElement} container - DOM element to attach particles to
 * @param {Object} options - Configuration options
 * @returns {Function} - Cleanup function
 */
export const createParticles = (container, options = {}) => {
  const {
    count = 20,
    minSize = 1,
    maxSize = 5,
    minSpeed = 1,
    maxSpeed = 3,
    colorBase = '#ffffff',
    colorVariation = 20,
    zIndex = 0,
    opacity = 0.7,
  } = options;
  
  if (!container) return () => {};
  
  // Convert hex to RGB
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 255, g: 255, b: 255 };
  };
  
  const baseColor = hexToRgb(colorBase);
  const particles = [];
  
  // Create particles
  for (let i = 0; i < count; i++) {
    // Create particle element
    const particle = document.createElement('div');
    
    // Calculate random properties
    const size = Math.random() * (maxSize - minSize) + minSize;
    const speed = Math.random() * (maxSpeed - minSpeed) + minSpeed;
    const colorVariant = (value) => {
      return Math.min(255, Math.max(0, value + (Math.random() * colorVariation * 2 - colorVariation)));
    };
    
    // Generate slightly varied colors
    const r = colorVariant(baseColor.r);
    const g = colorVariant(baseColor.g);
    const b = colorVariant(baseColor.b);
    
    // Set initial position and styles
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const alpha = Math.random() * opacity + 0.2;
    
    particle.style.cssText = `
      position: absolute;
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background-color: rgba(${r}, ${g}, ${b}, ${alpha});
      box-shadow: 0 0 ${size * 2}px rgba(${r}, ${g}, ${b}, ${alpha / 2});
      pointer-events: none;
      transform: translate(-50%, -50%);
      z-index: ${zIndex};
    `;
    
    // Add to container
    container.appendChild(particle);
    
    // Store particle data
    particles.push({
      element: particle,
      x,
      y,
      speed: speed * (Math.random() > 0.5 ? 1 : -1),
      angle: Math.random() * Math.PI * 2,
      angleSpeed: (Math.random() * 0.2 + 0.1) * (Math.random() > 0.5 ? 1 : -1),
      size
    });
  }
  
  // Animation loop
  let animationFrameId;
  const animate = () => {
    particles.forEach(particle => {
      // Update angle and position
      particle.angle += particle.angleSpeed / 100;
      particle.x += Math.cos(particle.angle) * particle.speed / 30;
      particle.y += Math.sin(particle.angle) * particle.speed / 30;
      
      // Wrap around edges
      if (particle.x < -10) particle.x = 110;
      if (particle.x > 110) particle.x = -10;
      if (particle.y < -10) particle.y = 110;
      if (particle.y > 110) particle.y = -10;
      
      // Update DOM
      particle.element.style.left = `${particle.x}%`;
      particle.element.style.top = `${particle.y}%`;
    });
    
    animationFrameId = requestAnimationFrame(animate);
  };
  
  // Start animation
  animate();
  
  // Return cleanup function
  return () => {
    cancelAnimationFrame(animationFrameId);
    particles.forEach(particle => {
      if (particle.element && particle.element.parentNode) {
        particle.element.parentNode.removeChild(particle.element);
      }
    });
  };
};

/**
 * Creates a magnetic effect on an element
 * @param {HTMLElement} element - DOM element to apply effect to
 * @param {Object} options - Configuration options
 * @returns {Function} - Cleanup function
 */
export const createMagneticEffect = (element, options = {}) => {
  if (!element) return () => {};
  
  const {
    intensity = 0.5,
    ease = 0.1,
    distance = 100,
    scale = 1.1
  } = options;
  
  let bounds;
  let active = false;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let animationFrameId;
  
  const calculateBounds = () => {
    bounds = element.getBoundingClientRect();
  };
  
  const onMouseMove = (e) => {
    if (!active || !bounds) return;
    
    // Get mouse position
    const { clientX, clientY } = e;
    
    // Calculate distance between mouse and element center
    const x = clientX - bounds.left - bounds.width / 2;
    const y = clientY - bounds.top - bounds.height / 2;
    const dist = Math.sqrt(x * x + y * y);
    
    // Check if mouse is within effective range
    if (dist < distance) {
      // Calculate magnetic pull (stronger when closer)
      const pull = 1 - dist / distance;
      targetX = x * intensity * pull;
      targetY = y * intensity * pull;
    } else {
      // Reset if out of range
      targetX = 0;
      targetY = 0;
    }
  };
  
  const onMouseEnter = () => {
    active = true;
    calculateBounds();
    element.style.willChange = 'transform';
    element.style.transition = 'transform 0.1s cubic-bezier(0.16, 1, 0.3, 1)';
    if (!animationFrameId) animate();
  };
  
  const onMouseLeave = () => {
    active = false;
    // Reset targets
    targetX = 0;
    targetY = 0;
  };
  
  const onResize = () => {
    calculateBounds();
  };
  
  const animate = () => {
    // Smooth transition with easing
    currentX += (targetX - currentX) * ease;
    currentY += (targetY - currentY) * ease;
    
    // Apply transformation
    element.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(${active && (targetX || targetY) ? scale : 1})`;
    
    // Check if we need to continue animation
    const moving = Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1 || active;
    
    if (moving) {
      animationFrameId = requestAnimationFrame(animate);
    } else {
      // Reset transform if done
      if (!active) element.style.transform = 'translate3d(0, 0, 0) scale(1)';
      animationFrameId = null;
    }
  };
  
  // Add event listeners
  element.addEventListener('mouseenter', onMouseEnter);
  element.addEventListener('mouseleave', onMouseLeave);
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('resize', onResize);
  
  // Initial setup
  calculateBounds();
  
  // Return cleanup function
  return () => {
    element.removeEventListener('mouseenter', onMouseEnter);
    element.removeEventListener('mouseleave', onMouseLeave);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('resize', onResize);
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    element.style.transform = '';
  };
};

/**
 * Creates a parallax effect on elements based on scroll position
 * @param {Array|HTMLElement} elements - DOM elements to apply effect to
 * @param {Object} options - Configuration options
 * @returns {Function} - Cleanup function
 */
export const createParallaxEffect = (elements, options = {}) => {
  const {
    speedFactor = 0.1,
    direction = 'vertical',
    easing = 0.1,
    breakpoints = { mobile: 768 }
  } = options;
  
  // Normalize elements into array
  const elementArray = Array.isArray(elements) ? elements : [elements];
  if (!elementArray.length) return () => {};
  
  // Skip on small screens if specified
  const isMobile = window.innerWidth <= breakpoints.mobile;
  const disableMobile = options.disableOnMobile ?? true;
  
  if (disableMobile && isMobile) {
    return () => {};
  }
  
  // Track element positions
  const elementData = elementArray.map(element => {
    if (!element) return null;
    
    // Get speed attribute or default
    const speed = parseFloat(element.dataset.speed || speedFactor);
    
    return {
      element,
      initialY: 0,
      targetY: 0,
      currentY: 0,
      speed: direction === 'reverse' ? -speed : speed,
      rect: null
    };
  }).filter(Boolean);
  
  let ticking = false;
  let animationFrameId;
  
  const updateElementPositions = () => {
    // Recalculate bounding rects
    elementData.forEach(data => {
      data.rect = data.element.getBoundingClientRect();
    });
  };
  
  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        elementData.forEach(data => {
          if (!data.rect) return;
          
          // Check if element is in viewport
          const windowHeight = window.innerHeight;
          const isInView = 
            data.rect.bottom > 0 && 
            data.rect.top < windowHeight;
            
          if (isInView) {
            // Calculate how far the element is from the center of viewport
            const distFromCenter = (data.rect.top + data.rect.height/2) - windowHeight/2;
            data.targetY = -distFromCenter * data.speed;
          }
        });
        
        ticking = false;
      });
      
      ticking = true;
    }
  };
  
  const animateElements = () => {
    let isAnimating = false;
    
    elementData.forEach(data => {
      data.currentY += (data.targetY - data.currentY) * easing;
      
      const roundedY = Math.round(data.currentY * 100) / 100;
      if (roundedY !== data.initialY) {
        isAnimating = true;
        data.element.style.transform = `translate3D(0, ${roundedY}px, 0)`;
      }
    });
    
    if (isAnimating) {
      animationFrameId = requestAnimationFrame(animateElements);
    }
  };
  
  // Set up
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('resize', updateElementPositions);
  
  // Initial calculations
  updateElementPositions();
  handleScroll();
  animationFrameId = requestAnimationFrame(animateElements);
  
  // Return cleanup
  return () => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('resize', updateElementPositions);
    cancelAnimationFrame(animationFrameId);
    
    // Reset transforms
    elementData.forEach(data => {
      data.element.style.transform = '';
    });
  };
};

/**
 * Creates a typing effect for text elements
 * @param {HTMLElement} element - DOM element to apply effect to
 * @param {Array<string>} phrases - Phrases to cycle through
 * @param {Object} options - Configuration options
 * @returns {Function} - Cleanup function
 */
export const createTypingEffect = (element, phrases, options = {}) => {
  if (!element || !phrases.length) return () => {};
  
  const {
    typingSpeed = 100,
    deletingSpeed = 50,
    delayAfterType = 2000,
    delayAfterDelete = 500,
    loop = true,
    cursor = true,
    cursorChar = '|',
    cursorBlinkSpeed = 500
  } = options;
  
  let currentPhraseIndex = 0;
  let currentCharIndex = 0;
  let isDeleting = false;
  let timeoutId;
  
  // Find longest phrase to set minimum width
  const longestPhrase = phrases.reduce(
    (longest, phrase) => phrase.length > longest.length ? phrase : longest, 
    phrases[0]
  );
  
  // Save original element content
  const originalContent = element.textContent;
    // Set min width based on content to prevent layout shifts
  const tempSpan = document.createElement('span');
  tempSpan.style.visibility = 'hidden';
  tempSpan.style.position = 'absolute';
  tempSpan.style.fontSize = window.getComputedStyle(element).fontSize;
  tempSpan.style.fontFamily = window.getComputedStyle(element).fontFamily;
  tempSpan.style.fontWeight = window.getComputedStyle(element).fontWeight;
  tempSpan.textContent = longestPhrase;
  document.body.appendChild(tempSpan);
  const minWidth = tempSpan.getBoundingClientRect().width;
  document.body.removeChild(tempSpan);
  
  // Set min width on element and ensure text color contrast
  element.style.display = 'inline-block';
  element.style.minWidth = `${minWidth}px`;
  element.style.color = 'inherit';
  element.style.textShadow = '0px 0px 3px rgba(0, 0, 0, 0.3)';
  
  // Add cursor element if enabled
  let cursorElement;
  if (cursor) {
    cursorElement = document.createElement('span');
    cursorElement.classList.add('typing-cursor');
    cursorElement.textContent = cursorChar;
    cursorElement.style.display = 'inline-block';
    cursorElement.style.marginLeft = '0.1em';
    cursorElement.style.animation = `cursorBlink ${cursorBlinkSpeed}ms infinite`;
    
    // Add blinking animation style
    const style = document.createElement('style');
    style.textContent = `
      @keyframes cursorBlink {
        0%, 49% { opacity: 1; }
        50%, 100% { opacity: 0; }
      }
    `;
    document.head.appendChild(style);
    
    element.appendChild(cursorElement);
  }
    const typeNextChar = () => {
    const currentPhrase = phrases[currentPhraseIndex];
    
    if (isDeleting) {
      // Delete characters
      currentCharIndex--;
      element.textContent = currentPhrase.substring(0, currentCharIndex);
      
      // If done deleting
      if (currentCharIndex <= 0) {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        timeoutId = setTimeout(typeNextChar, delayAfterDelete);
        return;
      }
      
      timeoutId = setTimeout(typeNextChar, deletingSpeed);
    } else {
      // Type characters
      currentCharIndex++;
      element.textContent = currentPhrase.substring(0, currentCharIndex);
      
      // If done typing
      if (currentCharIndex >= currentPhrase.length) {
        // If loop enabled, start deleting after delay
        if (loop) {
          isDeleting = true;
          timeoutId = setTimeout(typeNextChar, delayAfterType);
          return;
        }
      }
      
      timeoutId = setTimeout(typeNextChar, typingSpeed);
    }
    
    // Apply styles to ensure visibility
    element.style.color = 'white';
    element.style.fontWeight = 'bold';
    
    // Re-append cursor if needed
    if (cursor && cursorElement && !element.contains(cursorElement)) {
      element.appendChild(cursorElement);
    }
  };
  
  // Start typing
  timeoutId = setTimeout(typeNextChar, 0);
  
  // Return cleanup function
  return () => {
    clearTimeout(timeoutId);
    if (cursorElement && cursorElement.parentNode) {
      cursorElement.parentNode.removeChild(cursorElement);
    }
    element.textContent = originalContent; // Reset to original
    element.style.minWidth = '';
  };
};

/**
 * Creates a circular progress indicator
 * @param {HTMLElement} element - DOM element to transform into progress indicator
 * @param {number} value - Progress value (0-100)
 * @param {Object} options - Configuration options
 * @returns {Function} - Cleanup function (and update function)
 */
export const createCircularProgress = (element, value = 0, options = {}) => {
  if (!element) return () => {};
  
  const {
    size = 120,
    strokeWidth = 8,
    duration = 1.5,
    delay = 0,
    progressColor = '#1ee8a1',
    trailColor = 'rgba(200, 200, 200, 0.2)',
    counterAnimation = true,
    counterDecimals = 0,
    easing = 'cubic-bezier(0.34, 1.56, 0.64, 1)'
  } = options;
  
  // Ensure value is within range
  const normalizedValue = Math.min(100, Math.max(0, value));
  
  // Create SVG elements
  const xmlns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(xmlns, 'svg');
  const track = document.createElementNS(xmlns, 'circle');
  const progress = document.createElementNS(xmlns, 'circle');
  
  // Calculate dimensions
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (normalizedValue / 100) * circumference;
  
  // Set SVG attributes
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  
  // Set up track circle (background)
  track.setAttribute('cx', size / 2);
  track.setAttribute('cy', size / 2);
  track.setAttribute('r', radius);
  track.setAttribute('fill', 'none');
  track.setAttribute('stroke', trailColor);
  track.setAttribute('stroke-width', strokeWidth);
  
  // Set up progress circle
  progress.setAttribute('cx', size / 2);
  progress.setAttribute('cy', size / 2);
  progress.setAttribute('r', radius);
  progress.setAttribute('fill', 'none');
  progress.setAttribute('stroke', progressColor);
  progress.setAttribute('stroke-width', strokeWidth);
  progress.setAttribute('stroke-dasharray', circumference);
  progress.setAttribute('stroke-dashoffset', circumference);  // Start at 0%
  progress.setAttribute('transform', 'rotate(-90 ' + (size / 2) + ' ' + (size / 2) + ')');
  progress.style.transition = `stroke-dashoffset ${duration}s ${delay}s ${easing}`;
  
  // Create counter element if enabled
  const counterElement = document.createElement('div');
  if (counterAnimation) {
    counterElement.style.position = 'absolute';
    counterElement.style.top = '50%';
    counterElement.style.left = '50%';
    counterElement.style.transform = 'translate(-50%, -50%)';
    counterElement.style.fontSize = `${size * 0.25}px`;
    counterElement.style.fontWeight = 'bold';
    counterElement.textContent = '0';
  }
  
  // Clear element and add new children
  element.innerHTML = '';
  element.style.position = 'relative';
  element.style.display = 'inline-block';
  element.style.width = `${size}px`;
  element.style.height = `${size}px`;
  
  svg.appendChild(track);
  svg.appendChild(progress);
  element.appendChild(svg);
  
  if (counterAnimation) {
    element.appendChild(counterElement);
  }
  
  // Animate progress after a small delay
  setTimeout(() => {
    progress.style.strokeDashoffset = dashOffset;
    
    if (counterAnimation) {
      let startTime;
      const counterDuration = duration * 1000;
      
      const animateCounter = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / counterDuration, 1);
        
        const currentCount = Math.round(normalizedValue * progress * (10 ** counterDecimals)) / (10 ** counterDecimals);
        counterElement.textContent = currentCount.toFixed(counterDecimals);
        
        if (progress < 1) {
          requestAnimationFrame(animateCounter);
        } else {
          counterElement.textContent = normalizedValue.toFixed(counterDecimals);
        }
      };
      
      requestAnimationFrame(animateCounter);
    }
  }, 10);
  
  // Function to update the progress value
  const updateProgress = (newValue) => {
    const newNormalizedValue = Math.min(100, Math.max(0, newValue));
    const newDashOffset = circumference - (newNormalizedValue / 100) * circumference;
    
    progress.style.strokeDashoffset = newDashOffset;
    
    if (counterAnimation) {
      counterElement.textContent = newNormalizedValue.toFixed(counterDecimals);
    }
  };
  
  // Return cleanup function and updater
  return () => {
    element.innerHTML = '';
    return updateProgress;
  };
};

/**
 * Creates a tilt effect on an element with gyroscope support for mobile
 * @param {HTMLElement} element - DOM element to apply effect to
 * @param {Object} options - Configuration options
 */
export const createTiltEffect = (element, options = {}) => {
  if (!element) return () => {};
  
  const {
    max = 15,           // Maximum tilt in degrees
    perspective = 1000, // Perspective value for 3D space
    scale = 1.05,       // Scale on hover
    speed = 500,        // Transition speed
    easing = 'cubic-bezier(.03,.98,.52,.99)', // Transition easing
    gyroscope = true,   // Use gyroscope on mobile
    gyroSensitivity = 0.5 // Gyroscope sensitivity
  } = options;
  
  let width = 0;
  let height = 0;
  let left = 0;
  let top = 0;
  let transitionTimeout;
  let isHovered = false;
  let isGyroEnabled = false;
  let updateCall = null;
  
  // Device detection
  const isMobile = window.innerWidth <= 768;
  
  const setTransition = () => {
    clearTimeout(transitionTimeout);
    element.style.transition = `transform ${speed}ms ${easing}`;
    transitionTimeout = setTimeout(() => {
      element.style.transition = '';
    }, speed);
  };
  
  const updateElementPosition = () => {
    const rect = element.getBoundingClientRect();
    width = element.offsetWidth || rect.width;
    height = element.offsetHeight || rect.height;
    left = rect.left;
    top = rect.top;
  };
  
  const updateTilt = (event) => {
    if (updateCall !== null) {
      cancelAnimationFrame(updateCall);
    }
    
    updateCall = requestAnimationFrame(() => {
      const { clientX, clientY } = event;
      
      // Get position relative to element
      const x = clientX - left;
      const y = clientY - top;
      
      // Convert to percentage
      const xPerc = (x / width) * 2 - 1;
      const yPerc = (y / height) * 2 - 1;
      
      // Calculate tilt angles
      const tiltX = max * yPerc;
      const tiltY = max * xPerc * -1;
      
      // Apply transform
      element.style.transform = `perspective(${perspective}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(${scale}, ${scale}, ${scale})`;
    });
  };
  
  const resetTilt = () => {
    if (updateCall !== null) {
      cancelAnimationFrame(updateCall);
    }
    
    element.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };
  
  const handleGyroscope = (event) => {
    if (!isHovered || !isGyroEnabled) return;
    
    // Extract rotation data
    const { beta, gamma } = event;
    
    // Convert to normalized values (-1 to 1)
    const x = gamma * gyroSensitivity / 30; // gamma : -90 to 90
    const y = beta * gyroSensitivity / 30;  // beta : -180 to 180
    
    // Clamp values
    const clampedX = Math.max(-1, Math.min(1, x));
    const clampedY = Math.max(-1, Math.min(1, y));
    
    // Calculate tilt angles
    const tiltX = max * clampedY;
    const tiltY = max * clampedX;
    
    // Apply transform
    if (updateCall !== null) {
      cancelAnimationFrame(updateCall);
    }
    
    updateCall = requestAnimationFrame(() => {
      element.style.transform = `perspective(${perspective}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(${scale}, ${scale}, ${scale})`;
    });
  };
  
  const onMouseEnter = () => {
    isHovered = true;
    updateElementPosition();
    setTransition();
    
    // Enable gyroscope for mobile if supported
    if (isMobile && gyroscope && window.DeviceOrientationEvent) {
      isGyroEnabled = true;
      window.addEventListener('deviceorientation', handleGyroscope);
    }
  };
  
  const onMouseLeave = () => {
    isHovered = false;
    setTransition();
    resetTilt();
    
    // Disable gyroscope
    if (isGyroEnabled) {
      isGyroEnabled = false;
      window.removeEventListener('deviceorientation', handleGyroscope);
    }
  };
  
  const onMouseMove = (event) => {
    if (isHovered && !isGyroEnabled) {
      updateTilt(event);
    }
  };
  
  const onResize = () => {
    updateElementPosition();
  };
  
  // Set initial styles
  element.style.transformStyle = 'preserve-3d';
  element.style.willChange = 'transform';
  
  // Add event listeners
  element.addEventListener('mouseenter', onMouseEnter);
  element.addEventListener('mouseleave', onMouseLeave);
  element.addEventListener('mousemove', onMouseMove);
  window.addEventListener('resize', onResize);
  
  // Initial setup
  updateElementPosition();
  
  // Return cleanup function
  return () => {
    if (updateCall !== null) {
      cancelAnimationFrame(updateCall);
    }
    
    if (transitionTimeout) {
      clearTimeout(transitionTimeout);
    }
    
    element.removeEventListener('mouseenter', onMouseEnter);
    element.removeEventListener('mouseleave', onMouseLeave);
    element.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('resize', onResize);
    
    if (isGyroEnabled) {
      window.removeEventListener('deviceorientation', handleGyroscope);
    }
    
    element.style.transform = '';
    element.style.transformStyle = '';
  };
};

/**
 * Creates SVG wave animation effect
 * @param {HTMLElement} container - Container element
 * @param {Object} options - Configuration options
 */
export const createWaveAnimation = (container, options = {}) => {
  if (!container) return () => {};
  
  const {
    height = 100,
    width = "100%",
    waveCount = 3,
    colors = ['rgba(30, 232, 161, 0.3)', 'rgba(30, 232, 161, 0.2)', 'rgba(30, 232, 161, 0.1)'],
    speed = [15, 20, 25],
    amplitude = [20, 30, 25],
    frequency = [100, 80, 60],
  } = options;
  
  // Create SVG element
  const xmlns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(xmlns, 'svg');
  svg.setAttribute('width', width);
  svg.setAttribute('height', height);
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.style.display = 'block';
  
  // Generate paths
  const waves = [];
  
  for (let i = 0; i < waveCount; i++) {
    const path = document.createElementNS(xmlns, 'path');
    path.setAttribute('fill', colors[i % colors.length]);
    svg.appendChild(path);
    waves.push({
      path,
      speed: speed[i % speed.length],
      amplitude: amplitude[i % amplitude.length],
      frequency: frequency[i % frequency.length],
      offset: Math.random() * 100
    });
  }
  
  // Add SVG to container
  container.appendChild(svg);
  
  // Animation variables
  let animationFrameId;
  let startTime;
  
  // Animation function
  const animate = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = timestamp - startTime;
    
    // Update each wave
    waves.forEach((wave, index) => {
      // Calculate wave points
      let d = `M 0 ${height} `;
      
      // Get actual width (might be responsive)
      const svgWidth = svg.clientWidth || 1000;
      const segments = Math.ceil(svgWidth / 50); // Point every 50px
      
      for (let x = 0; x <= segments; x++) {
        const xPos = (x / segments) * svgWidth;
        
        // Calculate y position with sine wave
        const time = progress / 1000;
        const waveOffset = wave.offset + (time * wave.speed);
        const waveSine = Math.sin((xPos / wave.frequency) + waveOffset);
        const yPos = height - (height * 0.2) + (waveSine * wave.amplitude);
        
        d += `L ${xPos} ${yPos} `;
      }
      
      // Close the path
      d += `L ${svgWidth} ${height} Z`;
      
      // Update path
      wave.path.setAttribute('d', d);
    });
    
    animationFrameId = requestAnimationFrame(animate);
  };
  
  // Start animation
  animationFrameId = requestAnimationFrame(animate);
  
  // Update SVG dimensions on resize
  const handleResize = () => {
    const containerWidth = container.clientWidth;
    svg.setAttribute('width', containerWidth);
  };
  
  window.addEventListener('resize', handleResize);
  handleResize();
  
  // Return cleanup function
  return () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', handleResize);
    if (svg.parentNode === container) {
      container.removeChild(svg);
    }
  };
};