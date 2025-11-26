
import { SplashScreen, Stack, useRouter } from "expo-router";
import { FavoritesProvider } from '../constants/FavoritesContext';
import { ProfilePicProvider } from '../constants/ProfilePicContext';

import { useEffect, useState } from 'react';
import CustomSplash from './CustomSplash';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);
  const router = useRouter();

  useEffect(() => {
    SplashScreen.hideAsync();
    const timer = setTimeout(() => {
      setIsReady(true);
      // Navigate to login after splash
      setTimeout(() => {
        router.replace('/login');
      }, 100);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return <CustomSplash />;
  }
  return (
    <ProfilePicProvider>
      <FavoritesProvider>
  {/* Enable a subtle fade animation for screen transitions to reduce jank */}
  <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
      </FavoritesProvider>
    </ProfilePicProvider>
  );
}
