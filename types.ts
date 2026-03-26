
export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
}

export interface ContentItem {
  id: string;
  title: string;
  icon: string;
  description: string;
}

export interface Device {
  name: string;
  icon: string;
}
