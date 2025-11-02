
export interface WebSource {
  uri: string;
  title: string;
}

export interface GroundingChunk {
  web: WebSource;
}

export interface SearchResult {
  text: string;
  sources: GroundingChunk[];
}
