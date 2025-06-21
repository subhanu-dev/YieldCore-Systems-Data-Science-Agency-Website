import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAnimations } from '../context/AnimationsContext';
import { FiArrowRight } from 'react-icons/fi';

/**
 * AnimatedButton - A wrapper component to add animations to buttons
 * @param {Object} props 
 * @param {React.ReactNode} props.children - Child content (usually Button component)
 * @param {string} props.id - Unique identifier
 * @param {boolean} props.magnetic - Whether to enable magnetic effect
 * @param {boolean} props.spotlight - Whether to add spotlight effect
 * @param {boolean} props.animateArrow - Whether to animate arrow icon
 * @param {boolean} props.animate3d - Whether to add 3D hover effect
 * @param {object} props.magneticOptions - Options for magnetic effect
 * @param {React.ReactNode} props.icon - Icon to use instead of default arrow
 * @param {object} props.motionProps - Additional props for motion.div
 */
const AnimatedButton = ({
  children,
  id,
  magnetic = false,
  spotlight = false,
  animateArrow = false,
  animate3d = true,
  magneticOptions = {},
  icon = <FiArrowRight />,
  motionProps = {},
  ...props
}) => {
  const buttonRef = useRef(null);
  const { registerMagneticElement } = useAnimations();

  // Apply animation effects
  useEffect(() => {
    let cleanup;
    if (magnetic && buttonRef.current) {
      cleanup = registerMagneticElement(`button-${id}`, buttonRef.current, magneticOptions);
    }

    return () => {
      if (cleanup) cleanup();
    };
  }, [id, magnetic, magneticOptions, registerMagneticElement]);

  // Detect if children is a Button component
  const isButtonWithProps = React.isValidElement(children);
  
  // Add class names based on props
  const additionalClassNames = [
    animate3d ? 'btn-3d' : '',
    spotlight ? 'spotlight' : '',
  ].filter(Boolean).join(' ');

  // Wrap with animated arrow if needed
  const contentWithAnimatedIcon = animateArrow ? (
    <>
      {isButtonWithProps ? children.props.children : children}
      <motion.div
        animate={{ x: [0, 5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
        className="ml-2 inline-flex items-center"
      >
        {icon}
      </motion.div>
    </>
  ) : (
    children
  );

  // If children is a Button component, clone it and add our classes
  if (isButtonWithProps) {
    const buttonWithClasses = React.cloneElement(children, {
      className: `${children.props.className || ''} ${additionalClassNames}`,
      children: contentWithAnimatedIcon
    });

    // Return button wrapped in motion.div if needed
    return magnetic ? (
      <motion.div
        ref={buttonRef}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        {...motionProps}
        {...props}
      >
        {buttonWithClasses}
      </motion.div>
    ) : (
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        {...motionProps}
        {...props}
      >
        {buttonWithClasses}
      </motion.div>
    );
  }

  // For regular children
  return magnetic ? (
    <motion.div
      ref={buttonRef}
      className={additionalClassNames}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      {...motionProps}
      {...props}
    >
      {contentWithAnimatedIcon}
    </motion.div>
  ) : (
    <motion.div
      className={additionalClassNames}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      {...motionProps}
      {...props}
    >
      {contentWithAnimatedIcon}
    </motion.div>
  );
};

export default AnimatedButton;