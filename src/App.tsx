import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';

// Auth & Landing Components
import { LandingPage } from './components/LandingPage';
import { RoleSelectionScreen } from './components/auth/RoleSelectionScreen';
import { PhotographerLogin } from './components/auth/PhotographerLogin';
import { ClientLogin } from './components/auth/ClientLogin';
import { VerifyEmailScreen } from './components/auth/VerifyEmailScreen';
import { VerifyTwoFactorScreen } from './components/auth/VerifyTwoFactorScreen';
import { auth } from './firebase';
import { signOut } from 'firebase/auth';

// Layout & Common
import { PhotographerNav } from './components/PhotographerNav';
import { ClientNav } from './components/ClientNav';
import { Footer } from './components/Footer';

// Photographer Views
import { PhotographerDashboard } from './components/photographer/PhotographerDashboard';
import { BookingRequestsPage } from './components/photographer/BookingRequestsPage';
import { PhotographerCalendar } from './components/photographer/PhotographerCalendar';
import { DeliveryPipeline } from './components/photographer/DeliveryPipeline';
import { DeliverablesPage } from './components/photographer/DeliverablesPage';
import { ClientSignOffPage } from './components/photographer/ClientSignOffPage';
import { ClientsPage } from './components/photographer/ClientsPage';
import { SettingsPage } from './components/photographer/SettingsPage';
import { ContactPage } from './components/ContactPage';

// Client Views
import { ClientDashboard } from './components/client/ClientDashboard';
import { BookShootPage } from './components/client/BookShootPage';
import { ClientBookingsPage } from './components/client/ClientBookingsPage';
import { ClientDeliverablesPage } from './components/client/ClientDeliverablesPage';
import { ClientProfilePage } from './components/client/ClientProfilePage';

type AuthStep = 'LANDING' | 'SELECTION' | 'PHOTOGRAPHER_LOGIN' | 'CLIENT_LOGIN' | 'ACTIVE_APP';

const MainAppContent: React.FC = () => {
  const { 
    role, 
    photographerTab, 
    clientTab, 
    pendingVerificationEmail, 
    setPendingVerificationEmail,
    pendingTwoFactorEmail,
    setPendingTwoFactorEmail
  } = useApp();
  const [authStep, setAuthStep] = useState<AuthStep>('LANDING');

  // If user is undergoing email verification right after registration
  if (pendingVerificationEmail) {
    return (
      <VerifyEmailScreen
        email={pendingVerificationEmail}
        onConfirmVerification={() => {
          setPendingVerificationEmail(null);
        }}
        onBackToLogin={async () => {
          setPendingVerificationEmail(null);
          await signOut(auth);
          setAuthStep('SELECTION');
        }}
      />
    );
  }

  // If user is undergoing 2FA verification right after login
  if (pendingTwoFactorEmail) {
    return (
      <VerifyTwoFactorScreen
        email={pendingTwoFactorEmail}
        onConfirmVerification={() => {
          setPendingTwoFactorEmail(null);
        }}
        onBackToLogin={async () => {
          setPendingTwoFactorEmail(null);
          await signOut(auth);
          setAuthStep('SELECTION');
        }}
      />
    );
  }

  // If role is set in AppContext (via loginAs or onAuthStateChanged), show active app layout!
  if (role === 'PHOTOGRAPHER') {
    return (
      <div className="min-h-screen bg-[#f4f8f7] flex flex-col justify-between selection:bg-[#16B296] selection:text-white">
        <PhotographerNav />
        <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 flex-1">
          {photographerTab === 'dashboard' && <PhotographerDashboard />}
          {photographerTab === 'bookings' && <BookingRequestsPage />}
          {photographerTab === 'calendar' && <PhotographerCalendar />}
          {photographerTab === 'pipeline' && <DeliveryPipeline />}
          {photographerTab === 'deliverables' && <DeliverablesPage />}
          {photographerTab === 'client-signoff' && <ClientSignOffPage />}
          {photographerTab === 'clients' && <ClientsPage />}
          {photographerTab === 'settings' && <SettingsPage />}
          {photographerTab === 'contact' && <ContactPage />}
        </main>
        <Footer />
      </div>
    );
  }

  if (role === 'CLIENT') {
    return (
      <div className="min-h-screen bg-[#f4f8f7] flex flex-col justify-between selection:bg-[#16B296] selection:text-white">
        <ClientNav />
        <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 flex-1">
          {clientTab === 'dashboard' && <ClientDashboard />}
          {clientTab === 'book-shoot' && <BookShootPage />}
          {clientTab === 'my-bookings' && <ClientBookingsPage />}
          {clientTab === 'my-deliverables' && <ClientDeliverablesPage />}
          {clientTab === 'profile' && <ClientProfilePage />}
          {clientTab === 'contact' && <ContactPage />}
        </main>
        <Footer />
      </div>
    );
  }

  // Pre-login flow
  if (authStep === 'PHOTOGRAPHER_LOGIN') {
    return (
      <PhotographerLogin
        onBackToRoleSelect={() => setAuthStep('SELECTION')}
        onSwitchToClientLogin={() => setAuthStep('CLIENT_LOGIN')}
      />
    );
  }

  if (authStep === 'CLIENT_LOGIN') {
    return (
      <ClientLogin
        onBackToRoleSelect={() => setAuthStep('SELECTION')}
        onSwitchToPhotographerLogin={() => setAuthStep('PHOTOGRAPHER_LOGIN')}
      />
    );
  }

  if (authStep === 'SELECTION') {
    return (
      <RoleSelectionScreen
        onSelectPhotographer={() => setAuthStep('PHOTOGRAPHER_LOGIN')}
        onSelectClient={() => setAuthStep('CLIENT_LOGIN')}
        onBackToHome={() => setAuthStep('LANDING')}
      />
    );
  }

  return (
    <LandingPage
      onGetStarted={() => setAuthStep('SELECTION')}
    />
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <MainAppContent />
      </AppProvider>
    </ThemeProvider>
  );
}
