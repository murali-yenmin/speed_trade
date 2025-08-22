import React from 'react';
import AppRoutes from './router';
import { useTranslation } from 'react-i18next';

function App() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="App"> 
      <AppRoutes />
    </div>
  );
}

export default App;