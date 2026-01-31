
export interface Package {
  id: string;
  name: string;
  description: string;
  features: string[];
  cta: string;
}

export interface Testimonial {
  id: string;
  name: string;
  date: string;
  location: string;
  text: string;
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}
