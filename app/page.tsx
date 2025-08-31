"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import {
  FileText,
  Shield,
  TrendingUp,
  Map,
  Calculator,
  ArrowRight,
  BarChart3,
  Zap,
  ChevronDown,
  CheckCircle,
  Scale,
} from "lucide-react"
import { deedCount, dispCount, disputeCount, fraudCount, fraudDetected } from "@/lib/logic"
import { metrics } from "./system-analytics/page"

export default function HomePage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  const coreServices = [
    {
      title: "Deed Parsing & Entity Extraction",
      description: "AI-powered extraction of structured data from deed documents using BERT transformers",
      icon: FileText,
      features: ["12-layer BERT Transformer", "Automated mutation detection", "Khatian data extraction"],
    },
    {
      title: "Fraud Detection & Anomaly Scoring",
      description: "Real-time detection of fraudulent documents using Variational Autoencoders",
      icon: Shield,
      features: ["VAE-based anomaly detection", "Real-time validation", "Tampered document flagging"],
    },
    {
      title: "GIS Boundary Validation",
      description: "Validate plot boundaries using satellite imagery and ResNet-50 CNNs",
      icon: Map,
      features: ["ResNet-50 CNN", "Satellite imagery analysis", "90% dispute prevention"],
    },
    {
      title: "Dispute Forecasting",
      description: "Predict land disputes using Graph Neural Networks and historical data",
      icon: TrendingUp,
      features: ["GraphSAGE with Attention", "30% conflict reduction", "Ownership graph analysis"],
    },
  ]

  const additionalServices = [
    {
      title: "Tax Assessment Assist",
      description: "AI-powered tax compliance prediction and assessment tools using LSTM networks to analyze payment patterns and predict evasion risks.",
      icon: Calculator,
    },
    {
      title: "Ownership Verification",
      description: "Real-time verification of land ownership records with blockchain-backed authenticity and comprehensive historical tracking.",
      icon: CheckCircle,
    },
    {
      title: "Dispute Resolution Tools",
      description: "AI-powered recommendations for optimal dispute resolution actions using Deep Q-Network algorithms and legal precedent analysis.",
      icon: Scale,
    },
  ]

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-card to-muted/20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4 py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6 text-balance"
            >
              DeedAI: A Sovereign, AI-Powered Unified Land Governance Platform
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty"
            >
              Every land record is AI-verified, every transaction is AI-secured, every citizen is empowered.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/core-ai-services">
                <Button size="lg" className="px-8 py-3 text-lg">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-3 text-lg bg-transparent"
                onClick={() => scrollToSection("about")}
              >
                Learn More
                <ChevronDown className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About DeedAI Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">About DeedAI</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                DeedAI represents Bangladesh's most ambitious leap into AI-enabled land governance, transforming
                centuries-old property administration through cutting-edge machine learning. Our platform digitizes deed
                records, implements real-time fraud detection, performs GIS-based boundary validation, and predicts
                potential disputes before they escalate. Built with sovereignty in mind, DeedAI ensures every citizen
                has transparent, secure, and efficient access to land services while maintaining the highest standards
                of data privacy and security.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/modern-government-building-with-digital-overlay-an-qCfvi1bMz9Oh3OkIHE4lpjuSggNqLG.png"
                alt="DeedAI Platform Overview"
                className="rounded-lg shadow-lg w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core AI Services Preview */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Core AI Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Advanced AI capabilities powering the next generation of land governance
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreServices.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <CardTitle className="text-lg font-heading">{service.title}</CardTitle>
                      <CardDescription className="text-pretty">{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 mb-4">
                        {service.features.map((feature, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <Link href="/core-ai-services">
                        <Button variant="outline" className="w-full bg-transparent">
                          Explore
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Additional Services Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Additional Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive tools and services supporting the complete land governance ecosystem
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-accent-foreground" />
                      </div>
                      <CardTitle className="text-xl font-heading">{service.title}</CardTitle>
                      <CardDescription className="text-pretty">{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Link href="/additional-services">
                        <Button variant="outline" className="w-full bg-transparent">
                          Learn More
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* System Analytics Preview */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">System Analytics</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Real-time insights and performance metrics for transparent governance
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Processed Deeds</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{deedCount}</div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Fraud Cases Detected</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{fraudDetected}</div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Verification Success</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics[4].value}</div>
                  <Progress value={98.7} className="mt-2" />
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics[3].value}</div>
                  <Progress value={99.8} className="mt-2" />
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link href="/system-analytics">
              <Button size="lg" variant="outline">
                <BarChart3 className="mr-2 w-5 h-5" />
                View Analytics
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Ready to Transform Land Governance?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join thousands of government officials, citizens, and stakeholders who trust DeedAI for secure,
              transparent, and efficient land administration services.
            </p>
            <Link href="/core-ai-services">
              <Button size="lg" className="px-8 py-3 text-lg">
                <Zap className="mr-2 w-5 h-5" />
                Start with Core Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
