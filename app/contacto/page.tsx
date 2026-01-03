export const metadata = {
    title: "Contacto | IHB LASHES",
    description: "Contacto y ubicación del estudio de pestañas",
  };
  
  export default function ContactoPage() {
    return (
      <section className="py-16">
        <h1 className="text-3xl font-semibold mb-8">Contacto</h1>
  
        <div className="space-y-4">
          <p>
            <strong>WhatsApp:</strong>{" "}
            <a
              href="https://wa.me/525610821367"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5abeb9] hover:underline font-semibold"
            >
              +52 561 082 1367
            </a>
          </p>

          <p>
            <strong>Instagram:</strong>{" "}
            <a
              href="https://instagram.com/IHB_LASHES"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5abeb9] hover:underline font-semibold"
            >
              @IHB_LASHES
            </a>
          </p>

          <p className="text-gray-800">
            Atención con cita previa.
          </p>
        </div>
      </section>
    );
  }
  