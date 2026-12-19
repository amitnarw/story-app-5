import { Redirect, useLocalSearchParams } from 'expo-router';

/**
 * Intermediate intro screen removed — redirect directly to the full story reader.
 */
export default function StoryRedirectScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  if (!slug) {
    return <Redirect href="/(tabs)/home" />;
  }
  return <Redirect href={{ pathname: '/reader/[slug]', params: { slug } }} />;
}
