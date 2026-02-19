export interface MarketPrice {
    market: string;
    state: string;
    min_price: number;
    max_price: number;
    avg_price: number;
    idx: number; // for unique keys if needed
    updated: string;
    distance?: number; // mock distance in km
}

export interface MarketResponse {
    crop: string;
    markets: MarketPrice[];
}

export type SortOption = "highest" | "lowest" | "nearest";
