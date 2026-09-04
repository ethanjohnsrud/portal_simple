import React from 'react';
import './walkLevelCard.scss';

interface WalkLevelCardProps {
    walkLevelMap:Record<number, number>;
}

const getScaleTicks = (maxValue:number):number[] => {
    const safeMax = Math.max(maxValue, 1);
    const rawStep = safeMax / 3;
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const niceStep = Math.ceil(rawStep / magnitude) * magnitude;
    const niceMax = niceStep * 3;
    return [niceMax, niceStep * 2, niceStep, 0];
};

const formatTick = (value:number):string =>
    Number.isInteger(value) ? `${value}` : `${value.toFixed(1)}`.replace(/\.0$/, '');

const WalkLevelCard = ({ walkLevelMap }:WalkLevelCardProps) => {
    const values = Object.values(walkLevelMap);
    const maxValue = values.length ? Math.max(...values) : 0;
    const ticks = getScaleTicks(maxValue);
    const scaleMax = ticks[0];

    return (
        <div className='walk-level-card'>
            <h2 className='walk-level-title'>Walk Level</h2>
            <div className='walk-level-chart'>
                <div className='chart-y-axis'>
                    {ticks.map((tick) => (
                        <span key={tick}>{formatTick(tick)}</span>
                    ))}
                </div>
                <div className='chart-bars'>
                    {Object.entries(walkLevelMap).map(([level, count]) => (
                        <div key={level} className='chart-bar-group'>
                            <div
                                className={`chart-bar${count === maxValue ? ' highlight' : ''}`}
                                style={{ height: `${(count / scaleMax) * 100}%` }}
                            />
                            <span className='bar-label'>{String(level).padStart(2, '0')}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WalkLevelCard;
