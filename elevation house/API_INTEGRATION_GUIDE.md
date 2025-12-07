# 🔌 API Integration Guide

## 📍 API Placeholders Location

**File:** `lib/api/placeholders.ts`

सभी API placeholders इस file में हैं। Backend ready होने पर यहाँ replace करें।

---

## 🔄 APIs to Replace

### 1. **API_2D_FLOORPLAN_GENERATOR**
**Location:** `lib/api/placeholders.ts` (Line 29-41)

**Current (Placeholder):**
```typescript
export async function API_2D_FLOORPLAN_GENERATOR(
  input: FloorPlanInput
): Promise<{ imageUrl: string; pdfUrl: string }> {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        imageUrl: '/api/placeholder-2d.png',
        pdfUrl: '/api/placeholder-2d.pdf',
      });
    }, 2000);
  });
}
```

**Replace with:**
```typescript
export async function API_2D_FLOORPLAN_GENERATOR(
  input: FloorPlanInput
): Promise<{ imageUrl: string; pdfUrl: string }> {
  const response = await fetch('YOUR_BACKEND_URL/api/2d-floorplan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  return response.json();
}
```

---

### 2. **API_3D_MODEL_GENERATOR**
**Location:** `lib/api/placeholders.ts` (Line 47-69)

**Current (Placeholder):**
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
  // ... placeholder code
}
```

**Replace with:**
```typescript
export async function API_3D_MODEL_GENERATOR(
  input: FloorPlanInput,
  furnitureStyle?: string
): Promise<{ 
  modelUrl: string; 
  format: 'obj' | 'fbx' | 'gltf';
  previewImages: string[];
}> {
  const response = await fetch('YOUR_BACKEND_URL/api/3d-model', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...input, furnitureStyle }),
  });
  return response.json();
}
```

---

### 3. **API_3D_ELEVATION_GENERATOR**
**Location:** `lib/api/placeholders.ts` (Line 75-96)

**Current (Placeholder):**
```typescript
export async function API_3D_ELEVATION_GENERATOR(
  input: FloorPlanInput
): Promise<{
  front: string;
  back: string;
  left: string;
  right: string;
  pdf?: string;
}> {
  // TODO: Replace with actual API call
  // ... placeholder code
}
```

**Replace with:**
```typescript
export async function API_3D_ELEVATION_GENERATOR(
  input: FloorPlanInput
): Promise<{
  front: string;
  back: string;
  left: string;
  right: string;
  pdf?: string;
}> {
  const response = await fetch('YOUR_BACKEND_URL/api/3d-elevation', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  return response.json();
}
```

---

### 4. **API_AUTOCAD_EXPORT**
**Location:** `lib/api/placeholders.ts` (Line 102-117)

**Current (Placeholder):**
```typescript
export async function API_AUTOCAD_EXPORT(
  input: FloorPlanInput
): Promise<{
  dwgUrl: string;
  dxfUrl: string;
}> {
  // TODO: Replace with actual API call
  // ... placeholder code
}
```

**Replace with:**
```typescript
export async function API_AUTOCAD_EXPORT(
  input: FloorPlanInput
): Promise<{
  dwgUrl: string;
  dxfUrl: string;
}> {
  const response = await fetch('YOUR_BACKEND_URL/api/autocad-export', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  return response.json();
}
```

---

### 5. **API_PAYMENT_GATEWAY**
**Location:** `lib/api/placeholders.ts` (Line 123-144)

**Current (Placeholder):**
```typescript
export async function API_PAYMENT_GATEWAY(
  amount: number,
  currency: string,
  paymentMethod: 'stripe' | 'razorpay' | 'paypal',
  metadata?: Record<string, any>
): Promise<{
  success: boolean;
  transactionId?: string;
  paymentUrl?: string;
  error?: string;
}> {
  // TODO: Replace with actual payment gateway integration
  // ... placeholder code
}
```

**Replace with:**
```typescript
export async function API_PAYMENT_GATEWAY(
  amount: number,
  currency: string,
  paymentMethod: 'stripe' | 'razorpay' | 'paypal',
  metadata?: Record<string, any>
): Promise<{
  success: boolean;
  transactionId?: string;
  paymentUrl?: string;
  error?: string;
}> {
  const response = await fetch('YOUR_BACKEND_URL/api/payment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount, currency, paymentMethod, metadata }),
  });
  return response.json();
}
```

---

## 📝 Where APIs are Used

### Components Using APIs:

1. **FloorPlan2D.tsx** → `API_2D_FLOORPLAN_GENERATOR`
2. **Model3D.tsx** → `API_3D_MODEL_GENERATOR`
3. **Elevations3D.tsx** → `API_3D_ELEVATION_GENERATOR`
4. **DimensionsSummary.tsx** → `API_AUTOCAD_EXPORT`
5. **pricing/page.tsx** → `API_PAYMENT_GATEWAY`

---

## 🔧 Environment Variables

Backend URL के लिए `.env.local` में add करें:

```env
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com
```

फिर use करें:
```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
```

---

## ✅ Integration Steps

1. **Backend APIs ready होने पर:**
   - `lib/api/placeholders.ts` file open करें
   - हर function में `TODO` comment replace करें
   - Actual API calls add करें

2. **Environment variables add करें:**
   - `.env.local` में backend URL add करें

3. **Test करें:**
   - हर API को test करें
   - Error handling check करें

---

## 📌 Important Notes

- ✅ **All placeholders are ready** - बस replace करना है
- ✅ **TypeScript types already defined** - Type safety maintained
- ✅ **Error handling structure ready** - Try-catch blocks add करें
- ✅ **All components already using these functions** - No component changes needed

---

**Backend ready होने पर सिर्फ `lib/api/placeholders.ts` file में APIs replace करें!** 🚀

