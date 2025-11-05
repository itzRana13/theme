"use client"

import { useState, useEffect } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { AccentColorPicker } from "@/components/accent-color-picker"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ApiResponse {
  message: string
  timestamp: string
  data?: any
}

export default function ApiDemo() {
  const [response, setResponse] = useState<ApiResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchApiData = async () => {
    setLoading(true)
    setError(null)
    try {
      // For local development, use http://localhost:5000
      // For production, replace with your deployed backend URL
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
      const res = await fetch(`${apiUrl}/demo`)
      if (!res.ok) throw new Error("Failed to fetch")
      const data = await res.json()
      setResponse(data)
    } catch (err) {
      setError("Failed to connect to backend API. Make sure the Express server is running on port 5000.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Optionally fetch on mount
    // fetchApiData()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <a href="/">← Back</a>
            </Button>
            <h1 className="text-2xl font-bold">API Demo</h1>
          </div>
          <div className="flex items-center gap-2">
            <AccentColorPicker />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Backend API Integration</CardTitle>
              <CardDescription>
                Test the connection to the Express backend server
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button onClick={fetchApiData} disabled={loading}>
                {loading ? "Loading..." : "Fetch from API"}
              </Button>

              {error && (
                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                  <p className="text-sm text-destructive">{error}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    To run the backend server, use: <code className="bg-muted px-1 py-0.5 rounded">npm run server</code>
                  </p>
                </div>
              )}

              {response && (
                <Card className="mt-4">
                  <CardHeader>
                    <CardTitle>API Response</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="text-xs bg-muted p-4 rounded-lg overflow-auto">
                      {JSON.stringify(response, null, 2)}
                    </pre>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>API Endpoints</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <p className="font-mono text-sm">GET /api/demo</p>
                <p className="text-xs text-muted-foreground">Test endpoint</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-sm">GET /api/users</p>
                <p className="text-xs text-muted-foreground">Get all users</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-sm">POST /api/users</p>
                <p className="text-xs text-muted-foreground">Create a new user</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

