import React, { ReactElement, useEffect, useRef, useState } from 'react';
import { makeDisplayText } from '../../0-Assets/field-sync/input-config-sync/inputField';
import type { ProfileListItem } from '../../0-Assets/field-sync/api-type-sync/profile-types';
import { ProfileImage } from '../ImageWidgets';

import './modelDetailOverlay.scss';

const makeFieldLabel = (field:string):string => makeDisplayText(
    field
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2'),
);

const formatDisplayValue = (value:unknown):string => {
    if (value === undefined || value === null || value === '') {
        return '-';
    }

    if (typeof value === 'boolean') {
        return value ? 'Yes' : 'No';
    }

    if (value instanceof Date) {
        return value.toLocaleDateString();
    }

    if (Array.isArray(value)) {
        return value.map(formatDisplayValue).join(', ');
    }

    if (typeof value === 'object') {
        return JSON.stringify(value);
    }

    return String(value);
};

const ModelDetailOverlay = ({
    item,
    onClose,
    onEdit,
}: {
    item:ProfileListItem,
    onClose:() => void,
    onEdit:() => void,
}):ReactElement => {
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const [isCopied, setIsCopied] = useState<boolean>(false);

    useEffect(() => {
        const previouslyFocusedElement = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        const closeOnEscape = (event:KeyboardEvent):void => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', closeOnEscape);

        return ():void => {
            document.removeEventListener('keydown', closeOnEscape);
            document.body.style.overflow = previousOverflow;

            if (previouslyFocusedElement instanceof HTMLElement) {
                previouslyFocusedElement.focus();
            }
        };
    }, [onClose]);

    const keepFocusInDialog = (event:React.KeyboardEvent<HTMLDivElement>):void => {
        if (event.key !== 'Tab') {
            return;
        }

        const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );

        if (!focusableElements || focusableElements.length === 0) {
            event.preventDefault();
            return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    };

    const copyCurrentLink = async():Promise<void> => {
        await navigator.clipboard.writeText(window.location.href);
        setIsCopied(true);
    };

    return (
        <div
            className='center-absolute-wrapper model-detail-overlay-wrapper'
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                ref={dialogRef}
                className='center-absolute-inside model-detail-overlay'
                role='dialog'
                aria-modal='true'
                aria-labelledby='model-detail-title'
                onKeyDown={keepFocusInDialog}
            >
                <header className='model-detail-header'>
                    <h1 id='model-detail-title'>{item.displayName}</h1>
                    <button
                        ref={closeButtonRef}
                        className='model-detail-close-button'
                        type='button'
                        aria-label='Close profile details'
                        onClick={onClose}
                    >
                        X
                    </button>
                </header>

                <ProfileImage className='model-detail-image' src={item.image} />

                <dl className='model-detail-fields'>
                    {Object.entries(item)
                        .filter(([field]) => field !== 'image')
                        .map(([field, value]) => (
                            <div className='model-detail-field' key={field}>
                                <dt>{makeFieldLabel(field)}</dt>
                                <dd>{formatDisplayValue(value)}</dd>
                            </div>
                        ))}
                </dl>

                <footer className='model-detail-actions'>
                    <button className='alternative-button' type='button' onClick={copyCurrentLink}>
                        {isCopied ? 'Link Copied' : 'Copy Link'}
                    </button>
                    <button type='button' onClick={onEdit}>Edit</button>
                    <button className='alternative-button' type='button' onClick={onClose}>Close</button>
                </footer>
            </div>
        </div>
    );
};

export default ModelDetailOverlay;
