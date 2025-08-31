import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { FileText, Shield, TrendingUp, Map, ArrowRight, Cpu, Database, Zap } from "lucide-react"

const coreServices = [
  {
    id: "deed-parsing",
    title: "Deed Parsing & Entity Extraction",
    description:
      "Advanced AI-powered extraction of structured data from unstructured deed documents using state-of-the-art BERT transformers.",
    icon: FileText,
    features: [
      "12-layer BERT Transformer architecture",
      "Automated mutation detection and tracking",
      "Khatian data extraction and validation",
      "Multi-language support (Bengali/English)",
      "Real-time processing capabilities",
    ],
    href: "/services/deed-parsing",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/document-processing-ai-visualization-EJrJH2SAN7KtfZ18bCRv6KofpSskAw.png",
  },
  {
    id: "fraud-detection",
    title: "Fraud Detection & Anomaly Scoring",
    description:
      "Real-time detection of fraudulent documents and suspicious activities using Variational Autoencoders and advanced pattern recognition.",
    icon: Shield,
    features: [
      "VAE-based anomaly detection system",
      "Real-time document validation",
      "Tampered document identification",
      "Signature verification algorithms",
      "Historical pattern analysis",
    ],
    href: "/services/fraud-detection",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/security-shield-with-ai-fraud-detection-fxaroCnnEWvpdWazfSJwzFrqvB9RqT.png",
  },
  {
    id: "boundary-validation",
    title: "GIS Boundary Validation",
    description:
      "Validate plot boundaries using satellite imagery analysis and ResNet-50 Convolutional Neural Networks for precise land demarcation.",
    icon: Map,
    features: [
      "ResNet-50 CNN architecture",
      "High-resolution satellite imagery analysis",
      "90% dispute prevention accuracy",
      "Automated boundary conflict detection",
      "GPS coordinate validation",
    ],
    href: "/services/boundary-validation",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/satellite-map-with-ai-boundary-detection-pgItQs14irv0qD532NMfl7ejKxpGFu.png",
  },
  {
    id: "dispute-forecasting",
    title: "Dispute Forecasting & Prevention",
    description:
      "Predict potential land disputes using Graph Neural Networks and comprehensive historical data analysis to prevent conflicts.",
    icon: TrendingUp,
    features: [
      "GraphSAGE with Attention mechanisms",
      "30% conflict reduction achievement",
      "Ownership graph analysis",
      "Predictive risk scoring",
      "Early warning system integration",
    ],
    href: "/services/dispute-prediction",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/network-graph-showing-dispute-prediction-ai-eJEYvbOrMzUkw3JB3dUVuDjibSHQof.png",
  },
]

export default function CoreAIServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-background via-card to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">Core AI Services</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Advanced artificial intelligence capabilities powering the next generation of land governance and
              administration
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="secondary" className="px-3 py-1">
                <Cpu className="w-4 h-4 mr-2" />
                AI-Powered
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                <Database className="w-4 h-4 mr-2" />
                Real-time Processing
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                <Zap className="w-4 h-4 mr-2" />
                High Accuracy
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {coreServices.map((service, index) => {
              const Icon = service.icon
              const isEven = index % 2 === 0

              return (
                <div
                  key={service.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? "lg:grid-flow-col-dense" : ""}`}
                >
                  <div className={isEven ? "lg:order-1" : "lg:order-2"}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">{service.title}</h2>
                    </div>

                    <p className="text-muted-foreground text-lg mb-6 leading-relaxed">{service.description}</p>

                    <div className="space-y-3 mb-6">
                      <h3 className="font-semibold text-foreground">Key Features:</h3>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link href={service.href}>
                      <Button size="lg" className="px-6 py-3">
                        Get Started
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                  </div>

                  <div className={isEven ? "lg:order-2" : "lg:order-1"}>
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="rounded-lg shadow-lg w-full"
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Ready to Experience AI-Powered Land Governance?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Our core AI services are designed to transform how land administration works, providing unprecedented
              accuracy, efficiency, and transparency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/additional-services">
                <Button size="lg" variant="outline" className="px-6 py-3 bg-transparent">
                  Explore Additional Services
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
