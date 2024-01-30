import React from 'react';
import MainPage from './components/MainPage';
import { SelectedItemProvider } from './SelectedItemContext';

const App = () => {
    return (
        <SelectedItemProvider>
            <MainPage />
        </SelectedItemProvider>
    );
};

export default App;
