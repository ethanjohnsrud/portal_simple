import React, { ReactNode } from 'react';
import { SCROLL_DIRECTION } from '../../1-Utilities/utilities';
import './dashboardList.scss';

export interface DashboardListProps<T> {
    title?:string;
    scrollDirection?:SCROLL_DIRECTION;
    // framed=false renders no section container of its own (for sections
    // like Events that originally had neither surface nor header).
    framed?:boolean;
    action?:ReactNode;
    items:T[];
    renderItem:(item:T, index:number) => ReactNode;
    className?:string;
}

const DashboardList = <T,>({
    title,
    scrollDirection = SCROLL_DIRECTION.HORIZONTAL,
    framed = true,
    action,
    items,
    renderItem,
    className = ''
}:DashboardListProps<T>) => {
    const direction = scrollDirection === SCROLL_DIRECTION.VERTICAL
        ? 'vertical'
        : scrollDirection === SCROLL_DIRECTION.GRID
            ? 'grid'
            : 'horizontal';

    return (
        <div className={`dashboard-list${framed ? '' : ' dashboard-list--bare'}${className ? ` ${className}` : ''}`}>
            {(title || action) && (
                <div className='dashboard-list-header'>
                    {title && <h2 className='dashboard-list-title'>{title}</h2>}
                    {action && <div className='dashboard-list-action'>{action}</div>}
                </div>
            )}
            <div className={`dashboard-list-scroll dashboard-list-scroll--${direction}`}>
                {items.map((item, index) => (
                    <React.Fragment key={index}>
                        {renderItem(item, index)}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default DashboardList;
export { SCROLL_DIRECTION };
