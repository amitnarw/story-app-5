import { memo, useCallback, useMemo, useState } from 'react';
import { FlatList, Platform, TextInput, View, type ListRenderItem } from 'react-native';
import { Image } from 'expo-image';
import { BookOpen, Search, X } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GuideNativeAdCard } from '@/components/ads/GuideNativeAdCard';
import { StoryCard } from '@/components/stories/StoryCard';
import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { useStories, type Story } from '@/content';
import { useI18n } from '@/i18n';
import { useSettings } from '@/store/settings';
import { useTheme } from '@/theme/ThemeProvider';

type HomeListItem =
  | { type: 'section'; key: string; title: string }
  | { type: 'story'; key: string; story: Story; index: number }
  | { type: 'ad'; key: string; index: number }
  | { type: 'empty'; key: string };

const keyExtractor = (item: HomeListItem) => item.key;

export const HomeScreen = memo(function HomeScreen({
  extraBottomSpace = 0,
}: {
  extraBottomSpace?: number;
}) {
  const { colors } = useTheme();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  const stories = useStories();
  const adsConsented = useSettings((state) => state.adsConsented);

  const [query, setQuery] = useState('');

  const listData = useMemo<HomeListItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      const matches = stories.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.tags.some((tag) => tag.toLowerCase().includes(q)),
      );
      if (matches.length === 0) {
        return [{ type: 'empty', key: 'empty-search' }];
      }
      return matches.map((story, index) => ({
        type: 'story',
        key: `search-${story.slug}`,
        story,
        index,
      }));
    }

    const items: HomeListItem[] = [];
    const newReleases = stories.slice(0, 20);
    const popularReads = stories.slice(20);

    if (newReleases.length > 0) {
      items.push({ type: 'section', key: 'sec-new', title: t('home.newReleases') });
      for (let i = 0; i < newReleases.length; i++) {
        items.push({
          type: 'story',
          key: `new-${newReleases[i].slug}`,
          story: newReleases[i],
          index: i,
        });
      }
    }

    if (adsConsented) {
      items.push({ type: 'ad', key: 'ad-home-1', index: 1 });
    }

    if (popularReads.length > 0) {
      items.push({ type: 'section', key: 'sec-pop', title: t('home.popularReads') });
      for (let i = 0; i < popularReads.length; i++) {
        items.push({
          type: 'story',
          key: `pop-${popularReads[i].slug}`,
          story: popularReads[i],
          index: i,
        });
      }
    }

    return items;
  }, [stories, query, adsConsented, t]);

  const listHeader = useMemo(
    () => (
      <View style={{ marginBottom: 8 }}>
        {/* Top Bar: Logo + Single-Row Heading */}
        <View
          style={{
            paddingHorizontal: 20,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
          }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              overflow: 'hidden',
              backgroundColor: colors.accentGlow,
              borderWidth: 1,
              borderColor: colors.line,
              flexShrink: 0,
            }}>
            <Image
              source={require('../../../assets/images/icon.png')}
              style={{ width: 40, height: 40 }}
              contentFit="cover"
            />
          </View>
          <AppText
            font="sans-semibold"
            numberOfLines={1}
            adjustsFontSizeToFit
            style={{
              flex: 1,
              fontSize: 17,
              lineHeight: 22,
              letterSpacing: -0.3,
              color: colors.ink,
            }}>
            {t('home.exploreHeading')}
          </AppText>
        </View>

        {/* Search Bar */}
        <View style={{ paddingHorizontal: 20, marginTop: 16 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.line,
              borderRadius: 16,
              paddingHorizontal: 14,
              height: 48,
              gap: 10,
            }}>
            <Search size={18} color={colors.muted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={t('home.searchPlaceholder')}
              placeholderTextColor={colors.muted}
              style={{
                flex: 1,
                fontSize: 14.5,
                color: colors.ink,
                paddingVertical: 0,
              }}
            />
            {query.length > 0 ? (
              <PressableScale onPress={() => setQuery('')} style={{ padding: 4 }}>
                <X size={16} color={colors.muted} />
              </PressableScale>
            ) : null}
          </View>
        </View>
      </View>
    ),
    [colors, t, query],
  );

  const renderItem = useCallback<ListRenderItem<HomeListItem>>(
    ({ item }) => {
      switch (item.type) {
        case 'section':
          return (
            <View style={{ paddingHorizontal: 20, marginTop: 14, marginBottom: 12 }}>
              <AppText font="display-italic" style={{ fontSize: 20, color: colors.ink }}>
                {item.title}
              </AppText>
            </View>
          );
        case 'story':
          return (
            <View style={{ paddingHorizontal: 20, marginBottom: 14 }}>
              <StoryCard story={item.story} index={item.index} />
            </View>
          );
        case 'ad':
          return (
            <View style={{ paddingHorizontal: 20, marginTop: 8, marginBottom: 8 }}>
              <GuideNativeAdCard index={item.index} />
            </View>
          );
        case 'empty':
          return (
            <View style={{ paddingHorizontal: 20, marginTop: 14 }}>
              <View
                style={{
                  borderRadius: 20,
                  backgroundColor: colors.surface,
                  borderWidth: 1,
                  borderColor: colors.line,
                  padding: 28,
                  alignItems: 'center',
                }}>
                <BookOpen size={24} color={colors.muted} />
                <AppText font="sans-semibold" style={{ fontSize: 16, color: colors.ink, marginTop: 12 }}>
                  {t('search.noMatches')}
                </AppText>
                <AppText style={{ fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: 4 }}>
                  {t('search.noMatchesBody', { query })}
                </AppText>
              </View>
            </View>
          );
      }
    },
    [colors, t, query],
  );

  return (
    <FlatList
      data={listData}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListHeaderComponent={listHeader}
      style={{ flex: 1, backgroundColor: colors.paper }}
      contentContainerStyle={{
        paddingTop: Math.max(insets.top, 14) + 8,
        paddingBottom: 96 + extraBottomSpace,
      }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      initialNumToRender={5}
      maxToRenderPerBatch={4}
      windowSize={5}
      updateCellsBatchingPeriod={40}
      removeClippedSubviews={Platform.OS === 'android'}
    />
  );
});
