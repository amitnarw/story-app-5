import { memo } from 'react';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import { ChevronRight, ShieldCheck, Trash2, Vibrate } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Toggle } from '@/components/ui/toggle';
import { APP_NAME } from '@/config/branding';
import { useI18n, type Language } from '@/i18n';
import { LANGUAGES } from '@/i18n/types';
import { haptics } from '@/lib/haptics';
import { useSettings, type ReaderFontSize } from '@/store/settings';
import { useTheme } from '@/theme/ThemeProvider';

const FONT_SIZES: { value: ReaderFontSize; label: string }[] = [
  { value: 'normal', label: 'Small' },
  { value: 'large', label: 'Medium' },
  { value: 'xlarge', label: 'Large' },
];

export const SettingsScreen = memo(function SettingsScreen({
  extraBottomSpace = 0,
}: {
  extraBottomSpace?: number;
}) {
  const { colors } = useTheme();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();

  const hapticsOn = useSettings((state) => state.haptics);
  const language = useSettings((state) => state.language);
  const readerFontSize = useSettings((state) => state.readerFontSize);

  const setHaptics = useSettings((state) => state.setHaptics);
  const setLanguage = useSettings((state) => state.setLanguage);
  const setReaderFontSize = useSettings((state) => state.setReaderFontSize);
  const resetAll = useSettings((state) => state.resetAll);

  const version = Constants.expoConfig?.version ?? '1.0.0';

  const cardStyle = {
    marginBottom: 16,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  } as const;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.paper }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: Math.max(insets.top, 14) + 10,
        paddingBottom: 110 + extraBottomSpace,
        paddingHorizontal: 20,
      }}>
      <AppText
        font="sans-semibold"
        style={{ fontSize: 26, lineHeight: 34, color: colors.ink, letterSpacing: -0.5 }}>
        {t('settings.title')}
      </AppText>
      <AppText style={{ fontSize: 13.5, color: colors.muted, marginTop: 3 }}>
        {t('settings.subtitle')}
      </AppText>

      <View style={{ marginTop: 22 }}>
        <AppText style={{ fontSize: 12, fontWeight: '600', color: colors.muted, marginBottom: 8, marginLeft: 4 }}>
          {t('settings.language')}
        </AppText>
        <View style={cardStyle}>
          <View style={{ flexDirection: 'row', padding: 6, gap: 6 }}>
            {LANGUAGES.map((item) => {
              const selected = language === item.value;
              return (
                <PressableScale
                  key={item.value}
                  scaleTo={0.96}
                  onPress={() => {
                    haptics.tap();
                    setLanguage(item.value as Language);
                  }}
                  style={{
                    flex: 1,
                    paddingVertical: 10,
                    paddingHorizontal: 6,
                    borderRadius: 13,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: selected ? colors.accent : 'transparent',
                  }}>
                  <AppText
                    font={selected ? 'sans-semibold' : 'sans'}
                    numberOfLines={1}
                    style={{ fontSize: 13.5, color: selected ? '#FFFFFF' : colors.muted }}>
                    {item.label}
                  </AppText>
                </PressableScale>
              );
            })}
          </View>
        </View>

        <AppText style={{ fontSize: 12, fontWeight: '600', color: colors.muted, marginBottom: 8, marginLeft: 4 }}>
          {t('settings.preferences')}
        </AppText>
        <View style={cardStyle}>
          <View style={{ flexDirection: 'row', padding: 6, gap: 6 }}>
            {FONT_SIZES.map((item) => {
              const selected = readerFontSize === item.value;
              return (
                <PressableScale
                  key={item.value}
                  scaleTo={0.96}
                  onPress={() => {
                    haptics.tap();
                    setReaderFontSize(item.value);
                  }}
                  style={{
                    flex: 1,
                    paddingVertical: 10,
                    paddingHorizontal: 6,
                    borderRadius: 13,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: selected ? colors.accent : 'transparent',
                  }}>
                  <AppText
                    font={selected ? 'sans-semibold' : 'sans'}
                    numberOfLines={1}
                    style={{ fontSize: 13.5, color: selected ? '#FFFFFF' : colors.muted }}>
                    {item.label}
                  </AppText>
                </PressableScale>
              );
            })}
          </View>
        </View>

        <View style={cardStyle}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, paddingHorizontal: 14 }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: colors.accentGlow,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Vibrate size={19} color={colors.accent} strokeWidth={1.8} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText font="sans-semibold" style={{ fontSize: 14.5, color: colors.ink }}>
                {t('settings.haptics')}
              </AppText>
              <AppText style={{ fontSize: 12, color: colors.muted }}>
                {t('settings.hapticsDesc')}
              </AppText>
            </View>
            <Toggle value={hapticsOn} label={t('settings.haptics')} onValueChange={setHaptics} />
          </View>
        </View>

        <View style={cardStyle}>
          <PressableScale
            scaleTo={0.99}
            onPress={() => router.push('/privacy')}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, paddingHorizontal: 14 }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: colors.accentGlow,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <ShieldCheck size={19} color={colors.accent} strokeWidth={1.8} />
            </View>
            <AppText font="sans-semibold" style={{ flex: 1, fontSize: 14.5, color: colors.ink }}>
              {t('settings.privacy')}
            </AppText>
            <ChevronRight size={17} color={colors.muted} />
          </PressableScale>
        </View>

        <View style={cardStyle}>
          <PressableScale
            scaleTo={0.99}
            onPress={() => {
              haptics.tap();
              resetAll();
            }}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, paddingHorizontal: 14 }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: 'rgba(220, 38, 38, 0.10)',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Trash2 size={19} color={colors.danger} strokeWidth={1.8} />
            </View>
            <AppText font="sans-semibold" style={{ flex: 1, fontSize: 14.5, color: colors.danger }}>
              {t('settings.reset')}
            </AppText>
          </PressableScale>
        </View>
      </View>

      <AppText style={{ fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: 8 }}>
        {APP_NAME} v{version}
      </AppText>
    </ScrollView>
  );
});
