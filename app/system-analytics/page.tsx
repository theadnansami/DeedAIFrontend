import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import {
  BarChart3,
  TrendingUp,
  Shield,
  CheckCircle,
  Activity,
  Users,
  FileText,
  ArrowRight,
  Database,
  Zap,
  Globe,
} from "lucide-react"
import { m } from "framer-motion"




export const metrics = [
  {
    title: "Documents Processed",
    value: documentprocessed,
    icon: FileText,
  },
  {
    title: "Fraud Cases Detected",
    value: fraudDetected,
    icon: Shield,
  },
  {
    title: "Disputes Prevented",
    value: dispCount,
    icon: CheckCircle,
  },
  {
    title: "System Uptime",
    value: systemUptime + "%",
    icon: Activity,
    progress: systemUptime,
  },
  {
    title: "Verification Success Rate",
    value: varificationRate + "%",
    icon: CheckCircle,
    progress: varificationRate,
  },
]

const chartData = [
  { month: "Jan", processed: 980, fraud: 12, disputes: 8 },
  { month: "Feb", processed: 1120, fraud: 8, disputes: 6 },
  { month: "Mar", processed: 1340, fraud: 15, disputes: 12 },
  { month: "Apr", processed: 1180, fraud: 6, disputes: 4 },
  { month: "May", processed: 1450, fraud: 9, disputes: 7 },
  { month: "Jun", processed: 1680, fraud: 3, disputes: 2 },
]

export default function SystemAnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-background via-card to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">System Analytics</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Real-time insights and performance metrics for transparent governance and data-driven decision making
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="secondary" className="px-3 py-1">
                <BarChart3 className="w-4 h-4 mr-2" />
                Real-time Data
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                <Database className="w-4 h-4 mr-2" />
                Comprehensive Metrics
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                <Globe className="w-4 h-4 mr-2" />
                Transparent Reporting
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8 text-center">
            Key Performance Indicators
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {metrics.map((metric) => {
              const Icon = metric.icon
              return (
                <Card key={metric.title} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
                      <Icon className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground mb-1">{metric.value}</div>
                    {metric.progress && <Progress value={parseFloat(metric.progress)} className="mt-3" />}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8 text-center">
            Performance Trends
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Processing Volume Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Document Processing Volume</CardTitle>
                <CardDescription>Monthly document processing trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end justify-between gap-2 p-4">
                  {chartData.map((data, index) => (
                    <div key={data.month} className="flex flex-col items-center gap-2">
                      <div
                        className="bg-primary rounded-t-sm w-8 transition-all hover:bg-primary/80"
                        style={{ height: `${(data.processed / 1680) * 200}px` }}
                      />
                      <span className="text-xs text-muted-foreground">{data.month}</span>
                    </div>
                  ))}
                </div>
                <div className="text-center text-sm text-muted-foreground mt-4">
                  Documents processed per month (in thousands)
                </div>
              </CardContent>
            </Card>

            {/* Security Metrics Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Security & Fraud Detection</CardTitle>
                <CardDescription>Fraud detection and dispute prevention metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Fraud Detection Rate</span>
                    <span className="text-sm text-muted-foreground">{frauddetectionRate}</span>
                  </div>
                  <Progress value={parseFloat(frauddetectionRate)} className="h-2" />

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Dispute Prevention</span>
                    <span className="text-sm text-muted-foreground">{disputePreventionRate}</span>
                  </div>
                  <Progress value={parseFloat(disputePreventionRate)} className="h-2" />

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">System Security Score</span>
                    <span className="text-sm text-muted-foreground">{systemSecurityScore}</span>
                  </div>
                  <Progress value={parseFloat(systemSecurityScore)} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Data Sources */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8 text-center">
            Data Sources & Methodology
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <Database className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="font-heading">Real-time Processing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  All metrics are updated in real-time from our distributed processing network, ensuring accurate and
                  current performance data.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-accent-foreground" />
                </div>
                <CardTitle className="font-heading">Privacy-Preserving</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  All analytics are generated using privacy-preserving techniques, ensuring citizen data remains
                  protected while providing valuable insights.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-chart-2 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="font-heading">Comprehensive Coverage</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Analytics cover all aspects of the land governance platform, from document processing to user
                  engagement and system performance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Transparent Governance Through Data
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Our comprehensive analytics ensure complete transparency in land governance operations, enabling
              data-driven decisions and continuous improvement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/core-ai-services">
                <Button size="lg" className="px-6 py-3">
                  <Zap className="mr-2 w-5 h-5" />
                  Explore AI Services
                </Button>
              </Link>
              <Link href="/additional-services">
                <Button size="lg" variant="outline" className="px-6 py-3 bg-transparent">
                  Additional Services
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
