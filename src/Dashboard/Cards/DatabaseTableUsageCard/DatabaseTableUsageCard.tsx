import React, { useState, useMemo, useEffect } from 'react';
import DonutChart from '../../../2-Widgets/DonutChart/DonutChart';
import type { DatabaseTableUsage } from '../../../0-Assets/field-sync/api-type-sync/utility-types';
import './databaseTableUsageCard.scss';

export interface DatabaseTableUsageCardProps {
    tables:Map<string, DatabaseTableUsage>;
    title?:string;
    className?:string;
}

type BarConfig = {
    label:string;
    color:string;
    field:keyof Pick<DatabaseTableUsage, 'created24Hours' | 'created7Days' | 'created30Days'>;
};

type DonutConfig = {
    label:string;
    color:string;
    field:keyof Pick<DatabaseTableUsage, 'modified24Hours' | 'modified7Days' | 'modified30Days'> | 'gt30d';
};

const BAR_CONFIG:BarConfig[] = [
    { label: '24Hr', color: '#93C5FD', field: 'created24Hours' },
    { label: '7D', color: '#3B82F6', field: 'created7Days' },
    { label: '30D', color: '#F97316', field: 'created30Days' },
];

const DONUT_CONFIG:DonutConfig[] = [
    { label: '24Hr', color: '#3B82F6', field: 'modified24Hours' },
    { label: '7D', color: '#F97316', field: 'modified7Days' },
    { label: '30D', color: '#FBBF24', field: 'modified30Days' },
    { label: '>30d+', color: '#1E40AF', field: 'gt30d' },
];

const EMPTY_USAGE:DatabaseTableUsage = {
    totalRows: 0,
    created24Hours: 0,
    created7Days: 0,
    created30Days: 0,
    modified24Hours: 0,
    modified7Days: 0,
    modified30Days: 0,
};

const DatabaseTableUsageCard = ({
    tables,
    className = ''
}:DatabaseTableUsageCardProps) => {
    const allLabels = useMemo(() => Array.from(tables.keys()), [tables]);
    const [selectedLabel, setSelectedLabel] = useState<string>(() => allLabels[0] ?? '');

    useEffect(() => {
        if (allLabels.length === 0) {
            setSelectedLabel('');
            return;
        }
        if (!tables.has(selectedLabel)) {
            setSelectedLabel(allLabels[0]);
        }
    }, [allLabels, tables, selectedLabel]);

    const usage:DatabaseTableUsage = useMemo(() => {
        if (selectedLabel && tables.has(selectedLabel)) {
            return tables.get(selectedLabel) as DatabaseTableUsage;
        }
        if (allLabels.length > 0 && tables.has(allLabels[0])) {
            return tables.get(allLabels[0]) as DatabaseTableUsage;
        }
        return EMPTY_USAGE;
    }, [tables, selectedLabel, allLabels]);

    const totalValue = usage.totalRows;

    const bars = useMemo(() => BAR_CONFIG.map(cfg => ({
        label: cfg.label,
        value: usage[cfg.field],
        color: cfg.color,
    })), [usage]);

    const maxBarValue = useMemo(() => Math.max(...bars.map(b => b.value), 1), [bars]);

    const donutSegments = useMemo(() => {
        if (totalValue === 0) {
            return DONUT_CONFIG.map(cfg => ({ label: cfg.label, percentage: 0, color: cfg.color }));
        }
        const rawValues = DONUT_CONFIG.map(cfg => {
            if (cfg.field === 'gt30d') {
                const gt30 = Math.max(usage.totalRows - usage.modified30Days, 0);
                return gt30;
            }
            return usage[cfg.field as keyof DatabaseTableUsage] as number;
        });
        const percentages = rawValues.map(v => (v / totalValue) * 100);
        const sumOthers = percentages.slice(0, -1).reduce((a, b) => a + b, 0);
        const lastPct = Math.max(100 - sumOthers, 0);
        return DONUT_CONFIG.map((cfg, i) => ({
            label: cfg.label,
            percentage: i === DONUT_CONFIG.length - 1 ? Math.round(lastPct * 10) / 10 : Math.round(percentages[i] * 10) / 10,
            color: cfg.color,
        }));
    }, [usage, totalValue]);

    const handleSelectChange = (e:React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedLabel(e.target.value);
    };

    return (
        <div className={`database-table-usage-card ${className}`}>
            <div className='usage-card-header'>
                <select
                    className='stat-filter'
                    value={selectedLabel}
                    onChange={handleSelectChange}
                    aria-label='Table selection'
                >
                    {allLabels.map(label => (
                        <option key={label} value={label}>{label}</option>
                    ))}
                </select>
                <span className='usage-total'>{totalValue}</span>
            </div>
            <div className='usage-card-body'>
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

export default DatabaseTableUsageCard;
