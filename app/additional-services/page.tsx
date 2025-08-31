import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Calculator, Users, Database, CheckCircle, Mic, Scale, ArrowRight, Shield, Globe, Settings } from "lucide-react"

const additionalServices = [
  {
    id: "tax-assessment",
    title: "Tax Assessment Assist",
    description:
      "AI-powered tax compliance prediction and assessment tools using LSTM networks to analyze payment patterns and predict evasion risks.",
    icon: Calculator,
    features: [
      "LSTM neural network analysis",
      "40% compliance improvement rate",
      "Payment sequence pattern recognition",
      "Risk scoring algorithms",
      "Automated compliance reporting",
    ],
    href: "/services/tax-prediction",
  },
  // {
  //   id: "citizen-portal",
  //   title: "Citizen Portal",
  //   description:
  //     "User-friendly digital interface providing citizens with seamless access to all land administration services and real-time status tracking.",
  //   icon: Users,
  //   features: [
  //     "Intuitive user interface design",
  //     "Real-time application tracking",
  //     "Digital document submission",
  //     "Multi-language support",
  //     "Mobile-responsive platform",
  //   ],
  //   href: "/services/ownership-verification",
  // },
  // {
  //   id: "fairness-assessment",
  //   title: "Fairness Assessment",
  //   description: "Ensure unbiased AI decisions across demographics",
  //   icon: Users,
  //   endpoint: "/assess_fairness",
  //   color: "bg-chart-3",
  //   href: "/services/fairness-assessment",
  // },
  {
    id: "fairness-assessment",
    title: "Fairness Assessment",
    description:
      "Ensure fair, unbiased AI decisions across all demographics, promoting equity, transparency, accountability, and trust everywhere.",
    icon: Users,
    features: [
      "Cohort Bias Detection",
      "Group Metrics Dashboard",
      "Data & Label Audit",
      "Drift Monitoring",
      "Secure multi-party computation",
    ],
    href: "/services/fairness-assessment",
  },
  {
    id: "ownership-verification",
    title: "Ownership Verification",
    description:
      "Real-time verification of land ownership records with blockchain-backed authenticity and comprehensive historical tracking.",
    icon: CheckCircle,
    features: [
      "Blockchain-based verification",
      "Real-time record validation",
      "Historical ownership tracking",
      "Digital certificate generation",
      "Cross-reference validation",
    ],
    href: "/services/ownership-verification",
  },
  {
    id: "voice-services",
    title: "Bengali Voice Services",
    description:
      "Voice-based access to land services using Wav2Vec 2.0 ASR technology, enabling accessibility for all citizens regardless of literacy levels.",
    icon: Mic,
    features: [
      "Wav2Vec 2.0 ASR technology",
      "Bengali language optimization",
      "Voice command processing",
      "Audio response generation",
      "Accessibility compliance",
    ],
    href: "/services/voice-services",
  },
  {
    id: "dispute-resolution",
    title: "Dispute Resolution Tools",
    description:
      "AI-powered recommendations for optimal dispute resolution actions using Deep Q-Network algorithms and legal precedent analysis.",
    icon: Scale,
    features: [
      "Deep Q-Network algorithms",
      "Legal action recommendations",
      "Conflict resolution matching",
      "Precedent case analysis",
      "Mediation scheduling system",
    ],
    href: "/services/dispute-resolution",
  },
]

export default function AdditionalServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-background via-card to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">Additional Services</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Comprehensive tools and auxiliary services supporting the complete land governance ecosystem
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="secondary" className="px-3 py-1">
                <Shield className="w-4 h-4 mr-2" />
                Secure
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                <Globe className="w-4 h-4 mr-2" />
                Accessible
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                <Settings className="w-4 h-4 mr-2" />
                Comprehensive
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service) => {
              const Icon = service.icon

              return (
                <Card
                  key={service.id}
                  className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-accent-foreground" />
                    </div>
                    <CardTitle className="text-xl font-heading">{service.title}</CardTitle>
                    <CardDescription className="text-pretty leading-relaxed">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <div className="space-y-3 mb-6 flex-1">
                      <h4 className="font-semibold text-foreground text-sm">Key Features:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link href={service.href}>
                      <Button variant="outline" className="w-full bg-transparent">
                        Access Service
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">Seamless Integration</h2>
            <p className="text-muted-foreground text-lg mb-8">
              All additional services are designed to work seamlessly with our core AI services, providing a unified and
              comprehensive land governance platform that scales with your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/core-ai-services">
                <Button size="lg" variant="outline" className="px-6 py-3 bg-transparent">
                  Explore Core Services
                </Button>
              </Link>
              <Link href="/system-analytics">
                <Button size="lg" className="px-6 py-3">
                  View System Analytics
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
