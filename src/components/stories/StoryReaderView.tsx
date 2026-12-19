import { type ComponentRef, Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Bookmark, ChevronLeft } from 'lucide-react-native';

import { markStoryClosedForInterstitial, showRewarded } from '@/ads/adManager';
import { AdSlot } from '@/components/ads/AdSlot';
import { InlineNativeAdCard } from '@/components/ads/InlineNativeAdCard';
import { StoryAudioPlayer } from '@/components/stories/StoryAudioPlayer';
import { StoryBlock } from '@/components/stories/StoryBlock';
import { AppText } from '@/components/ui/app-text';
import { ConfirmSheet } from '@/components/ui/confirm-sheet';
import { PressableScale } from '@/components/ui/pressable-scale';
import { useStories, useStory } from '@/content';
import { useI18n } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useIsFavorite, useLibrary } from '@/store/library';
import { useSettings, type ReaderFontSize } from '@/store/settings';
import { useUIStore } from '@/store/ui';
import { useTheme } from '@/theme/ThemeProvider';

const FONT_CYCLE: ReaderFontSize[] = ['normal', 'large', 'xlarge'];

type StoryReaderViewProps = {
  slug: string;
  onClose: () => void;
  onSelectNext: (nextSlug: string) => void;
};

export function StoryReaderView({
  slug,
  onClose,
  onSelectNext,
}: StoryReaderViewProps) {
  const story = useStory(slug);
  const allStories = useStories();
  const { colors } = useTheme();
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const readerFontSize = useSettings((state) => state.readerFontSize);
  const scale = useSettings((state) => state.readerTextScale);
  const setReaderFontSize = useSettings((state) => state.setReaderFontSize);
  const adsConsented = useSettings((state) => state.adsConsented);

  const isFavorite = useIsFavorite(slug);
  const toggleFavorite = useLibrary((state) => state.toggleFavorite);
  const setReadingProgress = useLibrary((state) => state.setReadingProgress);
  const requestInterstitial = useUIStore((state) => state.requestInterstitial);

  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [unlockVisible, setUnlockVisible] = useState(false);
  const lastSavedProgress = useRef(0);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    lastSavedProgress.current = 0;
  }, [slug]);

  useEffect(() => {
    return () => {
      markStoryClosedForInterstitial();
      requestInterstitial();
    };
  }, [requestInterstitial]);

  const cycleFontSize = () => {
    haptics.tap();
    const idx = FONT_CYCLE.indexOf(readerFontSize);
    const next = FONT_CYCLE[(idx + 1) % FONT_CYCLE.length];
    setReaderFontSize(next);
  };

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!story) return;
      const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
      const maxScroll = Math.max(1, contentSize.height - layoutMeasurement.height);
      const ratio = Math.min(1, Math.max(0, contentOffset.y / maxScroll));
      if (Math.abs(ratio - lastSavedProgress.current) >= 0.05 || ratio >= 0.95) {
        lastSavedProgress.current = ratio;
        setReadingProgress(story.slug, ratio);
      }
    },
    [story, setReadingProgress],
  );

  const nextStory = useMemo(() => {
    if (!story || allStories.length === 0) return null;
    const idx = allStories.findIndex((s) => s.slug === story.slug);
    if (idx === -1) return null;
    return allStories[(idx + 1) % allStories.length];
  }, [story, allStories]);

  if (!story) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <AppText font="sans-semibold" style={{ fontSize: 18, color: colors.ink }}>
          {t('story.notFoundTitle')}
        </AppText>
      </SafeAreaView>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.paper }}>
      {/* Clean Top Bar: Back on left, Aa + Audio + Bookmark pill on right */}
      <View
        style={{
          paddingTop: Math.max(insets.top, 10) + 6,
          paddingBottom: 10,
          paddingHorizontal: 18,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: colors.paper,
          borderBottomWidth: 1,
          borderBottomColor: colors.line,
        }}>
        <PressableScale
          accessibilityLabel={t('common.back')}
          scaleTo={0.92}
          onPress={() => {
            haptics.tap();
            onClose();
          }}
          style={{
            width: 38,
            height: 38,
            borderRadius: 19,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.line,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <ChevronLeft size={19} color={colors.ink} />
        </PressableScale>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.line,
            borderRadius: 999,
            paddingHorizontal: 8,
            paddingVertical: 4,
          }}>
          <PressableScale
            accessibilityLabel="Text size"
            scaleTo={0.92}
            onPress={cycleFontSize}
            style={{ paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 }}>
            <AppText font="sans-semibold" style={{ fontSize: 13.5, color: colors.ink }}>
              Aa
            </AppText>
          </PressableScale>

          <PressableScale
            accessibilityLabel={isFavorite ? t('story.removeSaved') : t('story.saveStory')}
            scaleTo={0.92}
            onPress={() => {
              haptics.tap();
              toggleFavorite(story.slug);
            }}
            style={{ paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 }}>
            <Bookmark
              size={16}
              color={isFavorite ? colors.accent : colors.ink}
              fill={isFavorite ? colors.accent : 'transparent'}
            />
          </PressableScale>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        nestedScrollEnabled
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={80}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 18,
          paddingBottom: adsConsented ? 120 : 48,
        }}>
        {/* Full-Width Thumbnail */}
        <Image
          source={story.cover as any}
          style={{
            width: '100%',
            aspectRatio: 16 / 9,
            borderRadius: 16,
            backgroundColor: colors.surface2,
            marginBottom: 12,
          }}
          contentFit="cover"
        />

        {/* Permanent Compact Single-Row Audio Player */}
        {story.audio ? (
          <View style={{ marginBottom: 14 }}>
            <StoryAudioPlayer
              source={story.audio.source}
              locked={!audioUnlocked}
              onRequestUnlock={() => setUnlockVisible(true)}
            />
          </View>
        ) : null}

        <AppText
          font="display-italic"
          style={{
            fontSize: 23,
            lineHeight: 30,
            color: colors.ink,
            letterSpacing: -0.3,
            marginBottom: 18,
          }}>
          {story.title}
        </AppText>

        {/* Story Chapters + 3 Native Ads */}
        {story.chapters.map((chapter, cIdx) => (
          <Fragment key={`c-${cIdx}`}>
            {chapter.blocks.map((block, bIdx) => (
              <Fragment key={`b-${cIdx}-${bIdx}`}>
                <StoryBlock block={block} scale={scale} />
                {bIdx === 1 || bIdx === 4 || bIdx === 7 ? (
                  <View style={{ marginVertical: 14 }}>
                    <InlineNativeAdCard index={bIdx === 1 ? 1 : bIdx === 4 ? 2 : 3} />
                  </View>
                ) : null}
              </Fragment>
            ))}
          </Fragment>
        ))}

        {/* Next Story Card */}
        {nextStory ? (
          <PressableScale
            scaleTo={0.98}
            onPress={() => {
              haptics.selection();
              onSelectNext(nextStory.slug);
            }}
            style={{
              marginTop: 22,
              borderRadius: 20,
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.line,
              padding: 14,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}>
            <Image
              source={nextStory.cardCover as any}
              style={{ width: 64, height: 48, borderRadius: 12 }}
              contentFit="cover"
            />
            <View style={{ flex: 1, minWidth: 0 }}>
              <AppText font="sans-semibold" style={{ fontSize: 11, color: colors.accent }}>
                {t('story.nextStory')}
              </AppText>
              <AppText numberOfLines={1} font="sans-semibold" style={{ fontSize: 14.5, color: colors.ink, marginTop: 2 }}>
                {nextStory.title}
              </AppText>
            </View>
          </PressableScale>
        ) : null}
      </ScrollView>

      {/* Bottom Banner Dock */}
      {adsConsented ? (
        <View
          pointerEvents="box-none"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            paddingTop: 6,
            paddingBottom: Math.max(insets.bottom, 4),
            backgroundColor: colors.surface,
            borderTopWidth: 1,
            borderTopColor: colors.line,
            alignItems: 'center',
          }}>
          <AdSlot variant="dock" />
        </View>
      ) : null}

      <ConfirmSheet
        visible={unlockVisible}
        title={t('audio.unlockTitle')}
        message={t('audio.unlockBody')}
        confirmLabel={t('audio.unlockConfirm')}
        cancelLabel={t('audio.unlockCancel')}
        onCancel={() => setUnlockVisible(false)}
        onConfirm={() => {
          setUnlockVisible(false);
          void showRewarded().then((rewarded) => {
            if (rewarded) setAudioUnlocked(true);
          });
        }}
      />
    </View>
  );
}
