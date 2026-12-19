import { memo, useMemo, useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { StoryCard } from '@/components/stories/StoryCard';
import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { useStories, type Story } from '@/content';
import type { StoryGenre } from '@/content/manifest';
import { useI18n } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme/ThemeProvider';

type CategoryFilter = 'all' | StoryGenre;

export const ExploreScreen = memo(function ExploreScreen({
  extraBottomSpace = 0,
}: {
  extraBottomSpace?: number;
}) {
  const { colors } = useTheme();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  const stories = useStories();
  const [category, setCategory] = useState<CategoryFilter>('all');

  const categories: { key: CategoryFilter; label: string }[] = useMemo(
    () => [
      { key: 'all', label: t('home.all') },
      { key: 'romance', label: t('home.catRomance') },
      { key: 'family', label: t('home.catFamily') },
      { key: 'kitchen', label: t('home.catKitchen') },
      { key: 'office', label: t('home.catOffice') },
    ],
    [t],
  );

  const items = useMemo(
    () => (category === 'all' ? stories : stories.filter((s) => s.genre === category)),
    [stories, category],
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.paper }}>
      <View
        style={{
          paddingTop: Math.max(insets.top, 14) + 10,
          paddingHorizontal: 20,
          paddingBottom: 12,
        }}>
        <AppText font="sans-semibold" style={{ fontSize: 26, color: colors.ink, letterSpacing: -0.5 }}>
          {t('tabs.explore')}
        </AppText>
        <AppText style={{ fontSize: 13.5, color: colors.muted, marginTop: 2 }}>
          {items.length} {t('tabs.home')}
        </AppText>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, marginTop: 14 }}>
          {categories.map((cat) => {
            const active = category === cat.key;
            return (
              <PressableScale
                key={cat.key}
                scaleTo={0.95}
                onPress={() => {
                  haptics.tap();
                  setCategory(cat.key);
                }}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 999,
                  backgroundColor: active ? colors.accent : colors.surface,
                  borderWidth: 1,
                  borderColor: active ? colors.accent : colors.line,
                }}>
                <AppText
                  font={active ? 'sans-semibold' : 'sans'}
                  style={{ fontSize: 13, color: active ? '#FFFFFF' : colors.inkSoft }}>
                  {cat.label}
                </AppText>
              </PressableScale>
            );
          })}
        </ScrollView>
      </View>

      <FlatList<Story>
        data={items}
        keyExtractor={(item) => item.slug}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 6,
          paddingBottom: 96 + extraBottomSpace,
          gap: 10,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <StoryCard story={item} />}
      />
    </View>
  );
});
