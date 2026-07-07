import { Phone, Star, Shield, Clock, CheckCircle, MapPin } from 'lucide-react'
import config from '../site.config.json'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 sm:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-6xl font-bold mb-6">
              {config.businessName}
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 mb-8">
              {config.tagline}
            </p>
            {config.city && (
              <p className="flex items-center gap-2 text-blue-200 mb-8">
                <MapPin className="w-5 h-5" />
                Serving {config.city}{config.state ? `, ${config.state}` : ''}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${config.phone}`}
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 font-bold px-8 py-4 rounded-lg text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Now: {config.phone}
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-white/10 transition-colors"
              >
                Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-gray-50 py-8 border-b">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-center gap-8 sm:gap-16">
          <div className="flex items-center gap-2">
            <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
            <span className="font-semibold">4.9 Star Rated</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-green-600" />
            <span className="font-semibold">Licensed & Insured</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-6 h-6 text-blue-600" />
            <span className="font-semibold">Same Day Service</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Our Services
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.services.map((service: string, i: number) => (
              <div
                key={i}
                className="bg-white border rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <CheckCircle className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{service}</h3>
                <p className="text-gray-600">
                  Professional {service.toLowerCase()} services for residential and commercial properties.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Call us today for a free estimate. No obligation, no hassle.
          </p>
          <a
            href={`tel:${config.phone}`}
            className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-10 py-4 rounded-lg text-xl hover:bg-blue-50 transition-colors"
          >
            <Phone className="w-6 h-6" />
            {config.phone}
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="font-semibold text-white text-lg mb-2">{config.businessName}</p>
          {config.city && (
            <p>{config.city}{config.state ? `, ${config.state}` : ''}</p>
          )}
          <p className="mt-2">{config.phone}</p>
          <p className="mt-4 text-sm">© {new Date().getFullYear()} {config.businessName}. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
