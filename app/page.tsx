'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function HomePage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  // Hook para animaciones de scroll
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.fade-in-on-scroll, .slide-in-left-on-scroll, .slide-in-right-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const services = [
    {
      title: 'Extensiones Clásicas',
      description: 'Efecto natural y elegante, ideal para el día a día.',
      image: '🌿',
      price: 'Desde $800',
      position: 'top-0 left-0'
    },
    {
      title: 'Volumen Ruso',
      description: 'Máximo volumen y densidad para una mirada dramática.',
      image: '✨',
      price: 'Desde $1,200',
      position: 'top-12 right-0'
    },
    {
      title: 'Efecto Híbrido',
      description: 'Combinación perfecta entre natural y voluminoso.',
      image: '💫',
      price: 'Desde $1,000',
      position: 'top-24 left-1/4'
    },
    {
      title: 'Lifting de Pestañas',
      description: 'Realza tus pestañas naturales con un efecto duradero.',
      image: '🌙',
      price: 'Desde $600',
      position: 'top-36 right-1/4'
    }
  ];

  const testimonials = [
    {
      name: 'María González',
      username: '@mariag',
      text: '¡Increíble! Mis pestañas lucen perfectas. El servicio es excepcional y el ambiente muy profesional. 100% recomendado.',
      rating: 5,
      image: '👩🏻'
    },
    {
      name: 'Ana Rodríguez',
      username: '@anarodz',
      text: 'La mejor inversión en mi rutina de belleza. Ya no necesito rímel y mis pestañas se ven hermosas todo el tiempo.',
      rating: 5,
      image: '👩🏽'
    },
    {
      name: 'Laura Martínez',
      username: '@lauramtz',
      text: 'Profesionalismo y calidad. El resultado superó mis expectativas. Volveré sin duda.',
      rating: 5,
      image: '👩🏼'
    }
  ];

  const faqs = [
    {
      question: '¿Cuánto duran las extensiones de pestañas?',
      answer: 'Las extensiones pueden durar de 4 a 6 semanas con el cuidado adecuado. Recomendamos retoques cada 2-3 semanas para mantener el look perfecto.'
    },
    {
      question: '¿El procedimiento daña mis pestañas naturales?',
      answer: 'No, si se aplican correctamente por profesionales. Usamos productos de alta calidad y técnicas seguras que no dañan tus pestañas naturales.'
    },
    {
      question: '¿Cuánto tiempo toma la aplicación?',
      answer: 'El procedimiento completo toma entre 1.5 a 2.5 horas dependiendo del estilo elegido. Es un proceso relajante y cómodo.'
    },
    {
      question: '¿Puedo usar maquillaje con las extensiones?',
      answer: 'Sí, pero recomendamos productos libres de aceite y evitar el uso de rímel en las extensiones. El delineador está bien.'
    },
    {
      question: '¿Qué cuidados necesitan las extensiones?',
      answer: 'Evita mojarlas las primeras 24 horas, no uses aceites cerca de los ojos, cepíllalas suavemente a diario y evita frotarlas.'
    }
  ];

  return (
    <div className="w-full">
      {/* Banner Principal - Reservar Cita */}
      <section className="relative bg-gradient-to-r from-[#5abeb9]/10 to-white py-20 px-6 lg:px-20 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="slide-in-left-on-scroll">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Realza tu <span className="text-[#5abeb9]">mirada</span> con elegancia
            </h1>
            <p className="text-gray-800 text-lg mb-8">
              Extensiones de pestañas profesionales que transforman tu belleza natural. 
              Despierta cada día con una mirada cautivadora sin esfuerzo.
            </p>
            <a
              href="/reservar"
              className="inline-block bg-[#5abeb9] text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-[#4aa9a4] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Reservar Cita Ahora
            </a>
            <p className="text-sm text-gray-700 mt-4">
              ✨ Respuesta en menos de 24 horas
            </p>
          </div>
          <div className="slide-in-right-on-scroll">
            <div className="rounded-3xl aspect-[3/4] overflow-hidden shadow-2xl animate-float">
              <Image 
                src="/OIP.webp" 
                alt="Extensiones de pestañas IHB LASHES" 
                width={600} 
                height={800}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Caja de Información */}
      <section className="py-20 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-[#5abeb9]/5 p-12 rounded-3xl fade-in-on-scroll">
            <h2 className="text-4xl font-bold mb-4 text-[#5abeb9]">
              Salón de Extensiones de Pestañas
            </h2>
          </div>
          <div className="fade-in-on-scroll">
            <p className="text-gray-700 text-lg leading-relaxed">
              ¡Cautiva a todos con tu <strong>mirada</strong>! ¡No pierdas más tiempo en este paso de tu rutina de belleza! 
              Descubre en nuestro <strong>salón de cejas y pestañas</strong> diferentes alternativas para lucir las cejas y pestañas <strong>perfectas</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Servicios - Cards Flotantes */}
      <section className="py-20 px-6 lg:px-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4 fade-in-on-scroll">
            Nuestros Servicios
          </h2>
          <p className="text-gray-800 text-center mb-16 text-lg fade-in-on-scroll">
            Experiencias diseñadas para realzar tu belleza natural
          </p>
          
          <div className="relative min-h-[600px]">
            {services.map((service, index) => (
              <div
                key={index}
                className={`absolute ${service.position} w-full md:w-80 bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 transform hover:-translate-y-2 fade-in-on-scroll`}
                style={{ 
                  zIndex: services.length - index 
                }}
              >
                <div className="text-5xl mb-4">{service.image}</div>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-800 mb-4">{service.description}</p>
                <p className="text-[#5abeb9] font-bold text-lg">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Acerca de Nosotros */}
      <section className="py-20 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="slide-in-left-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Acerca de <span className="text-[#5abeb9]">Nosotros</span>
            </h2>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              Somos un estudio especializado en extensiones de pestañas con más de 5 años de experiencia. 
              Nuestro compromiso es brindarte un servicio de calidad excepcional en un ambiente relajante y profesional.
            </p>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              Utilizamos productos premium certificados y técnicas de vanguardia para garantizar resultados 
              impecables que realzan tu belleza natural sin comprometer la salud de tus pestañas.
            </p>
            <div className="flex gap-4">
              <a href="/servicios" className="text-[#5abeb9] font-semibold hover:underline">
                Ver Servicios →
              </a>
              <a href="/galeria" className="text-[#5abeb9] font-semibold hover:underline">
                Ver Galería →
              </a>
            </div>
          </div>
          <div className="slide-in-right-on-scroll">
            <div className="bg-gradient-to-br from-[#5abeb9] to-[#4aa9a4] rounded-3xl aspect-[3/4] flex items-center justify-center text-9xl">
              💆🏻‍♀️
            </div>
          </div>
        </div>
      </section>

      {/* Opiniones */}
      <section className="py-20 px-6 lg:px-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4 fade-in-on-scroll">
            Lo que dicen nuestras clientas
          </h2>
          <p className="text-gray-800 text-center mb-16 text-lg fade-in-on-scroll">
            Testimonios reales de clientas satisfechas
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 fade-in-on-scroll"
              >
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-3">{testimonial.image}</div>
                  <div>
                    <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                    <p className="text-gray-700 text-sm">{testimonial.username}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {testimonial.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galería Instagram */}
      <section className="py-20 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4 fade-in-on-scroll">
            Galería de <span className="text-[#5abeb9]">Trabajos</span>
          </h2>
          <p className="text-gray-800 text-center mb-12 text-lg fade-in-on-scroll">
            Síguenos en Instagram @IHB_LASHES
          </p>
          
          <div className="fade-in-on-scroll">
            {/* Instagram Feed usando embed básico - Se puede mejorar con SnapWidget o similar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, index) => (
                <a
                  key={index}
                  href="https://instagram.com/IHB_LASHES"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square bg-gradient-to-br from-[#5abeb9]/20 to-[#5abeb9]/5 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 flex items-center justify-center group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-pink-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-12 h-12 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.098-.148 3.197 1.616 3.197 3.197 0 1.682-.56 3.197-3.197 3.197-1.266.058-1.646.07-4.85.07-3.204 0-3.584-.012-4.85-.07-2.637-.06-3.197-1.515-3.197-3.197 0-1.562.56-3.197 3.197-3.197 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.79 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                </a>
              ))}
            </div>
            <div className="mt-6 text-center">
              <p className="text-gray-800 mb-4">
                Haz clic en cualquier imagen para ver más en nuestro Instagram
              </p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <a
              href="https://instagram.com/IHB_LASHES"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[#5abeb9] font-semibold hover:underline"
            >
              Ver más en Instagram →
            </a>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section className="py-20 px-6 lg:px-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4 fade-in-on-scroll">
            Preguntas Frecuentes
          </h2>
          <p className="text-gray-800 text-center mb-12 text-lg fade-in-on-scroll">
            Resolvemos tus dudas más comunes
          </p>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden fade-in-on-scroll"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full text-left p-6 flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-lg pr-4">{faq.question}</span>
                  <span className="text-[#5abeb9] text-2xl flex-shrink-0">
                    {openFAQ === index ? '−' : '+'}
                  </span>
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-6 text-gray-700 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Información Completa sobre Pestañas */}
      <section className="py-20 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-12 fade-in-on-scroll">
            Todo sobre <span className="text-[#5abeb9]">Extensiones de Pestañas</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Ventajas */}
            <div className="slide-in-left-on-scroll bg-gradient-to-br from-green-50 to-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold mb-6 text-[#5abeb9] flex items-center gap-3">
                <span className="text-4xl">✨</span> Ventajas
              </h3>
              <ul className="space-y-4 text-gray-800">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Te dan una mirada más atractiva con ojos agrandados y pestañas largas.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>No dañan el folículo porque no se pegan a la raíz.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>El crecimiento de tu pestaña sigue naturalmente.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Ahorras tiempo al maquillaje.</span>
                </li>
              </ul>
            </div>

            {/* Desventajas */}
            <div className="slide-in-right-on-scroll bg-gradient-to-br from-orange-50 to-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-bold mb-6 text-[#5abeb9] flex items-center gap-3">
                <span className="text-4xl">⚠️</span> Desventajas
              </h3>
              <p className="text-gray-800 leading-relaxed">
                El uso continuo de extensiones de pestañas puede causar alopecia, dañar el folículo y retrasar el crecimiento del pelo o detenerlo por completo. Es recomendable dejar descansar las pestañas <strong>1 semana después de aplicar 1 mes seguido</strong>.
              </p>
            </div>
          </div>

          {/* Información Adicional */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Garantía */}
            <div className="fade-in-on-scroll bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <h3 className="text-2xl font-bold mb-4 text-[#5abeb9]">🛡️ Garantía</h3>
              <p className="text-gray-800 leading-relaxed">
                Tienes garantía de <strong>2 días</strong>. Diario perdemos de 1 hasta 6 pestañas, pero si se te caen más de 6 al día, contáctate conmigo y te hago válida la garantía.
              </p>
            </div>

            {/* Retiro */}
            <div className="fade-in-on-scroll bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <h3 className="text-2xl font-bold mb-4 text-[#5abeb9]">🔧 Retiro</h3>
              <p className="text-gray-800 leading-relaxed">
                Si por alguna razón quieres retirarte las pestañas, por favor <strong>no te las arranques</strong>, haz una cita y te las retiro con un costo de <strong>$120</strong>. Evita dañar tus pestañas naturales.
              </p>
            </div>

            {/* Duración */}
            <div className="fade-in-on-scroll bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <h3 className="text-2xl font-bold mb-4 text-[#5abeb9]">⏱️ Duración</h3>
              <p className="text-gray-800 leading-relaxed mb-3">
                La duración depende mucho de los cuidados que le des a las pestañas y el mantenimiento.
              </p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Retoques mínimo cada 10 días, máximo 15 días</li>
                <li>• Solo 3 retoques por aplicación</li>
                <li>• Después se hace nueva aplicación</li>
              </ul>
            </div>
          </div>

          {/* Por qué se caen */}
          <div className="fade-in-on-scroll bg-gradient-to-br from-[#5abeb9]/10 to-white p-8 rounded-3xl shadow-lg mb-12">
            <h3 className="text-3xl font-bold mb-6 text-[#5abeb9]">❓ ¿Por qué se caen?</h3>
            <p className="text-gray-800 leading-relaxed text-lg mb-4">
              La duración depende de cómo las cuides, pero las pestañas tienen proceso de renovación de <strong>6 semanas</strong>. El tiempo de duración de las pestañas es de <strong>3-4 semanas</strong> con sus respectivos retoques.
            </p>
            <p className="text-gray-800 leading-relaxed text-lg">
              Ya que cuando nuestra pestaña cumple con la fase de crecimiento, se desprende y nace una nueva, lo que ocasiona que las pestañas adheridas a estas caigan poco a poco.
            </p>
          </div>

          {/* Recomendaciones */}
          <div className="fade-in-on-scroll bg-white p-8 rounded-3xl shadow-lg">
            <h3 className="text-3xl font-bold mb-6 text-[#5abeb9]">📋 Recomendaciones para tu cita</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <ul className="space-y-3 text-gray-800">
                <li className="flex items-start gap-3">
                  <span className="text-[#5abeb9] font-bold">•</span>
                  <span>Depositar <strong>$100</strong> para agendar (no se hace devolución del anticipo)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#5abeb9] font-bold">•</span>
                  <span>Cuentas con <strong>15 min de tolerancia</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#5abeb9] font-bold">•</span>
                  <span>Trae el pelo seco y recogido</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#5abeb9] font-bold">•</span>
                  <span>Acudir sin maquillaje</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#5abeb9] font-bold">•</span>
                  <span>Sin acompañantes</span>
                </li>
              </ul>
              <ul className="space-y-3 text-gray-800">
                <li className="flex items-start gap-3">
                  <span className="text-[#5abeb9] font-bold">•</span>
                  <span>Traer cubrebocas</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#5abeb9] font-bold">•</span>
                  <span>Acude a tu retoque cada <strong>15 días</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#5abeb9] font-bold">•</span>
                  <span>No ingieras alcohol <strong>24hrs antes</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#5abeb9] font-bold">•</span>
                  <span>Procura no agendar en tu periodo</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#5abeb9] font-bold">•</span>
                  <span><strong>No aplico pestañas a menores de 12 años</strong></span>
                </li>
              </ul>
            </div>
            <div className="mt-6 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
              <p className="text-gray-800">
                <strong>Importante:</strong> Por favor sé sincera en la hoja de consentimiento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto con Formulario */}
      <section className="py-20 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="slide-in-left-on-scroll">
            <div className="bg-gradient-to-br from-[#5abeb9] to-[#4aa9a4] rounded-3xl aspect-[3/4] flex items-center justify-center text-9xl">
              💌
            </div>
          </div>
          
          <div className="slide-in-right-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              ¿Tienes alguna <span className="text-[#5abeb9]">pregunta?</span>
            </h2>
            <p className="text-gray-800 mb-8 text-lg">
              Contáctanos y te responderemos a la brevedad
            </p>
            
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#5abeb9] transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#5abeb9] transition-colors"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Tu teléfono"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#5abeb9] transition-colors"
                />
              </div>
              <div>
                <textarea
                  placeholder="Tu mensaje"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#5abeb9] transition-colors resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#5abeb9] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#4aa9a4] transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Mapa de Ubicación */}
      <section className="py-20 px-6 lg:px-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4 fade-in-on-scroll">
            Encuéntranos
          </h2>
          <p className="text-gray-800 text-center mb-12 text-lg fade-in-on-scroll">
            Visítanos en nuestro estudio
          </p>
          
          <div className="w-full rounded-3xl overflow-hidden shadow-lg fade-in-on-scroll">
            <div className="relative w-full" style={{ paddingBottom: '56.25%', height: '500px' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3759.9925232395735!2d-99.02566429883532!3d19.621826059928555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f1470d10d29f%3A0x5178598cb66ae9dd!2sIHB%20LASHES!5e0!3m2!1ses-419!2smx!4v1767403103041!5m2!1ses-419!2smx" 
                width="100%" 
                height="100%" 
                style={{ position: 'absolute', top: 0, left: 0, border: 0 }}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación IHB LASHES"
              ></iframe>
            </div>
            <div className="text-center bg-white py-3">
              <a
                href="https://maps.app.goo.gl/xogayrNniQQgsDB46"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5abeb9] font-semibold hover:underline text-lg"
              >
                Abrir en Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
