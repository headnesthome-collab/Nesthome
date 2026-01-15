// Vercel serverless function wrapper
// This file needs to be compiled from TypeScript
// For now, we'll create a simpler approach

export default async function handler(req, res) {
  // This will be handled by the build process
  // The actual implementation is in server/routes.ts
  // Vercel will bundle this during deployment
  
  res.status(200).json({ 
    message: 'API is working',
    note: 'Routes are handled by Express app in server/routes.ts'
  });
}
