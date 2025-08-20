import React, { useEffect, useRef } from 'react';

interface ColorDistributionChartProps {
  colors: string[];
  distribution: number[];
}

const ColorDistributionChart: React.FC<ColorDistributionChartProps> = ({ colors, distribution }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas size
    canvas.width = 200;
    canvas.height = 200;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw pie chart
    const total = distribution.reduce((sum, value) => sum + value, 0);
    let startAngle = 0;
    
    // Add shadow for depth
    ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    
    distribution.forEach((value, index) => {
      const sliceAngle = (2 * Math.PI * value) / total;
      
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, canvas.height / 2);
      ctx.arc(
        canvas.width / 2,
        canvas.height / 2,
        canvas.height / 2 - 20,
        startAngle,
        startAngle + sliceAngle
      );
      ctx.closePath();
      
      ctx.fillStyle = colors[index];
      ctx.fill();
      
      // Add percentage label
      const labelAngle = startAngle + sliceAngle / 2;
      const labelRadius = canvas.height / 2 - 35;
      const labelX = canvas.width / 2 + labelRadius * Math.cos(labelAngle);
      const labelY = canvas.height / 2 + labelRadius * Math.sin(labelAngle);
      
      // Only show percentage if slice is big enough
      if (value / total > 0.1) {
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 14px Poppins, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${Math.round(value)}%`, labelX, labelY);
      }
      
      startAngle += sliceAngle;
    });
    
  }, [colors, distribution]);
  
  return (
    <div className="flex flex-col items-center">
      <canvas 
        ref={canvasRef}
        className="mb-4 max-w-full"
        style={{ width: '200px', height: '200px' }}
      />
      <div className="flex flex-wrap justify-center gap-3">
        {colors.map((color, index) => (
          <div key={index} className="flex items-center bg-white/10 rounded-full px-3 py-1">
            <div 
              className="w-4 h-4 rounded-full mr-2 ring-1 ring-white/20"
              style={{ backgroundColor: color }}
            />
            <span className="text-sm text-white">{distribution[index]}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ColorDistributionChart;