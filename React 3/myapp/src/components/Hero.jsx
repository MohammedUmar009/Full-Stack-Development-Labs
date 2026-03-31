import { Container, Badge } from "react-bootstrap";

function Hero() {
  return (
    <Container className="text-center py-5">

      <Badge bg="success">Available for Work</Badge>

      <h1 className="display-4 mt-3">Hello, I'm Manish</h1>

      <p className="lead">
        I am learning React and building responsive websites.
      </p>

    </Container>
  );
}

export default Hero;