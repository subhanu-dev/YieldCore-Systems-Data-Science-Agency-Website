import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * AnimatedDataViz - Dynamic data visualization component
 * 
 * Displays interactive animated data visualizations including charts, 
 * graphs, and stats with smooth transitions and modern effects.
 * 
 * @param {Object} props
 * @param {string} props.chartType - Type of chart (bar, line, radar, polar)
 * @param {Array} props.data - Data points for visualization
 * @param {Array} props.labels - Labels for data points
 * @param {Array} props.colors - Colors for data visualization
 * @param {string} props.title - Chart title
 * @param {string} props.subtitle - Chart subtitle
 * @param {boolean} props.animated - Whether chart should animate
 * @param {boolean} props.interactive - Whether chart should be interactive
 * @param {Object} props.stats - Additional stats to display
 */
const AnimatedDataViz = ({
  chartType = 'bar',
  data = [75, 60, 90, 65, 85],
  labels = ['Data Science', 'Machine Learning', 'AI', 'Big Data', 'Analytics'],
  colors = ['#1ee8a1', '#4dabf7', '#6366f1', '#a855f7', '#ec4899'],
  title = 'Performance Metrics',
  subtitle = 'Company Growth Analysis',
  animated = true,
  interactive = true,
  stats = [
    { value: '87%', label: 'Accuracy' },
    { value: '2.4x', label: 'ROI' },
    { value: '+65%', label: 'Efficiency' }
  ],
  ...props
}) => {
  const [currentChart, setCurrentChart] = useState(chartType);
  const [isHovered, setIsHovered] = useState(null);
  const [inView, setInView] = useState(false);
  const chartContainerRef = useRef(null);
  
  // Determine max value for scaling
  const maxValue = Math.max(...data);
  const chartHeight = 200;
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
        when: "beforeChildren"
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };
  
  const statVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: custom => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: custom * 0.2,
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    })
  };
  
  // Bar chart height calculation
  const getBarHeight = (value) => {
    return (value / maxValue) * chartHeight;
  };
  
  // Line chart point positions
  const getLinePoints = () => {
    const width = 100 / (data.length - 1);
    return data.map((value, index) => ({
      x: index * width,
      y: 100 - ((value / maxValue) * 100)
    }));
  };
  
  const linePoints = getLinePoints();
  
  // Create SVG path for line chart
  const createLinePath = () => {
    if (data.length < 2) return '';
    const points = getLinePoints();
    return points.reduce((path, point, index) => {
      return path + (index === 0 ? `M${point.x},${point.y}` : ` L${point.x},${point.y}`);
    }, '');
  };
  
  // Radar chart calculations
  const getRadarPoints = () => {
    const centerX = 100;
    const centerY = 100;
    const radius = 80;
    
    return data.map((value, index) => {
      const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2;
      const r = (value / maxValue) * radius;
      return {
        x: centerX + r * Math.cos(angle),
        y: centerY + r * Math.sin(angle)
      };
    });
  };
  
  // Create SVG path for radar chart
  const createRadarPath = () => {
    const points = getRadarPoints();
    return points.reduce((path, point, index) => {
      return path + (index === 0 ? `M${point.x},${point.y}` : ` L${point.x},${point.y}`);
    }, '') + ' Z';
  };
  
  // Create radar chart grid lines
  const createRadarGrid = () => {
    const levels = 5;
    const centerX = 100;
    const centerY = 100;
    const radius = 80;
    const lines = [];
    
    // Circular guides
    for (let i = 1; i <= levels; i++) {
      const r = (radius * i) / levels;
      lines.push(
        <circle
          key={`circle-${i}`}
          cx={centerX}
          cy={centerY}
          r={r}
          fill="none"
          stroke="#ddd"
          strokeWidth="0.5"
          opacity={0.5}
        />
      );
    }
    
    // Axis lines
    for (let i = 0; i < data.length; i++) {
      const angle = (Math.PI * 2 * i) / data.length - Math.PI / 2;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      lines.push(
        <line
          key={`axis-${i}`}
          x1={centerX}
          y1={centerY}
          x2={x}
          y2={y}
          stroke="#ddd"
          strokeWidth="0.5"
          opacity={0.5}
        />
      );
    }
    
    return lines;
  };
  
  // Polar chart calculations
  const getPolarSectors = () => {
    const centerX = 100;
    const centerY = 100;
    const radius = 80;
    const sectorAngle = (Math.PI * 2) / data.length;
    
    return data.map((value, index) => {
      const startAngle = (sectorAngle * index) - Math.PI / 2;
      const endAngle = startAngle + sectorAngle;
      const r = (value / maxValue) * radius;
      
      // Calculate SVG arc path
      const x1 = centerX + Math.cos(startAngle) * r;
      const y1 = centerY + Math.sin(startAngle) * r;
      const x2 = centerX + Math.cos(endAngle) * r;
      const y2 = centerY + Math.sin(endAngle) * r;
      
      // Arc flag is always 0 for less than 180 degrees
      const largeArcFlag = sectorAngle > Math.PI ? 1 : 0;
      
      return {
        path: `M${centerX},${centerY} L${x1},${y1} A${r},${r} 0 ${largeArcFlag} 1 ${x2},${y2} Z`,
        color: colors[index % colors.length],
        value
      };
    });
  };
  
  // Use IntersectionObserver to trigger animations when chart is in view
  useEffect(() => {
    if (!chartContainerRef.current) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );
    
    observer.observe(chartContainerRef.current);
    return () => observer.disconnect();
  }, []);
  
  return (
    <motion.div
      className="bg-white rounded-xl shadow-xl overflow-hidden"
      ref={chartContainerRef}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={containerVariants}
      {...props}
    >
      {/* Header */}
      <motion.div 
        className="p-6 border-b border-gray-100 flex justify-between items-center"
        variants={itemVariants}
      >
        <div>
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        
        {/* Chart type selector */}
        {interactive && (
          <div className="flex space-x-2">
            {['bar', 'line', 'radar', 'polar'].map(type => (
              <motion.button
                key={type}
                className={`px-3 py-1 text-sm rounded-full ${
                  currentChart === type 
                    ? 'bg-[#1ee8a1] text-black font-medium' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setCurrentChart(type)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </motion.button>
            ))}
          </div>
        )}
      </motion.div>
      
      {/* Charts */}
      <motion.div 
        className="p-6 flex flex-col items-center"
        variants={itemVariants}
      >
        <div className="w-full h-64 relative">
          <AnimatePresence mode="wait">
            {/* Bar Chart */}
            {currentChart === 'bar' && (
              <motion.div
                key="bar-chart"
                className="absolute top-0 left-0 w-full h-full flex items-end justify-around"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {data.map((value, index) => (
                  <div 
                    key={index} 
                    className="flex flex-col items-center group"
                    onMouseEnter={() => setIsHovered(index)}
                    onMouseLeave={() => setIsHovered(null)}
                  >
                    {/* Bar tooltip */}
                    <AnimatePresence>
                      {isHovered === index && (
                        <motion.div
                          className="mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded shadow-lg"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                        >
                          {value}
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    {/* Bar */}
                    <motion.div
                      className="w-12 rounded-t-md relative overflow-hidden"
                      style={{
                        backgroundColor: colors[index % colors.length],
                        maxWidth: "3rem"
                      }}
                      initial={{ height: 0 }}
                      animate={{ height: animated ? getBarHeight(value) : 0 }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 50, 
                        damping: 15,
                        delay: index * 0.1
                      }}
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                      }}
                    >
                      {/* Shiny effect on hover */}
                      <motion.div 
                        className="absolute inset-0 opacity-0 group-hover:opacity-100"
                        initial={{ left: "-100%", top: "-100%" }}
                        animate={{ left: "100%", top: "100%" }}
                        transition={{
                          repeat: Infinity,
                          repeatType: "loop",
                          duration: 1,
                          repeatDelay: 0.5
                        }}
                        style={{
                          width: "50%",
                          height: "200%",
                          background: "linear-gradient(225deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0) 100%)",
                          transform: "rotate(35deg)"
                        }}
                      />
                    </motion.div>
                    
                    {/* Label */}
                    <div className="mt-2 text-xs text-gray-600 font-medium w-full text-center truncate" style={{ maxWidth: "4rem" }}>
                      {labels[index]}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
            
            {/* Line Chart */}
            {currentChart === 'line' && (
              <motion.div
                key="line-chart"
                className="absolute top-0 left-0 w-full h-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Grid lines */}
                  <g stroke="#e5e7eb" strokeWidth="0.5">
                    {[0, 25, 50, 75, 100].map(y => (
                      <line key={`grid-${y}`} x1="0" y1={y} x2="100" y2={y} />
                    ))}
                  </g>
                  
                  {/* Line */}
                  <motion.path 
                    d={createLinePath()}
                    fill="none" 
                    stroke={colors[0]} 
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: animated ? 1 : 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                  
                  {/* Gradient area under line */}
                  <motion.path 
                    d={`${createLinePath()} L100,100 L0,100 Z`}
                    fill="url(#lineGradient)"
                    opacity="0.2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: animated ? 0.2 : 0 }}
                    transition={{ duration: 1, delay: 1 }}
                  />
                  
                  {/* Gradient definition */}
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor={colors[0]} stopOpacity="0.8"/>
                      <stop offset="100%" stopColor={colors[0]} stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  
                  {/* Data points */}
                  {linePoints.map((point, index) => (
                    <motion.g key={index}>
                      <motion.circle
                        cx={point.x}
                        cy={point.y}
                        r="2"
                        fill={colors[0]}
                        stroke="#fff"
                        strokeWidth="1"
                        initial={{ scale: 0 }}
                        animate={{ scale: animated ? 1 : 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        whileHover={{ scale: 2 }}
                      />
                      
                      {/* Vertical guide to x-axis */}
                      <motion.line
                        x1={point.x}
                        y1={point.y}
                        x2={point.x}
                        y2="100"
                        stroke={colors[0]}
                        strokeWidth="0.5"
                        strokeDasharray="2,2"
                        opacity="0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered === index ? 0.5 : 0 }}
                      />
                      
                      {/* X-axis label */}
                      <text 
                        x={point.x} 
                        y="110" 
                        fontSize="3" 
                        textAnchor="middle"
                        fill="#666"
                      >
                        {labels[index]}
                      </text>
                    </motion.g>
                  ))}
                </svg>
                
                {/* Tooltip overlay */}
                <div className="absolute inset-0">
                  {linePoints.map((point, index) => (
                    <div 
                      key={index}
                      className="absolute w-4 h-4 -translate-x-2 -translate-y-2 rounded-full cursor-pointer"
                      style={{ 
                        left: `${point.x}%`, 
                        top: `${point.y}%`
                      }}
                      onMouseEnter={() => setIsHovered(index)}
                      onMouseLeave={() => setIsHovered(null)}
                    >
                      {isHovered === index && (
                        <motion.div
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded shadow-lg whitespace-nowrap"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                        >
                          {labels[index]}: {data[index]}
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
            
            {/* Radar Chart */}
            {currentChart === 'radar' && (
              <motion.div
                key="radar-chart"
                className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <svg width="100%" height="100%" viewBox="0 0 200 200">
                  {/* Grid lines */}
                  <g>{createRadarGrid()}</g>
                  
                  {/* Shape */}
                  <motion.path
                    d={createRadarPath()}
                    fill={`${colors[0]}33`}
                    stroke={colors[0]}
                    strokeWidth="2"
                    strokeLinejoin="round"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: animated ? 1 : 0, scale: animated ? 1 : 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                  
                  {/* Data points */}
                  {getRadarPoints().map((point, index) => (
                    <motion.g key={index}>
                      <motion.circle
                        cx={point.x}
                        cy={point.y}
                        r="3"
                        fill={colors[index % colors.length]}
                        stroke="#fff"
                        strokeWidth="1"
                        initial={{ scale: 0 }}
                        animate={{ scale: animated ? 1 : 0 }}
                        transition={{ delay: 1 + index * 0.1 }}
                        whileHover={{ scale: 1.5 }}
                        onMouseEnter={() => setIsHovered(index)}
                        onMouseLeave={() => setIsHovered(null)}
                      />
                      
                      {/* Labels */}
                      <motion.g
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                      >
                        {(() => {
                          const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2;
                          const radius = 95;
                          const labelX = 100 + radius * Math.cos(angle);
                          const labelY = 100 + radius * Math.sin(angle);
                          const anchor = labelX > 100 ? "start" : labelX < 100 ? "end" : "middle";
                          const alignmentBaseline = labelY > 100 ? "hanging" : labelY < 100 ? "alphabetic" : "middle";
                          
                          return (
                            <text 
                              x={labelX} 
                              y={labelY} 
                              fontSize="6" 
                              textAnchor={anchor}
                              dominantBaseline={alignmentBaseline}
                              fill="#666"
                            >
                              {labels[index]}
                            </text>
                          );
                        })()}
                      </motion.g>
                      
                      {/* Tooltip */}
                      <foreignObject 
                        x={point.x - 40} 
                        y={point.y - 40} 
                        width="80" 
                        height="40"
                        style={{ overflow: 'visible' }}
                      >
                        <AnimatePresence>
                          {isHovered === index && (
                            <motion.div
                              className="absolute px-2 py-1 bg-gray-900 text-white text-xs rounded shadow-lg whitespace-nowrap"
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: -30 }}
                              exit={{ opacity: 0, y: -10 }}
                              style={{
                                left: '50%',
                                transform: 'translateX(-50%)'
                              }}
                            >
                              {labels[index]}: {data[index]}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </foreignObject>
                    </motion.g>
                  ))}
                </svg>
              </motion.div>
            )}
            
            {/* Polar Chart */}
            {currentChart === 'polar' && (
              <motion.div
                key="polar-chart"
                className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <svg width="100%" height="100%" viewBox="0 0 200 200">
                  {/* Background circles */}
                  {[0.2, 0.4, 0.6, 0.8, 1].map((level, i) => (
                    <motion.circle
                      key={i}
                      cx="100"
                      cy="100"
                      r={80 * level}
                      fill="none"
                      stroke="#ddd"
                      strokeWidth="0.5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: animated ? 0.5 : 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                    />
                  ))}
                  
                  {/* Sectors */}
                  {getPolarSectors().map((sector, index) => (
                    <motion.g key={index}>
                      <motion.path
                        d={sector.path}
                        fill={`${sector.color}99`}
                        stroke={sector.color}
                        strokeWidth="1"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: animated ? 1 : 0, opacity: animated ? 1 : 0 }}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        onMouseEnter={() => setIsHovered(index)}
                        onMouseLeave={() => setIsHovered(null)}
                      />
                      
                      {/* Labels */}
                      {(() => {
                        const angle = (Math.PI * 2 * index) / data.length + Math.PI / data.length - Math.PI / 2;
                        const radius = 95;
                        const labelX = 100 + radius * Math.cos(angle);
                        const labelY = 100 + radius * Math.sin(angle);
                        const anchor = labelX > 100 ? "start" : labelX < 100 ? "end" : "middle";
                        const alignmentBaseline = labelY > 100 ? "hanging" : labelY < 100 ? "alphabetic" : "middle";
                        
                        return (
                          <motion.text 
                            x={labelX} 
                            y={labelY} 
                            fontSize="6" 
                            textAnchor={anchor}
                            dominantBaseline={alignmentBaseline}
                            fill="#666"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: animated ? 1 : 0 }}
                            transition={{ delay: 1 + index * 0.1 }}
                          >
                            {labels[index]}
                          </motion.text>
                        );
                      })()}
                      
                      {/* Tooltip */}
                      {isHovered === index && (
                        <motion.g
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <rect 
                            x="70" 
                            y="95" 
                            width="60" 
                            height="20" 
                            rx="4"
                            fill="rgba(0,0,0,0.8)" 
                          />
                          <text 
                            x="100" 
                            y="105" 
                            fontSize="6" 
                            textAnchor="middle"
                            dominantBaseline="middle" 
                            fill="white"
                          >
                            {labels[index]}: {data[index]}
                          </text>
                        </motion.g>
                      )}
                    </motion.g>
                  ))}
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      
      {/* Stats */}
      <motion.div 
        className="p-6 pt-0 grid grid-cols-3 gap-4"
        variants={itemVariants}
      >
        {stats.map((stat, index) => (
          <motion.div 
            key={index} 
            className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg"
            variants={statVariants}
            custom={index}
            whileHover={{ 
              backgroundColor: colors[index % colors.length] + '20',
              scale: 1.02
            }}
            transition={{ duration: 0.2 }}
          >
            <motion.div 
              className="text-2xl font-bold" 
              style={{ color: colors[index % colors.length] }}
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              transition={{ 
                delay: 0.5 + index * 0.2,
                type: "spring",
                stiffness: 100,
                damping: 10 
              }}
            >
              {stat.value}
            </motion.div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default AnimatedDataViz;