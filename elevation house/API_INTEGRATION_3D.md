# 🔌 3D Model API Integration Guide

## 📍 File Location

**File:** `lib/api/placeholders.ts`  
**Function:** `API_3D_MODEL_GENERATOR` (Line 47-69)

---

## 🔄 Current Placeholder Code:

```typescript
export async function API_3D_MODEL_GENERATOR(
  input: FloorPlanInput,
  furnitureStyle?: string
): Promise<{ 
  modelUrl: string; 
  format: 'obj' | 'fbx' | 'gltf';
  previewImages: string[];
}> {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        modelUrl: '/api/placeholder-3d.gltf',
        format: 'gltf',
        previewImages: [
          '/api/placeholder-3d-1.png',
          '/api/placeholder-3d-2.png',
          '/api/placeholder-3d-3.png',
        ],
      });
    }, 3000);
  });
}
```

---

## ✅ Replace With Real API:

```typescript
export async function API_3D_MODEL_GENERATOR(
  input: FloorPlanInput,
  furnitureStyle?: string
): Promise<{ 
  modelUrl: string; 
  format: 'obj' | 'fbx' | 'gltf';
  previewImages: string[];
}> {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/3d-model`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...input,
        furnitureStyle,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      modelUrl: data.modelUrl,        // URL to GLTF/OBJ/FBX file
      format: data.format || 'gltf',  // 'obj' | 'fbx' | 'gltf'
      previewImages: data.previewImages || [], // Array of image URLs
    };
  } catch (error) {
    console.error('3D Model API Error:', error);
    throw error;
  }
}
```

---

## 📤 API Request Format:

**Endpoint:** `POST /api/3d-model`

**Request Body:**
```json
{
  "plotSize": 2000,
  "unit": "sqft",
  "floors": 2,
  "bedrooms": 3,
  "bathrooms": 2,
  "rooms": [
    { "type": "bedroom", "length": 12, "width": 10 }
  ],
  "ceilingHeight": 10,
  "roofType": "flat",
  "style": "modern",
  "orientation": "north",
  "specialFeatures": ["Balcony", "Terrace"],
  "customNotes": "Custom requirements",
  "furnitureStyle": "Modern"
}
```

---

## 📥 API Response Format:

**Expected Response:**
```json
{
  "modelUrl": "https://storage.example.com/models/house-123.gltf",
  "format": "gltf",
  "previewImages": [
    "https://storage.example.com/previews/house-123-angle1.png",
    "https://storage.example.com/previews/house-123-angle2.png",
    "https://storage.example.com/previews/house-123-angle3.png"
  ]
}
```

---

## 🔄 How It Works:

1. **User fills form** → Form data collected
2. **User clicks "3D Model" tab** → `Model3D` component loads
3. **Component calls API** → `API_3D_MODEL_GENERATOR(formData)`
4. **Backend processes** → Generates 3D model (2-5 minutes)
5. **API returns** → Model URL + preview images
6. **Frontend displays** → 3D viewer में model load होता है
7. **User can download** → GLTF/OBJ/FBX file

---

## 🎯 Environment Variable:

`.env.local` में add करें:
```env
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com
```

---

## ✅ Testing:

1. Form submit करें
2. "3D Model" tab click करें
3. Loading देखें
4. Real 3D model generate होगा
5. Download button से file download करें

---

**Backend API ready होने पर सिर्फ `lib/api/placeholders.ts` में replace करें!** 🚀

