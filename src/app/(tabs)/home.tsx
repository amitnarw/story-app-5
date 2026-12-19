import { type ComponentRef, useCallback, useEffect, useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  useWindowDimensions,
  View,
} from 'react-native';
import { useIsFocused } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { hasInterstitialTrigger, useInterstitial } from '@/ads/adManager';
import { adConfig } from '@/ads/config';
import { AdSlot } from '@/components/ads/AdSlot';
import { TabBar } from '@/components/nav/tab-bar';
import { HomeScreen } from '@/components/screens/HomeScreen';
import { SettingsScreen } from '@/components/screens/SettingsScreen';
import { ShelfScreen } from '@/components/screens/ShelfScreen';
import { useSettings } from '@/store/settings';
import { useUIStore, type TabIndex } from '@/store/ui';
import { useTheme } from '@/theme/ThemeProvider';

export default function TabsHomeScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const isFocused = useIsFocused();
  const { width } = useWindowDimensions();
  const adsConsented = useSettings((state) => state.adsConsented);

  const activeIndex = useUIStore((state) => state.activeTab);
  const setActiveTab = useUIStore((state) => state.setActiveTab);
  const interstitialRequestId = useUIStore((state) => state.interstitialRequestId);
  const interstitialHandledId = useUIStore((state) => state.interstitialHandledId);
  const markInterstitialHandled = useUIStore((state) => state.markInterstitialHandled);
  const { show } = useInterstitial({ firstOpen: false });

  const pagerRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [bannerHeight, setBannerHeight] = useState(0);
  const [bannerLoaded, setBannerLoaded] = useState(false);

  const safeBottom = Math.max(insets.bottom, 6);
  const showBannerDock = adsConsented && bannerLoaded && bannerHeight > 0;
  const tabBarBottomOffset = showBannerDock ? safeBottom + bannerHeight : 0;
  const extraBottomSpace = showBannerDock ? bannerHeight + 24 : 18;

  const goToTab = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(2, idx)) as TabIndex;
      setActiveTab(clamped);
      pagerRef.current?.scrollTo({ x: clamped * width, animated: true });
    },
    [setActiveTab, width],
  );

  useEffect(() => {
    pagerRef.current?.scrollTo({ x: activeIndex * width, animated: false });
  }, [width]);

  const onMomentumEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (width <= 0) return;
      const page = Math.round(e.nativeEvent.contentOffset.x / width);
      const clamped = Math.max(0, Math.min(2, page)) as TabIndex;
      if (clamped !== activeIndex) {
        setActiveTab(clamped);
      }
    },
    [width, activeIndex, setActiveTab],
  );

  useEffect(() => {
    if (interstitialRequestId === 0) return;
    if (interstitialRequestId === interstitialHandledId) return;
    if (activeIndex !== 0 || !isFocused) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let attempts = 0;

    const tryShow = () => {
      if (cancelled) return;
      if (!hasInterstitialTrigger()) {
        attempts += 1;
        if (attempts <= 5) timer = setTimeout(tryShow, 1000);
        return;
      }
      markInterstitialHandled(interstitialRequestId);
      const zone = adConfig.zones.interstitial;
      if (zone) void show(zone);
    };

    timer = setTimeout(tryShow, 400);
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [interstitialRequestId, interstitialHandledId, activeIndex, isFocused, markInterstitialHandled, show]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.paper }}>
      <ScrollView
        ref={pagerRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        keyboardShouldPersistTaps="handled"
        onMomentumScrollEnd={onMomentumEnd}
        scrollEventThrottle={16}
        style={{ flex: 1 }}>
        <View style={{ width, flex: 1 }}>
          <HomeScreen extraBottomSpace={extraBottomSpace} />
        </View>
        <View style={{ width, flex: 1 }}>
          <ShelfScreen extraBottomSpace={extraBottomSpace} />
        </View>
        <View style={{ width, flex: 1 }}>
          <SettingsScreen extraBottomSpace={extraBottomSpace} />
        </View>
      </ScrollView>

      <TabBar
        activeIndex={activeIndex}
        onChangeTab={goToTab}
        bottomOffset={tabBarBottomOffset}
      />

      {adsConsented ? (
        <View
          pointerEvents={bannerLoaded ? 'box-none' : 'none'}
          onLayout={(e) => {
            const h = Math.round(e.nativeEvent.layout.height);
            setBannerHeight((prev) => (prev === h ? prev : h));
          }}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: safeBottom,
            alignItems: 'center',
            opacity: bannerLoaded ? 1 : 0,
            zIndex: 10000,
          }}>
          <AdSlot
            variant="dock"
            onAdLoaded={() => setBannerLoaded(true)}
          />
        </View>
      ) : null}
    </View>
  );
}
