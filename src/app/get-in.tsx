import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { BookOpen, Headphones, Sparkles } from 'lucide-react-native';

import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { APP_NAME } from '@/config/branding';
import { useStories } from '@/content';
import { useI18n, type Language } from '@/i18n';
import { LANGUAGES } from '@/i18n/types';
import { haptics } from '@/lib/haptics';
import { useSettings } from '@/store/settings';
import { useTheme } from '@/theme/ThemeProvider';

export default function GetInScreen() {
  const { colors } = useTheme();
  const enter = useSettings((state) => state.enter);
  const language = useSettings((state) => state.language);
  const setLanguage = useSettings((state) => state.setLanguage);
  const { t } = useI18n();
  const stories = useStories();

  const featured = stories[0];
  const secondary = stories[1];

  const start = () => {
    haptics.tap();
    enter();
    router.replace('/home');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.paper }}>
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, justifyContent: 'space-between' }}>
        {/* Header */}
        <View style={{ paddingHorizontal: 24, paddingTop: 18, alignItems: 'center' }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              paddingHorizontal: 14,
              paddingVertical: 6,
              borderRadius: 999,
              backgroundColor: colors.accentGlow,
            }}>
            <Sparkles size={13} color={colors.accent} />
            <AppText font="sans-semibold" style={{ fontSize: 12, color: colors.accent }}>
              {t('onboarding.eyebrow')}
            </AppText>
          </View>

          <AppText
            font="sans-semibold"
            style={{
              fontSize: 29,
              lineHeight: 35,
              color: colors.ink,
              textAlign: 'center',
              marginTop: 14,
              letterSpacing: -0.6,
            }}>
            {APP_NAME}
          </AppText>
        </View>

        {/* Clean Dual Editorial Card Showcase */}
        <View style={{ paddingHorizontal: 24, alignItems: 'center', gap: 14 }}>
          {featured ? (
            <View
              style={{
                width: '100%',
                borderRadius: 24,
                backgroundColor: colors.surface,
                borderWidth: 1,
                borderColor: colors.line,
                padding: 12,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
              }}>
              <Image
                source={featured.cardCover as any}
                style={{ width: 92, height: 112, borderRadius: 16 }}
                contentFit="cover"
              />
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                  <Headphones size={12} color={colors.accent} />
                  <AppText font="sans-semibold" style={{ fontSize: 11.5, color: colors.accent }}>
                    {featured.minutes} min · Audio
                  </AppText>
                </View>
                <AppText font="sans-semibold" numberOfLines={2} style={{ fontSize: 15.5, color: colors.ink, marginTop: 4 }}>
                  {featured.title}
                </AppText>
                <AppText numberOfLines={2} style={{ fontSize: 12, color: colors.muted, marginTop: 4, lineHeight: 17 }}>
                  {featured.summary}
                </AppText>
              </View>
            </View>
          ) : null}

          <View
            style={{
              width: '100%',
              borderRadius: 20,
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.line,
              paddingHorizontal: 16,
              paddingVertical: 14,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: colors.accentGlow,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <BookOpen size={19} color={colors.accent} />
              </View>
              <View>
                <AppText font="sans-semibold" style={{ fontSize: 15, color: colors.ink }}>
                  {stories.length} Stories
                </AppText>
                <AppText style={{ fontSize: 12, color: colors.muted }}>
                  {secondary?.title ? 'Read & Listen Audio' : t('onboarding.tagline')}
                </AppText>
              </View>
            </View>
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 999,
                backgroundColor: colors.surface2,
              }}>
              <AppText font="sans-semibold" style={{ fontSize: 11.5, color: colors.inkSoft }}>
                3 Languages
              </AppText>
            </View>
          </View>
        </View>

        {/* Language Picker + Primary Indigo CTA */}
        <View style={{ paddingHorizontal: 24, paddingBottom: 18, alignItems: 'center' }}>
          <AppText style={{ fontSize: 14.5, color: colors.inkSoft, textAlign: 'center', fontWeight: '500' }}>
            {t('onboarding.tagline')}
          </AppText>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              marginTop: 16,
              padding: 5,
              borderRadius: 999,
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.line,
            }}>
            {LANGUAGES.map((item) => {
              const active = language === item.value;
              return (
                <PressableScale
                  key={item.value}
                  scaleTo={0.95}
                  onPress={() => {
                    haptics.tap();
                    setLanguage(item.value as Language);
                  }}
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderRadius: 999,
                    backgroundColor: active ? colors.accent : 'transparent',
                  }}>
                  <AppText
                    font={active ? 'sans-semibold' : 'sans'}
                    style={{ fontSize: 13, color: active ? '#FFFFFF' : colors.muted }}>
                    {item.label}
                  </AppText>
                </PressableScale>
              );
            })}
          </View>

          <PressableScale
            accessibilityRole="button"
            accessibilityLabel={t('onboarding.getStarted')}
            scaleTo={0.97}
            onPress={start}
            style={{
              marginTop: 18,
              width: '100%',
              height: 54,
              borderRadius: 999,
              backgroundColor: colors.accent,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <AppText font="sans-semibold" style={{ fontSize: 15.5, color: '#FFFFFF' }}>
              {t('onboarding.getStarted')}
            </AppText>
          </PressableScale>

          <AppText style={{ fontSize: 11.5, color: colors.muted, textAlign: 'center', marginTop: 12 }}>
            {t('onboarding.caption')}
          </AppText>
        </View>
      </SafeAreaView>
    </View>
  );
}
