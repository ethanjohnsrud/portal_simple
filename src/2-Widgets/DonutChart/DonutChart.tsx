import React from 'react';
import './donutChart.scss';

export interface DonutSegment {
    label:string;
    percentage:number;
    color:string;
}

export interface DonutChartProps {
    segments:DonutSegment[];
    size?:number;
    thickness?:number;
    showRing?:boolean;
    className?:string;
}

const DonutChart = ({
    segments,
    size = 60,
    thickness = 4,
    showRing = true,
    className = ''
}:DonutChartProps) => {
    let offset = 0;

    return (
        <div className={`donut-chart ${className}`}>
            <div className='donut-svg' style={{ width: size, height: size }}>
                <svg viewBox='0 0 36 36'>
                    {showRing && (
                        <circle
                            className='donut-ring'
                            cx='18'
                            cy='18'
                            r='15.9'
                            fill='transparent'
                            stroke='#E5E7EB'
                            strokeWidth={thickness}
                        />
                    )}
                    {segments.map((segment, index) => {
                        const currentOffset = offset;
                        offset += segment.percentage;
                        return (
                            <circle
                                key={index}
                                className='donut-segment'
                                cx='18'
                                cy='18'
                                r='15.9'
                                fill='transparent'
                                stroke={segment.color}
                                strokeWidth={thickness}
                                strokeDasharray={`${segment.percentage} ${100 - segment.percentage}`}
                                strokeDashoffset={-currentOffset}
                            />
                        );
                    })}
                </svg>
            </div>
        </div>
    );
};

export default DonutChart;