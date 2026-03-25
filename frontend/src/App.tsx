import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import { MobileContainer } from './components/MobileContainer';
import { BottomNav } from './components/BottomNav';

import { OnboardingScreen } from './screens/OnboardingScreen';
import { AuthScreen } from './screens/AuthScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LogActivityScreen } from './screens/LogActivityScreen';
import { ClusterExplorerScreen } from './screens/ClusterExplorerScreen';
import { ClusterDetailScreen } from './screens/ClusterDetailScreen';
import { InsightsScreen } from './screens/InsightsScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { ProfileScreen } from './screens/ProfileScreen';

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <BottomNav />
    </>
  );
}

function App() {
  const { hasCompletedOnboarding, token } = useStore();
  const isAuthenticated = !!token;

  return (
    <BrowserRouter>
      <MobileContainer>
        <Routes>
          {!hasCompletedOnboarding ? (
            <Route path="*" element={<OnboardingScreen />} />
          ) : !isAuthenticated ? (
            <Route path="*" element={<AuthScreen />} />
          ) : (
            <>
              <Route path="/" element={<MainLayout><HomeScreen /></MainLayout>} />
              <Route path="/log" element={<MainLayout><LogActivityScreen /></MainLayout>} />
              <Route path="/history" element={<MainLayout><HistoryScreen /></MainLayout>} />
              <Route path="/explore" element={<MainLayout><ClusterExplorerScreen /></MainLayout>} />
              <Route path="/clusters/:id" element={<MainLayout><ClusterDetailScreen /></MainLayout>} />
              <Route path="/insights" element={<MainLayout><InsightsScreen /></MainLayout>} />
              <Route path="/profile" element={<MainLayout><ProfileScreen /></MainLayout>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </>
          )}
        </Routes>
      </MobileContainer>
    </BrowserRouter>
  );
}

export default App;
