export interface User {
  id: string;
  username: string;
  password: string;
  email: string;
  role: 'user' | 'chef';
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  enabled: boolean;
}
