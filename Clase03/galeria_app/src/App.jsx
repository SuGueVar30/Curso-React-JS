import FooterComponent from "./Components/Footer.Component"
import GalleryComponent from "./Components/Gallery.Component"
import HeaderComponent from "./Components/Header.Component"
import MainComponent from "./Components/Main.Component"
import NavComponent from "./Components/Nav.Component"
import "bootstrap/dist/css/bootstrap.min.css"

import "./Styles/App.css"

function App() {

  return (
    <div className="bg-dark w-100 h-100">
      <HeaderComponent />
      <NavComponent />
      <MainComponent />
      <GalleryComponent />
      <FooterComponent />
    </div>
  )
}

export default App
