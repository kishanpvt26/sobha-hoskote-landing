export interface Lead {
  id?: string;
  name: string;
  phone: string;
  email?: string;
  budget?: string;
  configuration?: string;
  buyingTimeline?: string;
  utm_source?: string;
  utm_campaign?: string;
  utm_medium?: string;
  utm_term?: string;
  gclid?: string;
  ip?: string;
  createdAt?: string;
  type?: 'lead' | 'book-visit' | 'download-brochure' | 'download-floorplan';
}

export interface LeadFormData {
  name: string;
  phone: string;
  email?: string;
  budget?: string;
  configuration?: string;
  buyingTimeline?: string;
}

export interface Amenity {
  id: number;
  name: string;
  icon: string;
  description: string;
}

export interface ProjectHighlight {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface FloorPlan {
  id: number;
  type: string;
  area: string;
  bedrooms: number;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  title: string;
  content: string;
  avatar: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}
