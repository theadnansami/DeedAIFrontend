import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Us */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">About Us</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              DeedAI is Bangladesh's pioneering AI-powered land governance platform, revolutionizing property
              administration through advanced machine learning, ensuring transparency, security, and efficiency in every
              land transaction.
            </p>
          </div>

          {/* Our Work */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Our Work</h3>
            <ul className="text-muted-foreground text-sm space-y-2">
              <li>• Nationwide deed digitization pilot program</li>
              <li>• Secure blockchain-based transaction ledger</li>
              <li>• Advanced GIS boundary validation system</li>
              <li>• AI-powered fraud detection network</li>
              <li>• Citizen-centric digital service portal</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-muted-foreground hover:text-foreground transition-colors text-sm">
                Home
              </Link>
              <Link
                href="/core-ai-services"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Core AI Services
              </Link>
              <Link
                href="/additional-services"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Additional Services
              </Link>
              <Link
                href="/system-analytics"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                System Analytics
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col items-center">
          <p className="text-muted-foreground text-sm">© 2025 DeedAI Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
