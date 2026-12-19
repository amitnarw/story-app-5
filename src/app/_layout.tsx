import '../global.css';

import { useFonts } from 'expo-font';
import { usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as TrackingTransparency from 'expo-tracking-transparency';
import { setAdvertiserTrackingEnabled } from '@react-native-google-mobile-ads/facebook';
import { useCallback, useEffect, useState } from 'react';
import { BackHandler, Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';

import { initAds } from '@/ads/adManager';
import { InterstitialHost } from '@/components/ads/InterstitialHost';
import { RewardedHost } from '@/components/ads/RewardedHost';
import { ExpandingStoryOverlay } from '@/components/stories/ExpandingStoryOverlay';
import { BrandSplash } from '@/components/ui/brand-splash';
import { RootBlurProvider } from '@/components/ui/blur-target-context';
import { ConfirmSheet } from '@/components/ui/confirm-sheet';
import { NoInternetScreen } from '@/components/ui/no-internet-screen';
import { APP_NAME } from '@/config/branding';
import { useI18n } from '@/i18n';
import { useIsOnline } from '@/lib/use-online';
import { useLibrary } from '@/store/library';
import { useSettings } from '@/store/settings';
import { useUIStore } from '@/store/ui';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { fontAssets } from '@/theme/fonts';

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ duration: 220, fade: true });

function RootNavigator() {
  useEffect(() => {
    void initAds();
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <InterstitialHost>
        <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="get-in" />
          <Stack.Screen name="(tabs)/home" />
          <Stack.Screen name="story/[slug]" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="reader/[slug]" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="privacy" options={{ animation: 'slide_from_right' }} />
        </Stack>
      </InterstitialHost>
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const settingsHydrated = useSettings((state) => state.hydrated);
  const libraryHydrated = useLibrary((state) => state.hydrated);
  const { t } = useI18n();
  const isOnline = useIsOnline();
  const [forceReady, setForceReady] = useState(false);
  const [trackingRequested, setTrackingRequested] = useState(false);
  const [exitConfirm, setExitConfirm] = useState(false);
  const [brandSplashDone, setBrandSplashDone] = useState(false);
  const pathname = usePathname();

  const ready = (fontsLoaded || Boolean(fontError)) && settingsHydrated && libraryHydrated;

  useEffect(() => {
    const timer = setTimeout(() => setForceReady(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const show = ready || forceReady;

  useEffect(() => {
    if (!show) return;
    SplashScreen.hide();
  }, [show]);

  const finishBrandSplash = useCallback(() => setBrandSplashDone(true), []);

  const activeTab = useUIStore((state) => state.activeTab);
  const requestHome = useUIStore((state) => state.requestHome);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (pathname !== '/(tabs)/home' && pathname !== '/home') {
        return false;
      }
      if (!brandSplashDone) return true;
      if (exitConfirm) {
        setExitConfirm(false);
        return true;
      }
      if (activeTab !== 0) {
        requestHome();
        return true;
      }
      setExitConfirm(true);
      return true;
    });
    return () => subscription.remove();
  }, [pathname, activeTab, requestHome, brandSplashDone, exitConfirm]);

  useEffect(() => {
    if (!trackingRequested && Platform.OS === 'ios' && ready) {
      (async () => {
        try {
          const { status } = await TrackingTransparency.requestTrackingPermissionsAsync();
          setAdvertiserTrackingEnabled(status === 'granted');
        } catch {
          // Denied or unavailable
        }
        setTrackingRequested(true);
      })();
    }
  }, [ready, trackingRequested]);

  if (!show) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#F8F9FC' }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <RootBlurProvider>
            {isOnline ? <RootNavigator /> : <NoInternetScreen />}
            {isOnline ? <ExpandingStoryOverlay /> : null}
            {isOnline ? <RewardedHost /> : null}
            {!brandSplashDone && <BrandSplash onFinish={finishBrandSplash} />}
            {exitConfirm && (
              <ConfirmSheet
                visible={exitConfirm}
                title={t('common.exitTitle', { app: APP_NAME })}
                message={t('common.exitBody')}
                confirmLabel={t('common.exitYes')}
                cancelLabel={t('common.exitNo')}
                onCancel={() => setExitConfirm(false)}
                onConfirm={() => {
                  setExitConfirm(false);
                  BackHandler.exitApp();
                }}
              />
            )}
          </RootBlurProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
