import { useState } from 'react';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import HomePage from '@/pages/HomePage';
import SeguimientoIndividualPage from '@/pages/SeguimientoIndividualPage'; 
import SeguimientoGrupalPage from '@/pages/SeguimientoGrupalPage';
import MinisterioDetailPage from '@/pages/MinisterioDetailPage';
import RefanesListPage from '@/pages/RefanesListPage';
import ReportsPage from '@/pages/ReportsPage';
import ConfigurationPage from '@/pages/ConfigurationPage';
import MainLayout from '@/components/layout/MainLayout';
import './App.css'; 

function App() {
  // Convertimos el estado en un objeto para más flexibilidad
  const [navigation, setNavigation] = useState({ page: 'login', params: {} });
  const [authenticatedUser, setAuthenticatedUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setAuthenticatedUser(userData);
    setNavigation({ page: 'home', params: {} }); // Al loguearse, vamos al home
  };

  const renderContent = () => {
    if (authenticatedUser) {
      switch (navigation.page) {
        case 'home':
          return <HomePage user={authenticatedUser} onNavigate={setNavigation} />;
        case 'seguimientoIndividual':
          return <SeguimientoIndividualPage user={authenticatedUser} onNavigate={setNavigation} />;
        case 'seguimientoGrupal':
          return <SeguimientoGrupalPage user={authenticatedUser} onNavigate={setNavigation} />;
        case 'refanesList':
          return <RefanesListPage onNavigate={setNavigation} />;
        case 'ministerioDetail':
          return <MinisterioDetailPage user={authenticatedUser} onNavigate={setNavigation} entity={navigation.params.entity} />;
        case 'reports':
          return <ReportsPage user={authenticatedUser} onNavigate={setNavigation} />;
        case 'configuration':
          return <ConfigurationPage user={authenticatedUser} onNavigate={setNavigation} />;
        default:
          return <HomePage user={authenticatedUser} onNavigate={setNavigation} />;
      }
    }

    return navigation.page === 'login' ? (
      <Login onNavigate={(page) => setNavigation({ page, params: {} })} onLoginSuccess={handleLoginSuccess} />
    ) : (
      <Register onNavigate={(page) => setNavigation({ page, params: {} })} />
    );
  };

  return (
    <MainLayout>
      {renderContent()}
    </MainLayout>
  );
}

export default App;