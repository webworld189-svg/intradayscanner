export default function AboutPage() {
  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">About Us</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-600 mb-6">
            We are a team of architects, designers, and developers passionate about making
            professional house planning accessible to everyone.
          </p>
          <p className="text-gray-700 mb-4">
            Our mission is to empower homeowners, architects, and contractors with powerful
            tools to visualize and plan their dream homes. With advanced AI technology, we
            generate high-quality 2D floor plans, 3D models, and elevations in minutes.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Features</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>AI-powered floor plan generation</li>
            <li>Interactive 3D models with realistic textures</li>
            <li>Professional elevation views</li>
            <li>AutoCAD/DWG export for construction</li>
            <li>Precise dimension calculations</li>
            <li>Multiple architectural styles</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

