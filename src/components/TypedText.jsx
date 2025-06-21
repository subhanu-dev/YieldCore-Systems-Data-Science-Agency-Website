import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * TypedText - Animated typing text effect without glitches
 * 
 * @param {Object} props
 * @param {Array} props.phrases - Array of strings to type
 * @param {Number} props.typingSpeed - Typing speed in ms per character
 * @param {Number} props.deletingSpeed - Deleting speed in ms per character
 * @param {Number} props.delayAfterType - Delay after typing in ms
 * @param {Number} props.delayAfterDelete - Delay after deleting in ms
 * @param {Boolean} props.loop - Whether to loop through phrases
 * @param {Boolean} props.cursor - Whether to show cursor
 * @param {String} props.className - Additional CSS class names
 * @param {String} props.cursorColor - Color of cursor
 */
const TypedText = ({
  phrases = ['First phrase', 'Second phrase', 'Third phrase'],
  typingSpeed = 100,
  deletingSpeed = 50,
  delayAfterType = 2000,
  delayAfterDelete = 500,
  loop = true,
  cursor = true,
  className = '',
  cursorColor = '#1ee8a1',
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const timeoutRef = useRef(null);
  const isMountedRef = useRef(true);
  
  // Handle the typing animation logic
  useEffect(() => {
    // Clear any existing timeout
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    // If we're not in a valid state, reset
    if (!phrases || phrases.length === 0) return;
    
    // If we're paused, don't do anything
    if (isPaused) return;
    
    const currentPhrase = phrases[currentPhraseIndex];
    
    if (isTyping) {
      // If we're typing and finished the current phrase
      if (displayedText.length >= currentPhrase.length) {
        setIsTyping(false);
        
        // Delay before starting to delete
        timeoutRef.current = setTimeout(() => {
          if (!isMountedRef.current) return;
          setIsDeleting(true);
        }, delayAfterType);
      } else {
        // Continue typing
        const nextChar = currentPhrase.charAt(displayedText.length);
        const nextText = displayedText + nextChar;
        
        setDisplayedText(nextText);
        
        // Schedule typing of next character
        timeoutRef.current = setTimeout(() => {
          if (!isMountedRef.current) return;
          setIsTyping(true);
        }, typingSpeed);
      }
    } else if (isDeleting) {
      // If we've deleted everything
      if (displayedText.length === 0) {
        setIsDeleting(false);
        
        // Move to next phrase
        const nextPhraseIndex = loop
          ? (currentPhraseIndex + 1) % phrases.length
          : Math.min(currentPhraseIndex + 1, phrases.length - 1);
          
        // Delay before typing next phrase
        timeoutRef.current = setTimeout(() => {
          if (!isMountedRef.current) return;
          setCurrentPhraseIndex(nextPhraseIndex);
          setIsTyping(true);
        }, delayAfterDelete);
      } else {
        // Continue deleting
        const nextText = displayedText.substring(0, displayedText.length - 1);
        
        setDisplayedText(nextText);
        
        // Schedule deletion of next character
        timeoutRef.current = setTimeout(() => {
          if (!isMountedRef.current) return;
          setIsDeleting(true);
        }, deletingSpeed);
      }
    } else {
      // If neither typing nor deleting, start typing
      setIsTyping(true);
    }
    
    // Cleanup function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [
    displayedText,
    isTyping,
    isDeleting,
    currentPhraseIndex,
    isPaused,
    phrases,
    typingSpeed,
    deletingSpeed,
    delayAfterType,
    delayAfterDelete,
    loop
  ]);
  
  // Set up cleanup when component unmounts
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  
  // Pause typing when component is not visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPaused(document.hidden);
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);
  
  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{displayedText}</span>
      {cursor && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ 
            repeat: Infinity, 
            duration: 1,
            repeatType: "loop",
            ease: "linear"
          }}
          className="ml-0.5"
          style={{ color: cursorColor }}
        >
          |
        </motion.span>
      )}
    </span>
  );
};

export default TypedText;