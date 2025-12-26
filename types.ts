
export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface SearchResult {
  text: string;
  sources: GroundingChunk[];
}

export interface MedicineSearchState {
  loading: boolean;
  result: SearchResult | null;
  error: string | null;
  query: string;
}
