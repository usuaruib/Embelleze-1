
export interface Course {
  id: string;
  title: string;
  modules: string[];
  gradient: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export interface Differential {
  id: number;
  icon: string;
  title: string;
  description: string;
}
