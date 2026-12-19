import { type ComponentRef, memo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Headphones, Heart } from 'lucide-react-native';

import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import type { Story } from '@/content';
import { useI18n } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useIsFavorite, useLibrary } from '@/store/library';
import { useUIStore } from '@/store/ui';

type StoryCardProps = {
  story: Story;
  index?: number;
};

/**
 * Full-bleed editorial story card with lightweight translucent controls,
 * favorite button beside the title, and shared-element expansion on tap.
 */
export const StoryCard = memo(function StoryCard({ story }: StoryCardProps) {
  const { t } = useI18n();
  const isFavorite = useIsFavorite(story.slug);
  const toggleFavorite = useLibrary((state) => state.toggleFavorite);
  const openExpandedStory = useUIStore((state) => state.openExpandedStory);
  const cardRef = useRef<ComponentRef<typeof View>>(null);

  const openStory = () => {
    haptics.selection();
    if (cardRef.current?.measureInWindow) {
      cardRef.current.measureInWindow((x, y, width, height) => {
        if (width > 0 && height > 0) {
          openExpandedStory(story.slug, { x, y, width, height });
        } else {
          openExpandedStory(story.slug, { x: 20, y: 200, width: 340, height: 210 });
        }
      });
    } else {
      openExpandedStory(story.slug, { x: 20, y: 200, width: 340, height: 210 });
    }
  };

  return (
    <View
      ref={cardRef}
      collapsable={false}
      style={{
        width: '100%',
        aspectRatio: 16 / 10,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: '#181B2C',
        shadowColor: '#121629',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.16,
        shadowRadius: 20,
        elevation: 6,
      }}>
      <PressableScale scaleTo={0.985} onPress={openStory} style={StyleSheet.absoluteFill}>
        <Image
          source={story.cardCover as any}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          cachePolicy="memory-disk"
          recyclingKey={story.slug}
          transition={120}
        />

        <LinearGradient
          colors={[
            'rgba(10, 12, 22, 0.14)',
            'rgba(10, 12, 22, 0.04)',
            'rgba(10, 12, 22, 0.54)',
            'rgba(10, 12, 22, 0.92)',
          ]}
          locations={[0, 0.35, 0.68, 1]}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
      </PressableScale>

      {/* Top-Left Audio Tag (lightweight translucent scrim for 60fps list scrolling) */}
      {story.audio ? (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            borderRadius: 999,
            overflow: 'hidden',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 5,
            paddingHorizontal: 11,
            paddingVertical: 6,
            backgroundColor: 'rgba(15, 18, 30, 0.58)',
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: 'rgba(255, 255, 255, 0.18)',
          }}>
          <Headphones size={12} color="#FFFFFF" strokeWidth={2.2} />
          <AppText font="sans-semibold" style={{ fontSize: 11, color: '#FFFFFF' }}>
            Audio
          </AppText>
        </View>
      ) : null}

      {/* Bottom Row: Editorial Title + Real Blur Favorite Button on Right */}
      <View
        pointerEvents="box-none"
        style={{
          position: 'absolute',
          left: 16,
          right: 14,
          bottom: 14,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}>
        <PressableScale scaleTo={0.99} onPress={openStory} style={{ flex: 1, minWidth: 0 }}>
          <AppText
            numberOfLines={2}
            font="display-italic"
            style={{
              fontSize: 18,
              lineHeight: 24,
              color: '#FFFFFF',
              textShadowColor: 'rgba(0, 0, 0, 0.45)',
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 6,
            }}>
            {story.title}
          </AppText>
        </PressableScale>

        <PressableScale
          accessibilityLabel={isFavorite ? t('story.removeSaved') : t('story.saveStory')}
          scaleTo={0.85}
          onPress={() => {
            haptics.tap();
            toggleFavorite(story.slug);
          }}
          style={{
            width: 38,
            height: 38,
            borderRadius: 19,
            overflow: 'hidden',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            backgroundColor: isFavorite
              ? 'rgba(255, 71, 110, 0.32)'
              : 'rgba(15, 18, 30, 0.56)',
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: isFavorite
              ? 'rgba(255, 107, 139, 0.45)'
              : 'rgba(255, 255, 255, 0.18)',
          }}>
          <Heart
            size={18}
            color={isFavorite ? '#FF6B8B' : '#FFFFFF'}
            fill={isFavorite ? '#FF6B8B' : 'transparent'}
            strokeWidth={2.1}
          />
        </PressableScale>
      </View>
    </View>
  );
});
