import { z } from 'zod';

export const housePlanSchema = z.object({
  plotSize: z.number().min(100, 'Plot size must be at least 100 sq.ft').max(100000, 'Plot size must be less than 100,000 sq.ft'),
  unit: z.enum(['sqft', 'sqm']),
  floors: z.number().min(1).max(10),
  bedrooms: z.number().min(1).max(20),
  bathrooms: z.number().min(1).max(20),
  kitchen: z.boolean(),
  livingRoom: z.boolean(),
  dining: z.boolean(),
  study: z.boolean(),
  utility: z.boolean(),
  rooms: z.array(z.object({
    type: z.string(),
    length: z.number().min(1).max(100),
    width: z.number().min(1).max(100),
  })).optional(),
  ceilingHeight: z.number().min(8).max(20),
  roofType: z.enum(['flat', 'sloped', 'gable']),
  style: z.enum(['modern', 'luxury', 'minimal', 'traditional']),
  furnitureStyle: z.string().optional(),
  orientation: z.enum(['north', 'south', 'east', 'west']),
  specialFeatures: z.array(z.string()),
  customNotes: z.string().max(1000).optional(),
});

export type HousePlanFormData = z.infer<typeof housePlanSchema>;

