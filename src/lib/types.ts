export interface CardItem {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  url: string;
}

export interface ApiResponse {
  count: number;
  results: Array<{
    name: string;
    url: string;
  }>;
}
