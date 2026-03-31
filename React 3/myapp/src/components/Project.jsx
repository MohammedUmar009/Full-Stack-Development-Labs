import { Container, Row, Col, Card } from 'react-bootstrap';

const Project = () => {
  const myProjects = [1, 2, 3]; // Array to map through
  return (
    <Container id="Projects" className="py-5">
      <h2 className="text-center mb-4">My Projects</h2>
      <Row>
        {myProjects.map((p) => (
          <Col key={p} md={6} lg={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src="https://via.placeholder.com/300x180" />
              <Card.Body>
                <Card.Title>Project {p}</Card.Title>
                <Card.Text>A responsive card layout using Bootstrap Grid.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Project; 