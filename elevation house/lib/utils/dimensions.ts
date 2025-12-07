import { HousePlanFormData } from './validation';

export interface RoomDimension {
  type: string;
  length: number;
  width: number;
  area: number;
}

export interface DimensionsSummary {
  rooms: RoomDimension[];
  totalArea: number;
  perFloorArea: number;
  totalFloors: number;
}

export function calculateDimensions(data: HousePlanFormData): DimensionsSummary {
  const rooms: RoomDimension[] = [];
  
  // Add bedrooms
  for (let i = 0; i < data.bedrooms; i++) {
    const room = data.rooms?.find(r => r.type === `bedroom-${i + 1}`) || {
      type: `Bedroom ${i + 1}`,
      length: 12,
      width: 10,
    };
    rooms.push({
      type: room.type,
      length: room.length,
      width: room.width,
      area: room.length * room.width,
    });
  }

  // Add bathrooms
  for (let i = 0; i < data.bathrooms; i++) {
    const room = data.rooms?.find(r => r.type === `bathroom-${i + 1}`) || {
      type: `Bathroom ${i + 1}`,
      length: 8,
      width: 6,
    };
    rooms.push({
      type: room.type,
      length: room.length,
      width: room.width,
      area: room.length * room.width,
    });
  }

  // Add other rooms
  if (data.kitchen) {
    const room = data.rooms?.find(r => r.type === 'kitchen') || {
      type: 'Kitchen',
      length: 12,
      width: 10,
    };
    rooms.push({
      type: room.type,
      length: room.length,
      width: room.width,
      area: room.length * room.width,
    });
  }

  if (data.livingRoom) {
    const room = data.rooms?.find(r => r.type === 'living') || {
      type: 'Living Room',
      length: 20,
      width: 15,
    };
    rooms.push({
      type: room.type,
      length: room.length,
      width: room.width,
      area: room.length * room.width,
    });
  }

  if (data.dining) {
    const room = data.rooms?.find(r => r.type === 'dining') || {
      type: 'Dining Room',
      length: 14,
      width: 12,
    };
    rooms.push({
      type: room.type,
      length: room.length,
      width: room.width,
      area: room.length * room.width,
    });
  }

  if (data.study) {
    const room = data.rooms?.find(r => r.type === 'study') || {
      type: 'Study Room',
      length: 10,
      width: 8,
    };
    rooms.push({
      type: room.type,
      length: room.length,
      width: room.width,
      area: room.length * room.width,
    });
  }

  if (data.utility) {
    const room = data.rooms?.find(r => r.type === 'utility') || {
      type: 'Utility Room',
      length: 8,
      width: 6,
    };
    rooms.push({
      type: room.type,
      length: room.length,
      width: room.width,
      area: room.length * room.width,
    });
  }

  const totalArea = rooms.reduce((sum, room) => sum + room.area, 0);
  const perFloorArea = totalArea / data.floors;

  return {
    rooms,
    totalArea,
    perFloorArea,
    totalFloors: data.floors,
  };
}

