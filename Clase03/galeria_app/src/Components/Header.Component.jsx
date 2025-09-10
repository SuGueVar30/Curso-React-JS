import { Container } from "react-bootstrap"

const HeaderComponent = () => {

    return (
        <header className="bg-primary text-center m-0 p-0">
            <Container>
                <h1 className="text-bg-primary fw-bolder">Proyecto Talent 2025</h1>
                <p className="lead fs-3 fw-bold"> Componentes React</p>
            </Container>
        </header>
    )
}

export default HeaderComponent;