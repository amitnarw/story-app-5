import { useCallback, useEffect, useRef } from 'react';
import { View } from 'react-native';
import type { AudioSource } from 'expo-audio';
import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from 'expo-audio';
import { Headphones, Pause, Play, RotateCcw, RotateCw } from 'lucide-react-native';

import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme/ThemeProvider';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  return `${minutes}:${String(total % 60).padStart(2, '0')}`;
}

type StoryAudioPlayerProps = {
  source: AudioSource;
  locked: boolean;
  onRequestUnlock: () => void;
};

/**
 * Compact single-row audio player without range selector.
 */
export function StoryAudioPlayer({
  source,
  locked,
  onRequestUnlock,
}: StoryAudioPlayerProps) {
  const { colors } = useTheme();
  const player = useAudioPlayer(source, { updateInterval: 250 });
  const status = useAudioPlayerStatus(player);

  const pendingPlayRef = useRef(false);
  const duration = Number.isFinite(status.duration) ? status.duration : 0;
  const position = status.currentTime;

  useEffect(() => {
    void setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: false,
      interruptionMode: 'doNotMix',
    }).catch(() => {});
  }, []);

  const seekTo = useCallback(
    (seconds: number, resume = false) => {
      void player
        .seekTo(seconds)
        .then(() => {
          if (resume) player.play();
        })
        .catch(() => {});
    },
    [player],
  );

  const toggle = useCallback(() => {
    haptics.tap();
    if (status.playing) {
      player.pause();
      return;
    }
    if (locked) {
      pendingPlayRef.current = true;
      onRequestUnlock();
      return;
    }
    if (status.didJustFinish || (duration > 0 && status.currentTime >= duration - 0.2)) {
      void seekTo(0, true);
      return;
    }
    player.play();
  }, [player, seekTo, locked, onRequestUnlock, status.playing, status.didJustFinish, status.currentTime, duration]);

  useEffect(() => {
    if (!locked && pendingPlayRef.current) {
      pendingPlayRef.current = false;
      player.play();
    }
  }, [locked, player]);

  const skipBy = useCallback(
    (delta: number) => {
      haptics.tap();
      if (locked) {
        onRequestUnlock();
        return;
      }
      const next = Math.max(0, Math.min(duration || 9999, position + delta));
      void seekTo(next, status.playing);
    },
    [locked, onRequestUnlock, duration, position, seekTo, status.playing],
  );

  return (
    <View
      style={{
        borderRadius: 16,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.line,
        paddingHorizontal: 12,
        paddingVertical: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
        <View
          style={{
            width: 30,
            height: 30,
            borderRadius: 15,
            backgroundColor: colors.accentGlow,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Headphones size={14} color={colors.accent} strokeWidth={2.2} />
        </View>
        <AppText numberOfLines={1} font="sans-semibold" style={{ fontSize: 12.5, color: colors.ink }}>
          {formatTime(position)} / {formatTime(duration)}
        </AppText>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <PressableScale
          scaleTo={0.92}
          onPress={() => skipBy(-15)}
          accessibilityRole="button"
          accessibilityLabel="-15s"
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: colors.surface2,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <RotateCcw size={14} color={colors.ink} strokeWidth={2.1} />
        </PressableScale>

        <PressableScale
          scaleTo={0.94}
          onPress={toggle}
          accessibilityRole="button"
          accessibilityLabel={status.playing ? 'Pause' : 'Play'}
          style={{
            width: 36,
            height: 36,
            backgroundColor: colors.accent,
            borderRadius: 18,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {status.playing ? (
            <Pause size={15} color="#FFFFFF" fill="#FFFFFF" />
          ) : (
            <Play size={15} color="#FFFFFF" fill="#FFFFFF" style={{ marginLeft: 1.5 }} />
          )}
        </PressableScale>

        <PressableScale
          scaleTo={0.92}
          onPress={() => skipBy(15)}
          accessibilityRole="button"
          accessibilityLabel="+15s"
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: colors.surface2,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <RotateCw size={14} color={colors.ink} strokeWidth={2.1} />
        </PressableScale>
      </View>
    </View>
  );
}
