export type ContactCategory = 'Work' | 'Personal' | 'Family';

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  category: ContactCategory;
}


