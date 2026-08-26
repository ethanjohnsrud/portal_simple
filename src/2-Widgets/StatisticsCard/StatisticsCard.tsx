import React from 'react';
import { AdminStatsResponse } from '../../0-Assets/field-sync/api-type-sync/utility-types.mjs';
import { formatDuration, formatShortDateTime } from '../../1-Utilities/dateFormat';
import './statisticsCard.scss';

interface StatisticsCardProps {
    stats:AdminStatsResponse;
}

const StatisticsCard = ({ stats }:StatisticsCardProps) => {
    const rows:{
        label:string,
        value:string,
    }[] = [
        { label: 'Generated', value: formatShortDateTime(stats.generatedDT) },
        { label: 'Environment', value: String(stats.environment ?? '') },
        { label: 'Model Source', value: String(stats.modelSourceEnvironment ?? '') },
        { label: 'Runtime', value: formatDuration(stats.runtimeDurationMS) },
    ];

    return (
        <div className='statistics-card'>
            <h2 className='section-title'>Statistics</h2>
            <div className='statistics-list'>
                {rows.map((row) => (
                    <div key={row.label} className='statistic-item'>
                        <span className='statistic-label'>{row.label}</span>
                        <span className='statistic-value'>{row.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StatisticsCard;
