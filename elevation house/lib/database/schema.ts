// Firestore Database Schema
// This file defines the structure of all collections in Firestore

export interface User {
  uid: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  subscription?: {
    plan: 'free' | 'premium' | 'professional';
    status: 'active' | 'cancelled' | 'expired';
    startDate: string;
    endDate?: string;
    paymentMethod?: 'stripe' | 'razorpay' | 'paypal';
  };
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  formData: {
    plotSize: number;
    unit: 'sqft' | 'sqm';
    floors: number;
    bedrooms: number;
    bathrooms: number;
    kitchen: boolean;
    livingRoom: boolean;
    dining: boolean;
    study: boolean;
    utility: boolean;
    rooms?: Array<{
      type: string;
      length: number;
      width: number;
    }>;
    ceilingHeight: number;
    roofType: 'flat' | 'sloped' | 'gable';
    style: 'modern' | 'luxury' | 'minimal' | 'traditional';
    furnitureStyle?: string;
    orientation: 'north' | 'south' | 'east' | 'west';
    specialFeatures: string[];
    customNotes?: string;
  };
  generatedFiles?: {
    floorPlan2D?: {
      imageUrl: string;
      pdfUrl: string;
      generatedAt: string;
    };
    model3D?: {
      modelUrl: string;
      format: 'obj' | 'fbx' | 'gltf';
      previewImages: string[];
      generatedAt: string;
    };
    elevations?: {
      front: string;
      back: string;
      left: string;
      right: string;
      pdf?: string;
      generatedAt: string;
    };
    autocad?: {
      dwgUrl: string;
      dxfUrl: string;
      generatedAt: string;
    };
  };
  dimensions?: {
    rooms: Array<{
      type: string;
      length: number;
      width: number;
      area: number;
    }>;
    totalArea: number;
    perFloorArea: number;
    totalFloors: number;
  };
  isFavorite?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  plan: 'premium' | 'professional';
  period: 'monthly' | 'yearly';
  paymentMethod: 'stripe' | 'razorpay' | 'paypal';
  transactionId: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  createdAt: string;
  completedAt?: string;
}

export interface Download {
  id: string;
  userId: string;
  projectId: string;
  fileType: 'png' | 'pdf' | 'dwg' | 'dxf' | 'obj' | 'fbx' | 'gltf';
  fileName: string;
  fileUrl: string;
  downloadedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  createdAt: string;
  repliedAt?: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  isActive: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  imageUrl?: string;
  isApproved: boolean;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: string;
  imageUrl?: string;
  tags: string[];
  isPublished: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  formData: Project['formData'];
  previewImage: string;
  isPremium: boolean;
  createdAt: string;
  updatedAt: string;
}

// Collection names
export const COLLECTIONS = {
  USERS: 'users',
  PROJECTS: 'projects',
  PAYMENTS: 'payments',
  DOWNLOADS: 'downloads',
  CONTACT_MESSAGES: 'contactMessages',
  NEWSLETTER_SUBSCRIBERS: 'newsletterSubscribers',
  TESTIMONIALS: 'testimonials',
  BLOG_POSTS: 'blogPosts',
  FAQS: 'faqs',
  TEMPLATES: 'templates',
} as const;

