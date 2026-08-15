import React from 'react';
import DonutChart, { DonutSegment } from '../DonutChart/DonutChart';
import './statCard.scss';

export interface StatBarData {
    label:string;
    value:number;
    color:string;
}

export type StatDonutSegment = DonutSegment;

export interface StatCardProps {
    title:string;
    filterOptions:string[];
    selectedFilter?:string;
    onFilterChange?:(filter:string) => void;
    totalValue:number;
    bars:StatBarData[];
    donutSegments:StatDonutSegment[];
    maxBarValue:number;
    className?:string;
}

const StatCard = ({
    title,
    filterOptions,
    selectedFilter,
    onFilterChange,
    totalValue,
    bars,
    donutSegments,
    maxBarValue,
    className = ''
}:StatCardProps) => {
    const handleFilterChange = (e:React.ChangeEvent<HTMLSelectElement>) => {
        if (onFilterChange) {
            onFilterChange(e.target.value);
        }
    };

    return (
        <div className={`stat-card ${className}`}>
            <div className='stat-header'>
                <h3 className='stat-title'>{title}</h3>
                <select
                    className='stat-filter'
                    value={selectedFilter || filterOptions[0]}
                    onChange={handleFilterChange}
                >
                    {filterOptions.map((option, index) => (
                        <option key={index} value={option}>{option}</option>
                    ))}
                </select>
            </div>
            <div className='stat-body'>
                <div className='stat-number-section'>
                    <span className='stat-number'>{totalValue}</span>
                </div>
                <div className='stat-bars-section'>
                    <span className='bars-label'>New</span>
                    <div className='stat-bars'>
                        {bars.map((bar, index) => {
                            const barHeight = Math.max((bar.value / maxBarValue) * 100, 8);
                            return (
                                <div key={index} className='bar-group'>
                                    <div
                                        className='bar'
                                        style={{ height: `${barHeight}%`, backgroundColor: bar.color }}
                                    />
                                    <span className='bar-label'>{bar.label}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className='stat-donut-section'>
                    <span className='donut-label'>Modified</span>
                    <div className='donut'>
                        <DonutChart segments={donutSegments} size={70} />
                        <div className='donut-legend'>
                            {donutSegments.map((segment, index) => (
                                <div key={index} className='legend-item'>
                                    <span
                                        className='legend-label'
                                        style={{ color: segment.color }}
                                    >{segment.label}({segment.percentage}%)</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatCard;