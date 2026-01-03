export const metadata = {
    title: "Servicios | Ixch Lash",
    description: "Servicios de extensiones y lifting de pestañas",
  };
  
  export default function ServiciosPage() {
    return (
      <section className="py-16">
        <h1 className="text-3xl font-semibold mb-8">Servicios</h1>
  
        <ul className="space-y-6">
          <li>
            <h2 className="font-medium">Extensiones clásicas</h2>
            <p className="text-gray-600 text-sm">
              Look natural, una extensión por pestaña.
            </p>
          </li>
  
          <li>
            <h2 className="font-medium">Volumen ruso</h2>
            <p className="text-gray-600 text-sm">
              Mayor densidad y definición.
            </p>
          </li>
  
          <li>
            <h2 className="font-medium">Lifting de pestañas</h2>
            <p className="text-gray-600 text-sm">
              Curvatura natural sin extensiones.
            </p>
          </li>
        </ul>
      </section>
    );
  }
  