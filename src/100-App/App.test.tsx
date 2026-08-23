import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('opens a profile detail popup from a profile list item', async() => {
    window.history.pushState({}, '', '/portal/edit/profile/1');
    render(<App />);

    const profileItems = await screen.findAllByText('Sophia Bennett');
    fireEvent.click(profileItems[0]);

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(window.location.search).toBe('?display=profile%3A2');
    expect(screen.getByText('User Id')).toBeInTheDocument();
    expect(screen.queryByText(/demo-user-female-4\.jpg/)).not.toBeInTheDocument();
});

test('navigates from the popup edit action to the selected profile route', async() => {
    window.history.pushState({}, '', '/portal/edit/profile/1?display=profile:2');
    render(<App />);

    fireEvent.click(await screen.findByRole('button', { name:'Edit' }));

    expect(window.location.pathname).toBe('/portal/edit/profile/2');
    expect(window.location.search).toBe('');
});
