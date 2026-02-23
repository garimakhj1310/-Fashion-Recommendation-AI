export type Occasion = {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
};

export type Recommendation = {
  title: string;
  description: string;
  items: {
    category: string;
    suggestion: string;
    reasoning: string;
  }[];
  styleTips: string[];
  colorPalette: string[];
  imageUrl?: string;
};
