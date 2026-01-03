export const metadata = {
    title: "Reservar cita | Ixch Lash",
    description: "Agenda tu cita de pestañas en línea",
  };
  
  export default function ReservarPage() {
    return (
      <section className="py-20 text-center">
        <h1 className="text-3xl font-semibold mb-6">
          Reserva tu cita
        </h1>
  
        <p className="text-gray-600 mb-8">
          Selecciona el día y horario que mejor te convenga.
        </p>
  
        <a
          href="https://calendly.com/tu-usuario/reserva"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-black text-white px-6 py-3 rounded"
        >
          Ir a la agenda
        </a>
      </section>
    );
  }
  