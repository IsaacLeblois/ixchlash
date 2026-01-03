export const metadata = {
    title: "Galería | Ixch Lash",
    description: "Trabajos realizados en extensiones de pestañas",
  };
  
  export default function GaleriaPage() {
    return (
      <section className="py-16">
        <h1 className="text-3xl font-semibold mb-8">Galería</h1>
  
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Reemplaza src cuando tengas imágenes */}
          <div className="bg-gray-200 aspect-square" />
          <div className="bg-gray-200 aspect-square" />
          <div className="bg-gray-200 aspect-square" />
          <div className="bg-gray-200 aspect-square" />
          <div className="bg-gray-200 aspect-square" />
          <div className="bg-gray-200 aspect-square" />
        </div>
      </section>
    );
  }
  