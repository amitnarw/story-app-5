import { router, useLocalSearchParams } from 'expo-router';

import { StoryReaderView } from '@/components/stories/StoryReaderView';

/**
 * Direct route wrapper for `/reader/[slug]`.
 */
export default function StoryReaderScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/home');
    }
  };

  return (
    <StoryReaderView
      slug={slug ?? ''}
      onClose={goBack}
      onSelectNext={(nextSlug) =>
        router.replace({ pathname: '/reader/[slug]', params: { slug: nextSlug } })
      }
    />
  );
}
