import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";

export const metadata: Metadata = {
  title: "IHB LASHES | Extensiones de Pestañas Profesionales",
  description: "Salón especializado en extensiones de pestañas, lifting y servicios de belleza. Realza tu mirada con técnicas profesionales.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="light">
      <body className="min-h-screen flex flex-col bg-white text-foreground">

        {/* Navbar Elegante Minimalista */}
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
          <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            {/* Logo Grande */}
            <a href="/" className="flex items-center gap-2 group">
              <Image 
                src="/logo-ihb.png" 
                alt="IHB Lashes Logo" 
                width={120} 
                height={40}
                className="h-10 w-auto"
              />
            </a>

            {/* Botón CTA */}
            <a
              href="/reservar"
              className="bg-[#5abeb9] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#4aa9a4] transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Reservar Cita
            </a>
          </nav>
        </header>

        {/* Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer Grande */}
        <footer className="bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              
              {/* Columna 1: Acerca */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="text-2xl">✨</div>
                  <h3 className="font-bold text-xl text-[#5abeb9]">IHB LASHES</h3>
                </div>
                <p className="text-gray-800 mb-4">
                  Estudio especializado en extensiones de pestañas. Realzamos tu belleza natural con técnicas profesionales.
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com/IHB_LASHES"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white hover:from-purple-700 hover:to-pink-700 transition-all shadow-md hover:shadow-lg"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.098-.148 3.197 1.616 3.197 3.197 0 1.682-.56 3.197-3.197 3.197-1.266.058-1.646.07-4.85.07-3.204 0-3.584-.012-4.85-.07-2.637-.06-3.197-1.515-3.197-3.197 0-1.562.56-3.197 3.197-3.197 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.79 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a
                    href="https://facebook.com/IHB_LASHES"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a
                    href="https://wa.me/525610821367"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center text-white hover:bg-[#20BA5A] transition-all shadow-md hover:shadow-lg"
                    aria-label="WhatsApp"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Columna 2: Servicios */}
              <div>
                <h4 className="font-bold text-lg mb-4 text-gray-800">Servicios</h4>
                <ul className="space-y-2 text-gray-800">
                  <li>
                    <a href="/servicios" className="hover:text-[#5abeb9] transition-colors">
                      Extensiones Clásicas
                    </a>
                  </li>
                  <li>
                    <a href="/servicios" className="hover:text-[#5abeb9] transition-colors">
                      Volumen Ruso
                    </a>
                  </li>
                  <li>
                    <a href="/servicios" className="hover:text-[#5abeb9] transition-colors">
                      Efecto Híbrido
                    </a>
                  </li>
                  <li>
                    <a href="/servicios" className="hover:text-[#5abeb9] transition-colors">
                      Lifting de Pestañas
                    </a>
                  </li>
                  <li>
                    <a href="/servicios" className="hover:text-[#5abeb9] transition-colors">
                      Diseño de Cejas
                    </a>
                  </li>
                </ul>
              </div>

              {/* Columna 3: Horarios */}
              <div>
                <h4 className="font-bold text-lg mb-4 text-gray-800">Horarios</h4>
                <ul className="space-y-2 text-gray-800">
                  <li className="flex justify-between">
                    <span>Lunes - Viernes:</span>
                    <span className="font-medium">10:00 - 19:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sábado:</span>
                    <span className="font-medium">10:00 - 17:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Domingo:</span>
                    <span className="font-medium">Cerrado</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <p className="text-sm text-gray-700 mb-1">📞 Teléfono:</p>
                  <a href="tel:+525610821367" className="text-[#5abeb9] font-semibold hover:underline">
                    +52 561 082 1367
                  </a>
                </div>
              </div>

              {/* Columna 4: Datos */}
              <div>
                <h4 className="font-bold text-lg mb-4 text-gray-800">Contacto</h4>
                <ul className="space-y-3 text-gray-800">
                  <li className="flex gap-2">
                    <span>📍</span>
                    <span>Avenida Lázaro Cárdenas sector 10, Manzana 22 Lote 5-C 1, 55763 Estado de México, Méx.</span>
                  </li>
                  <li className="flex gap-2">
                    <span>✉️</span>
                    <a href="mailto:info@ihblashes.com" className="hover:text-[#5abeb9] transition-colors">
                      info@ihblashes.com
                    </a>
                  </li>
                  <li className="flex gap-2">
                    <span>💬</span>
                    <a
                      href="https://wa.me/525610821367"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#5abeb9] transition-colors"
                    >
                      WhatsApp
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer Bottom - Color Contrastante */}
          <div className="bg-gray-800 text-gray-300">
            <div className="max-w-7xl mx-auto px-6 py-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                <p>
                  © {new Date().getFullYear()} IHB LASHES. Todos los derechos reservados.
                </p>
                <p className="text-gray-400">
                  Desarrollado con 💚 por{' '}
                  <a href="https://www.instagram.com/ileblois/" className="text-[#5abeb9] hover:underline">
                    Isaac Leblois
                  </a>
                </p>
              </div>
            </div>
          </div>
        </footer>

        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/525610821367"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-[#25D366] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300 z-50 animate-float"
          aria-label="Contactar por WhatsApp"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </a>

      </body>
    </html>
  );
}
