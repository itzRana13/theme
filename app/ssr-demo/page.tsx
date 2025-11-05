import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// This is a Server Component demonstrating SSR
export default async function SSRDemo() {
  // Server-side data fetching (SSR)
  const serverTime = new Date().toLocaleString()
  const serverDate = new Date().toISOString()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Server-Side Rendering Demo</h1>
          <p className="text-muted-foreground">
            This page was rendered on the server at build time and request time
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>SSR Information</CardTitle>
            <CardDescription>
              Data rendered on the server
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">Server Render Time:</p>
              <p className="text-muted-foreground">{serverTime}</p>
            </div>
            <div>
              <p className="text-sm font-medium">ISO Timestamp:</p>
              <p className="text-muted-foreground">{serverDate}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Node.js Environment:</p>
              <p className="text-muted-foreground">{process.env.NODE_ENV || "development"}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>How SSR Works</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>This page is a Server Component (no "use client" directive)</li>
              <li>Rendered on the server before sending to the client</li>
              <li>Server-side data like timestamps are computed on the server</li>
              <li>Improves SEO and initial page load performance</li>
              <li>Reduces client-side JavaScript bundle size</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


