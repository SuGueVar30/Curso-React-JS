import { Container, Row, Col, Card } from "react-bootstrap"

const GalleryComponent = () => {

    const Gallery = [
        "https://picsum.photos/300/200?1",
        "https://picsum.photos/300/200?2",
        "https://picsum.photos/300/200?3",
        "https://picsum.photos/300/200?4",
        "https://picsum.photos/300/200?5",
        "https://picsum.photos/300/200?6",
    ]

    return (
        <section className="w-100">
            <Container>
                <Row>
                    <h2 className="text-center mb-4">Galeria</h2>
                    {Gallery.map((src, index) => (
                        <Col md="3" sm="6" key={index} className="mb-4">
                            <Card className="shadow-sm">
                                <Card.Img variant="top" src={src} alt={`Imagen ${index + 1}`} />
                                <Card.Body>
                                    <Card.Title> Imagen: {index + 1}</Card.Title>
                                    <Card.Text> Imagen: {index + 1}</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    )
}

export default GalleryComponent;