// Database seed script
// Run this to populate the database with sample data
// Usage: npx ts-node scripts/seed-database.ts

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc } from 'firebase/firestore';
import { COLLECTIONS } from '../lib/database/schema';

// Initialize Firebase (use your config)
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seedDatabase() {
  console.log('Starting database seed...');

  // Seed FAQs
  const faqs = [
    {
      id: 'faq1',
      question: 'How accurate are the generated floor plans?',
      answer: 'Our AI-powered system generates highly accurate floor plans based on your specifications. However, we recommend consulting with a professional architect for final construction plans.',
      category: 'general',
      order: 1,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'faq2',
      question: 'Can I edit the generated plans?',
      answer: 'Yes, you can regenerate plans with different parameters. For advanced editing, you can download the AutoCAD files and modify them in CAD software.',
      category: 'general',
      order: 2,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'faq3',
      question: 'What file formats are available for download?',
      answer: 'You can download plans in PNG, PDF, DWG, DXF, OBJ, GLTF, and FBX formats.',
      category: 'downloads',
      order: 3,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  for (const faq of faqs) {
    await setDoc(doc(db, COLLECTIONS.FAQS, faq.id), faq);
    console.log(`Seeded FAQ: ${faq.question}`);
  }

  // Seed Testimonials
  const testimonials = [
    {
      id: 'test1',
      name: 'John Smith',
      role: 'Architect',
      content: 'This tool has revolutionized how I create floor plans. The 3D models are incredibly detailed and accurate.',
      rating: 5,
      isApproved: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'test2',
      name: 'Sarah Johnson',
      role: 'Homeowner',
      content: 'I was able to visualize my dream home before construction. The elevations helped me make better decisions.',
      rating: 5,
      isApproved: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'test3',
      name: 'Michael Chen',
      role: 'Contractor',
      content: 'The AutoCAD export feature is a game-changer. It saves me hours of manual work.',
      rating: 5,
      isApproved: true,
      createdAt: new Date().toISOString(),
    },
  ];

  for (const testimonial of testimonials) {
    await setDoc(doc(db, COLLECTIONS.TESTIMONIALS, testimonial.id), testimonial);
    console.log(`Seeded Testimonial: ${testimonial.name}`);
  }

  // Seed Templates
  const templates = [
    {
      id: 'template1',
      name: 'Modern 3BHK Villa',
      description: 'A modern 3-bedroom villa with open floor plan',
      category: 'villa',
      formData: {
        plotSize: 2000,
        unit: 'sqft' as const,
        floors: 2,
        bedrooms: 3,
        bathrooms: 3,
        kitchen: true,
        livingRoom: true,
        dining: true,
        study: false,
        utility: true,
        ceilingHeight: 10,
        roofType: 'flat' as const,
        style: 'modern' as const,
        orientation: 'north' as const,
        specialFeatures: ['Balcony', 'Terrace', 'Garden'],
      },
      previewImage: '/templates/modern-3bhk.jpg',
      isPremium: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'template2',
      name: 'Luxury 4BHK Mansion',
      description: 'A luxurious 4-bedroom mansion with premium features',
      category: 'mansion',
      formData: {
        plotSize: 5000,
        unit: 'sqft' as const,
        floors: 3,
        bedrooms: 4,
        bathrooms: 5,
        kitchen: true,
        livingRoom: true,
        dining: true,
        study: true,
        utility: true,
        ceilingHeight: 12,
        roofType: 'gable' as const,
        style: 'luxury' as const,
        orientation: 'south' as const,
        specialFeatures: ['Balcony', 'Terrace', 'Garden', 'Pool', 'Garage'],
      },
      previewImage: '/templates/luxury-4bhk.jpg',
      isPremium: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  for (const template of templates) {
    await setDoc(doc(db, COLLECTIONS.TEMPLATES, template.id), template);
    console.log(`Seeded Template: ${template.name}`);
  }

  console.log('Database seed completed!');
}

seedDatabase().catch(console.error);

