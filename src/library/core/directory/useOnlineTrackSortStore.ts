import { create } from 'zustand';
import type { CollectionTracksSortField } from '../../../types/onlineMusic';
import { readStoredString, setStoredString } from '../../../stores/storagePrimitives';

// src/library/core/directory/useOnlineTrackSortStore.ts
// 支持上游排序的在线集合（如资料库全部歌曲）的排序选择；与本地文件夹排序分开存，互不影响。

const ONLINE_TRACK_SORT_FIELD_STORAGE_KEY = 'online_track_sort_field';

const readField = (): CollectionTracksSortField => {
    return readStoredString(ONLINE_TRACK_SORT_FIELD_STORAGE_KEY) === 'title' ? 'title' : 'dateAdded';
};

type OnlineTrackSortState = {
    field: CollectionTracksSortField;
    setField: (field: CollectionTracksSortField) => void;
};

export const useOnlineTrackSortStore = create<OnlineTrackSortState>(set => ({
    field: readField(),
    setField: (field) => {
        setStoredString(ONLINE_TRACK_SORT_FIELD_STORAGE_KEY, field);
        set({ field });
    },
}));
