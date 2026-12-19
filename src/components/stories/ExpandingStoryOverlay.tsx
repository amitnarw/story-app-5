import { useCallback, useEffect, useState } from 'react';
import { BackHandler, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { StoryReaderView } from '@/components/stories/StoryReaderView';
import { useStory } from '@/content';
import { useUIStore } from '@/store/ui';
import { useTheme } from '@/theme/ThemeProvider';

const OPEN_DURATION = 280;
const CLOSE_DURATION = 240;
const READER_FADE_IN = 160;
const READER_FADE_OUT = 90;

/**
 * Single shared full-screen story details overlay.
 * Keeps the morphing cover image mounted underneath the reader for the entire
 * open/active/close lifecycle so there is never a blank frame or flash on
 * open or close.
 */
export function ExpandingStoryOverlay() {
  const expandedStory = useUIStore((state) => state.expandedStory);
  const setExpandedSlug = useUIStore((state) => state.setExpandedSlug);
  const closeExpandedStory = useUIStore((state) => state.closeExpandedStory);
  const { width: screenW, height: screenH } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const story = useStory(expandedStory?.slug);
  const progress = useSharedValue(0);
  const readerOpacity = useSharedValue(0);
  const [mountReader, setMountReader] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [initialSlug, setInitialSlug] = useState<string | null>(null);

  const openSlug = expandedStory?.slug ?? null;
  const openRect = expandedStory?.rect ?? null;

  useEffect(() => {
    if (!openSlug || !openRect) {
      setMountReader(false);
      setIsClosing(false);
      setInitialSlug(null);
      progress.value = 0;
      readerOpacity.value = 0;
      return;
    }

    // Switching to the next story while already open keeps the reader mounted.
    if (mountReader && !isClosing) {
      return;
    }

    setInitialSlug(openSlug);
    setIsClosing(false);
    setMountReader(false);
    readerOpacity.value = 0;
    progress.value = 0;
    progress.value = withTiming(
      1,
      { duration: OPEN_DURATION, easing: Easing.out(Easing.cubic) },
      (finished) => {
        if (finished) {
          runOnJS(setMountReader)(true);
        }
      },
    );
  }, [openRect]);

  useEffect(() => {
    if (mountReader && !isClosing) {
      // Wait one frame after mounting StoryReaderView so its layout & image
      // are ready before fading it in smoothly over the already-painted cover.
      const raf = requestAnimationFrame(() => {
        readerOpacity.value = withTiming(1, {
          duration: READER_FADE_IN,
          easing: Easing.out(Easing.quad),
        });
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [mountReader, isClosing, readerOpacity]);

  const finishClose = useCallback(() => {
    setMountReader(false);
    setIsClosing(false);
    setInitialSlug(null);
    progress.value = 0;
    readerOpacity.value = 0;
    closeExpandedStory();
  }, [closeExpandedStory, progress, readerOpacity]);

  const handleClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);

    // Keep StoryReaderView mounted while it fades out to reveal the already-
    // painted morphing cover image underneath — zero blank frame or flash.
    readerOpacity.value = withTiming(0, {
      duration: READER_FADE_OUT,
      easing: Easing.in(Easing.quad),
    });
    progress.value = withTiming(
      0,
      { duration: CLOSE_DURATION, easing: Easing.inOut(Easing.cubic) },
      (finished) => {
        if (finished) {
          runOnJS(finishClose)();
        }
      },
    );
  }, [isClosing, progress, readerOpacity, finishClose]);

  useEffect(() => {
    if (!expandedStory) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      handleClose();
      return true;
    });
    return () => sub.remove();
  }, [expandedStory, handleClose]);

  // Exact match to StoryReaderView top bar & thumbnail geometry
  const topBarHeight = Math.max(insets.top, 10) + 6 + 38 + 10 + 1;
  const targetImgLeft = 20;
  const targetImgTop = topBarHeight + 18;
  const targetImgWidth = Math.max(1, screenW - 40);
  const targetImgHeight = targetImgWidth * (9 / 16);

  const rect = openRect ?? {
    x: 20,
    y: 200,
    width: Math.max(1, screenW - 40),
    height: Math.max(1, (screenW - 40) * (10 / 16)),
  };

  const didChangeStory = initialSlug !== null && openSlug !== initialSlug;

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1]),
  }));

  const sheetStyle = useAnimatedStyle(() => {
    const p = progress.value;
    return {
      left: interpolate(p, [0, 1], [rect.x, 0]),
      top: interpolate(p, [0, 1], [rect.y, 0]),
      width: interpolate(p, [0, 1], [rect.width, screenW]),
      height: interpolate(p, [0, 1], [rect.height, screenH]),
      borderRadius: interpolate(p, [0, 1], [24, 0]),
      opacity: didChangeStory ? interpolate(p, [0, 0.35, 1], [0, 1, 1]) : 1,
    };
  });

  const morphImageStyle = useAnimatedStyle(() => {
    const p = progress.value;
    return {
      left: interpolate(p, [0, 1], [0, targetImgLeft]),
      top: interpolate(p, [0, 1], [0, targetImgTop]),
      width: interpolate(p, [0, 1], [rect.width, targetImgWidth]),
      height: interpolate(p, [0, 1], [rect.height, targetImgHeight]),
      borderRadius: interpolate(p, [0, 1], [24, 16]),
    };
  });

  const scrimFadeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.65], [1, 0]),
  }));

  const readerContainerStyle = useAnimatedStyle(() => ({
    opacity: readerOpacity.value,
  }));

  if (!expandedStory || !story) return null;

  return (
    <View
      style={[StyleSheet.absoluteFill, { zIndex: 99999, elevation: 200 }]}
      pointerEvents="box-none">
      {/* Backdrop */}
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: 'rgba(12, 15, 26, 0.38)' },
          backdropStyle,
        ]}
      />

      {/* Morphing card-to-fullscreen container */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            overflow: 'hidden',
            backgroundColor: colors.paper,
          },
          sheetStyle,
        ]}>
        {/* Always-mounted morphing cover image behind the reader (no remount flash) */}
        <Animated.View
          pointerEvents="none"
          style={[
            {
              position: 'absolute',
              overflow: 'hidden',
              backgroundColor: colors.surface2,
            },
            morphImageStyle,
          ]}>
          <Image
            source={(story.cardCover ?? story.cover) as any}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={0}
          />
          <Animated.View style={[StyleSheet.absoluteFill, scrimFadeStyle]}>
            <LinearGradient
              colors={[
                'rgba(10, 12, 22, 0.14)',
                'rgba(10, 12, 22, 0.04)',
                'rgba(10, 12, 22, 0.54)',
                'rgba(10, 12, 22, 0.92)',
              ]}
              locations={[0, 0.35, 0.68, 1]}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
        </Animated.View>

        {/* Single shared StoryReaderView faded cleanly over the cover image */}
        {mountReader ? (
          <Animated.View
            pointerEvents={isClosing ? 'none' : 'auto'}
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: colors.paper },
              readerContainerStyle,
            ]}>
            <StoryReaderView
              slug={expandedStory.slug}
              onClose={handleClose}
              onSelectNext={(nextSlug) => setExpandedSlug(nextSlug)}
            />
          </Animated.View>
        ) : null}
      </Animated.View>
    </View>
  );
}
