// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export type ListType = 'watchlist' | 'redlist';

export interface WatchlistEntry {
  instrument: string;
  listType: ListType;
  sortOrder: number;
}
