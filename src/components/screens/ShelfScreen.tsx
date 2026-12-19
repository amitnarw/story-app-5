import { memo, useCallback, useMemo } from 'react';
import { FlatList, Platform, View, type ListRenderItem } from 'react-native';
import { Heart } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { StoryCard } from '@/components/stories/StoryCard';
import { AppText } from '@/components/ui/app-text';
import { useStories, type Story } from '@/content';
import { useI18n } from '@/i18n';
import { useLibrary } from '@/store/library';
import { useTheme } from '@/theme/ThemeProvider';

const keyExtractor = (item: Story) => item.slug;

export const ShelfScreen = memo(function ShelfScreen({
  extraBottomSpace = 0,
}: {
  extraBottomSpace?: number;
}) {
  const { colors } = useTheme();
  const { t } = useI18n();
  const allStories = useStories();
  const insets = useSafeAreaInsets();

  const favorites = useLibrary((state) => state.favorites);

  const savedStories = useMemo(() => {
    return allStories.filter((s) => favorites.includes(s.slug));
  }, [allStories, favorites]);

  const listHeader = useMemo(
    () => (
      <View style={{ marginBottom: 12 }}>
        <AppText font="display-italic" style={{ fontSize: 26, color: colors.ink, letterSpacing: -0.4 }}>
          {t('saved.title')}
        </AppText>
        <AppText style={{ fontSize: 13.5, color: colors.muted, marginTop: 3 }}>
          {t('saved.subtitle')}
        </AppText>
        <AppText style={{ fontSize: 13, fontWeight: '600', color: colors.muted, marginTop: 22 }}>
          {t('tabs.saved')} ({savedStories.length})
        </AppText>
      </View>
    ),
    [colors, t, savedStories.length],
  );

  const listEmpty = useMemo(
    () => (
      <View
        style={{
          borderRadius: 22,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.line,
          padding: 30,
          alignItems: 'center',
        }}>
        <View
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            backgroundColor: colors.accentGlow,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Heart size={24} color={colors.accent} />
        </View>
        <AppText font="sans-semibold" style={{ fontSize: 16, color: colors.ink, marginTop: 14 }}>
          {t('saved.emptyTitle')}
        </AppText>
        <AppText style={{ fontSize: 13.5, color: colors.muted, textAlign: 'center', marginTop: 6, lineHeight: 20 }}>
          {t('saved.emptyBody')}
        </AppText>
      </View>
    ),
    [colors, t],
  );

  const renderItem = useCallback<ListRenderItem<Story>>(
    ({ item, index }) => (
      <View style={{ marginBottom: 14 }}>
        <StoryCard story={item} index={index} />
      </View>
    ),
    [],
  );

  return (
    <FlatList
      data={savedStories}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListHeaderComponent={listHeader}
      ListEmptyComponent={listEmpty}
      style={{ flex: 1, backgroundColor: colors.paper }}
      contentContainerStyle={{
        paddingTop: Math.max(insets.top, 14) + 10,
        paddingBottom: 100 + extraBottomSpace,
        paddingHorizontal: 20,
      }}
      showsVerticalScrollIndicator={false}
      initialNumToRender={5}
      maxToRenderPerBatch={4}
      windowSize={5}
      updateCellsBatchingPeriod={40}
      removeClippedSubviews={Platform.OS === 'android'}
    />
  );
});
