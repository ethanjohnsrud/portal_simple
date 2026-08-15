import React from 'react';
import { 
    FiAlertTriangle as WarningIcon,
    FiInfo as InfoIcon,
    FiCheckCircle as SuccessIcon,
    FiX as CloseIcon
} from 'react-icons/fi';
import { BiErrorAlt as ErrorIcon } from 'react-icons/bi';
import './alert.scss';

export type AlertVariant = 'warning' | 'info' | 'success' | 'error';

export interface AlertAction {
    label:string;
    onClick:() => void;
    variant?:'primary' | 'secondary' | 'danger';
}

export interface AlertProps {
    variant:AlertVariant;
    message:string;
    actions?:AlertAction[];
    dismissible?:boolean;
    onDismiss?:() => void;
    className?:string;
}

const getVariantIcon = (variant:AlertVariant) => {
    switch (variant) {
        case 'warning':
            return <WarningIcon className='alert-icon' />;
        case 'info':
            return <InfoIcon className='alert-icon' />;
        case 'success':
            return <SuccessIcon className='alert-icon' />;
        case 'error':
            return <ErrorIcon className='alert-icon' />;
        default:
            return <InfoIcon className='alert-icon' />;
    }
};

const Alert = ({ 
    variant, 
    message, 
    actions, 
    dismissible = false, 
    onDismiss, 
    className = '' 
}:AlertProps) => {
    const handleDismiss = () => {
        if (onDismiss) {
            onDismiss();
        }
    };

    return (
        <div className={`alert alert-${variant} ${className}`}>
            {getVariantIcon(variant)}
            <span className='text alert-text'>{message}</span>
            {actions && actions.length > 0 && (
                <div className='alert-actions'>
                    {actions.map((action, index) => (
                        <button
                            key={index}
                            className={`alert-btn alert-btn-${action.variant || 'primary'}`}
                            onClick={action.onClick}
                        >
                            {action.label}
                        </button>
                    ))}
                </div>
            )}
            {dismissible && (
                <button className='alert-close' onClick={handleDismiss} aria-label='Dismiss alert'>
                    <CloseIcon />
                </button>
            )}
        </div>
    );
};

export default Alert;