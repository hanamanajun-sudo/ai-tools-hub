export type WorkUpdate = {
  /** YYYY-MM-DD, 일자를 모르면 YYYY-MM */
  date: string;
  version?: string;
  title: string;
  items: string[];
};

export type WorkPage = {
  id: string;
  title: string;
  description: string;
  intro: string[];
  features: { title: string; body: string }[];
  screenshots: { src: string; alt: string; width: number; height: number }[];
  relatedPosts: string[];
  updates: WorkUpdate[];
};
