import EquipoTalentoLab from "./Components/EquipoTalentoLab"
import GaleriaIntereses from "./Components/GaleriaIntereses";
import TarjetaProyecto from "./Components/TarjetaProyecto";
import './Styles/App.css';

const equipo = [
  {
    id: 1,
    nombre: "Juan",
    apellido: "Pérez",
    rol: "Administrador",
    imagen: "https://plus.unsplash.com/premium_photo-1671656349218-5218444643d8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXZhdGFyfGVufDB8fDB8fHww"
  },
  {
    id: 2,
    nombre: "María",
    apellido: "Gómez",
    rol: "Diseñadora",
    imagen: "https://plus.unsplash.com/premium_photo-1658527049634-15142565537a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YXZhdGFyfGVufDB8fDB8fHww"
  },
  {
    id: 3,
    nombre: "Carlos",
    apellido: "López",
    rol: "Programador",
    imagen: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww"
  },
  {
    id: 4,
    nombre: "Ana",
    apellido: "Martínez",
    rol: "Contadora",
    imagen: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXZhdGFyfGVufDB8fDB8fHww"
  },
  {
    id: 5,
    nombre: "Luis",
    apellido: "Rodríguez",
    rol: "Soporte Técnico",
    imagen: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 6,
    nombre: "Sofía",
    apellido: "Fernández",
    rol: "Marketing",
    imagen: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXZhdGFyfGVufDB8fDB8fHww"
  },
  {
    id: 7,
    nombre: "Diego",
    apellido: "Ramírez",
    rol: "Ventas",
    imagen: "https://images.unsplash.com/photo-1654110455429-cf322b40a906?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 8,
    nombre: "Camila",
    apellido: "Torres",
    rol: "Recursos Humanos",
    imagen: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 9,
    nombre: "Mateo",
    apellido: "Castro",
    rol: "Project Manager",
    imagen: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 10,
    nombre: "Valentina",
    apellido: "Mendoza",
    rol: "Analista",
    imagen: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 11,
    nombre: "Sunny",
    apellido: "Guevara",
    rol: "ingeniero de Software",
    imagen: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D"
  }
];

const intereses = ['React', 'JavaScript', 'APIs', 'Diseño UX', 'Node.js'];

function App() {

  return (
    <div style={style.app}>
      <EquipoTalentoLab equipo={equipo} />

      <TarjetaProyecto
        titulo="Plataforma de Gestión"
        descripcion="Una herramienta para optimizar la gestión de equipos."
        botonTexto="Explorar proyecto"
      />

      <GaleriaIntereses intereses={intereses} />
    </div>
  )
}

const style = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    minwidth: '100vw',
    backgroundColor: '#f0f0f0',
    fontFamily: 'Arial, sans-serif',
  }
}

export default App
