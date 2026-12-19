import { useEffect, useState } from 'react';
import { BookOpen, Heart, Settings } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { useI18n } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme/ThemeProvider';

const TABS = [
  { icon: BookOpen, key: 'tabs.home' as const },
  { icon: Heart, key: 'tabs.saved' as const },
  { icon: Settings, key: 'tabs.settings' as const },
];

type TabBarProps = {
  activeIndex: number;
  onChangeTab: (index: number) => void;
  bottomOffset?: number;
};

const PILL_PAD = 6;

/**
 * Floating frosted-pill bottom navigation bar with spring-animated active indicator.
 */
export function TabBar({ activeIndex, onChangeTab, bottomOffset = 0 }: TabBarProps) {
  const { colors } = useTheme();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  const [barWidth, setBarWidth] = useState(0);

  const tabWidth = barWidth > PILL_PAD * 2 ? (barWidth - PILL_PAD * 2) / TABS.length : 0;
  const indicatorX = useSharedValue(0);

  useEffect(() => {
    if (tabWidth <= 0) return;
    indicatorX.value = withSpring(activeIndex * tabWidth, {
      damping: 18,
      stiffness: 210,
      mass: 0.75,
    });
  }, [activeIndex, tabWidth, indicatorX]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  const bottomMargin = bottomOffset > 0 ? bottomOffset + 10 : Math.max(insets.bottom, 12);

  return (
    <View
      onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
      style={{
        position: 'absolute',
        left: 20,
        right: 20,
        bottom: bottomMargin,
        borderRadius: 999,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.75)',
        backgroundColor: 'rgba(255, 255, 255, 0.86)',
        padding: PILL_PAD,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#1E2440',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 18,
        elevation: 10,
        zIndex: 9999,
      }}>
      <BlurView intensity={70} tint="light" style={StyleSheet.absoluteFill} pointerEvents="none" />

      {tabWidth > 0 ? (
        <Animated.View
          pointerEvents="none"
          style={[
            {
              position: 'absolute',
              left: PILL_PAD,
              top: PILL_PAD,
              bottom: PILL_PAD,
              width: tabWidth,
              borderRadius: 999,
              backgroundColor: colors.accentGlow,
            },
            indicatorStyle,
          ]}
        />
      ) : null}

      {TABS.map((tab, index) => {
        const focused = activeIndex === index;
        const Icon = tab.icon;
        const label = t(tab.key);
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={label}
            onPress={() => {
              haptics.tap();
              onChangeTab(index);
            }}
            style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 10,
              gap: 6,
            }}>
            <Icon
              size={18}
              color={focused ? colors.accent : colors.muted}
              strokeWidth={focused ? 2.3 : 1.9}
            />
            <AppText
              variant="caption"
              font={focused ? 'sans-semibold' : 'sans'}
              numberOfLines={1}
              style={{
                fontSize: 12,
                color: focused ? colors.accent : colors.muted,
              }}>
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
