
import React from 'react';

export type PartnerRole = 'Marketer' | 'Designer' | 'Operations';

export interface Partner {
  id: string;
  role: PartnerRole;
  courses: boolean;
}

export interface PricingConfig {
  storeType: 'standard' | '3d';
  customDomain: boolean;
  domainName: string;
  needDesigns: boolean;
  designCount: number;
  strategyPlan: boolean;
  production: boolean;
  supportTeam: boolean;
  courses: boolean;
  partners: Partner[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  cta: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
}
