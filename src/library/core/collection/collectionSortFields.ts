import type { LocalSongFolderSortField } from '../../../utils/localSongSorting';
import type { CollectionTracksSortField } from '../../../types/onlineMusic';

// src/library/core/collection/collectionSortFields.ts
// The sort options each collection kind offers; online fields are provider hints, not local reorders.

export const LOCAL_TRACK_SORT_FIELDS: readonly LocalSongFolderSortField[] = ['fileName', 'fileLastModified', 'albumTrack'];
export const ONLINE_TRACK_SORT_FIELDS: readonly CollectionTracksSortField[] = ['dateAdded', 'title'];
