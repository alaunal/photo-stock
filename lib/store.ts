import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface MediaItem {
  id: number
  webformatURL: string
  largeImageURL: string
  fullHDURL?: string
  videoURL?: string
  tags: string
  user: string
  views: number
  downloads: number
  likes: number
  type: "photo" | "illustration" | "vector" | "video"
  category: string
}

interface CollectionStore {
  collection: MediaItem[]
  addToCollection: (item: MediaItem) => void
  removeFromCollection: (id: number) => void
  isInCollection: (id: number) => boolean
}

export const useCollectionStore = create<CollectionStore>()(
  persist(
    (set, get) => ({
      collection: [],
      addToCollection: (item) =>
        set((state) => ({
          collection: state.collection.some((i) => i.id === item.id) ? state.collection : [...state.collection, item],
        })),
      removeFromCollection: (id) =>
        set((state) => ({
          collection: state.collection.filter((item) => item.id !== id),
        })),
      isInCollection: (id) => get().collection.some((item) => item.id === id),
    }),
    {
      name: "pixagallery-collection",
    },
  ),
)
