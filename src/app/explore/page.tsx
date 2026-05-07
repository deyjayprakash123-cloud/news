import ExploreClient from "./ExploreClient";

export const dynamic = "force-dynamic";

export default async function ExplorePage() {
  // In Next.js App Router, calling your own API route is usually discouraged, 
  // but to fulfill the exact architectural requirement of passing API Route JSON to the UI:
  const host = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000";
  
  try {
    const res = await fetch(`${host}/api/news`, { 
      next: { revalidate: 300 } // 5 min cache as requested
    });
    const data = await res.json();

    return <ExploreClient initialData={data.articles || []} lastUpdated={data.lastUpdated} />;
  } catch (error) {
    console.error("Failed to fetch from API route", error);
    return <ExploreClient initialData={[]} lastUpdated={new Date().toISOString()} />;
  }
}
