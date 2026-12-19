import { create } from 'zustand';

export type TabIndex = 0 | 1 | 2;

export type CardRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type ExpandedStory = {
  slug: string;
  rect: CardRect;
};

type UIState = {
  activeTab: TabIndex;
  setActiveTab: (tab: TabIndex) => void;
  /** Increments whenever something asks the pager to go back to Home. */
  homeRequestId: number;
  requestHome: () => void;
  /** In-place card-to-details expansion state. */
  expandedStory: ExpandedStory | null;
  openExpandedStory: (slug: string, rect: CardRect) => void;
  setExpandedSlug: (slug: string) => void;
  closeExpandedStory: () => void;
  /** Increments whenever a natural break asks for an interstitial. */
  interstitialRequestId: number;
  /** Last request id the Home pager already acted on. */
  interstitialHandledId: number;
  requestInterstitial: () => void;
  markInterstitialHandled: (id: number) => void;
};

export const useUIStore = create<UIState>((set) => ({
  activeTab: 0,
  setActiveTab: (tab: TabIndex) => set({ activeTab: tab }),
  homeRequestId: 0,
  requestHome: () =>
    set((state) => ({
      activeTab: 0,
      homeRequestId: state.homeRequestId + 1,
    })),
  expandedStory: null,
  openExpandedStory: (slug, rect) => set({ expandedStory: { slug, rect } }),
  setExpandedSlug: (slug) =>
    set((state) =>
      state.expandedStory ? { expandedStory: { ...state.expandedStory, slug } } : state,
    ),
  closeExpandedStory: () => set({ expandedStory: null }),
  interstitialRequestId: 0,
  interstitialHandledId: 0,
  requestInterstitial: () =>
    set((state) => ({
      interstitialRequestId: state.interstitialRequestId + 1,
    })),
  markInterstitialHandled: (id: number) => set({ interstitialHandledId: id }),
}));
