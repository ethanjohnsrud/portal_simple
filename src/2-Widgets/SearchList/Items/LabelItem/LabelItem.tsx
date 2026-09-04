import type { LabelItemProps } from '../../SearchListItemCards-types';
import { SearchItemCard } from '../../SearchItemCard/SearchItemCard';
import './labelItem.scss';

export const LabelItem = (props:LabelItemProps) => (
    <SearchItemCard
        variant={props.variant || 'list'}
        className={`search-label-item ${props.className || ''}`.trim()}
        onClick={() => props.onClick && props.onClick(0, props.label)}
    >
        <label className='search-item-label'>{props.label}</label>
    </SearchItemCard>
);

export default LabelItem;
