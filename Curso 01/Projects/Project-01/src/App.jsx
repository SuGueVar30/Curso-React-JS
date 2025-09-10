import TwitterFollowCard from './Components/TwitterFollowCard'
import './Styles/App.css'

const userList = [
  {
    id: 1,
    nombre: "Juan Pérez",
    twitter: "@juanperez",
    imagen: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
  },
  {
    id: 2,
    nombre: "María Gómez",
    twitter: "@mariagomez",
    imagen: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  },
  {
    id: 3,
    nombre: "Carlos López",
    twitter: "@carloslopez",
    imagen: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  },
  {
    id: 4,
    nombre: "Ana Martínez",
    twitter: "@anamartinez",
    imagen: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
  },
  {
    id: 5,
    nombre: "Luis Rodríguez",
    twitter: "@luisrodriguez",
    imagen: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
  },
  {
    id: 6,
    nombre: "Sofía Fernández",
    twitter: "@sofiafernandez",
    imagen: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  },
  {
    id: 7,
    nombre: "Diego Ramírez",
    twitter: "@diegoramirez",
    imagen: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91",
  },
  {
    id: 8,
    nombre: "Camila Torres",
    twitter: "@camilatorres",
    imagen: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  },
  {
    id: 9,
    nombre: "Mateo Castro",
    twitter: "@mateocastro",
    imagen: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
  },
  {
    id: 10,
    nombre: "Valentina Mendoza",
    twitter: "@valentinamendoza",
    imagen: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91",
  }
];

function App() {
  return (
    userList.map(user => (
      <TwitterFollowCard
        key={user.id}
        name={user.nombre}
        userName={user.twitter}
        photo={user.imagen}
      />
    ))
  )
}

export default App
