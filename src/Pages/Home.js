import React from 'react';
import docimg from '../Assets/doctor.7c2bc96d67d3eba1d64a.png'
import './Home.css'
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <>
            <header>
                <Container>
                    <Row>
                        <Col md={6} lg={6}>
                            <h5>We Provide All Health Care Solution</h5>
                            <h2>Protect Your Health And Take Care To Of Your Health</h2>
                            <button><Link to="/aboutus">Read More</Link></button>
                        </Col>
                        <Col md={6} lg={6}>
                            <img src={docimg} alt="Doctor" />
                        </Col>
                    </Row>
                </Container>
            </header>

            <section className="features-section">
                <Container>
                    <Row>
                        <Col md={4}>
                            <Card className="feature-card">
                                <Card.Body>
                                    <Card.Title>24/7 Support</Card.Title>
                                    <Card.Text>
                                        We provide 24/7 medical support for all our patients.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4}>
                            <Card className="feature-card">
                                <Card.Body>
                                    <Card.Title>Qualified Doctors</Card.Title>
                                    <Card.Text>
                                        Our team consists of highly qualified and experienced doctors.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4}>
                            <Card className="feature-card">
                                <Card.Body>
                                    <Card.Title>Emergency Care</Card.Title>
                                    <Card.Text>
                                        Immediate emergency care for critical situations.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section className="about-preview">
                <Container>
                    <Row className="align-items-center">
                        <Col md={6}>
                            <img src={docimg} alt="About Us" className="img-fluid" />
                        </Col>
                        <Col md={6}>
                            <h2>About Our Clinic</h2>
                            <p>
                                We are dedicated to providing the best healthcare services to our community. 
                                Our state-of-the-art facility is equipped with the latest technology to ensure 
                                accurate diagnoses and effective treatments.
                            </p>
                            <Button variant="primary" as={Link} to="/aboutus">Learn More</Button>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section className="services-preview">
                <Container>
                    <h2 className="text-center mb-4">Our Services</h2>
                    <Row>
                        <Col md={4} className="mb-4">
                            <Card>
                                <Card.Body>
                                    <Card.Title>Cardiology</Card.Title>
                                    <Card.Text>Comprehensive heart care services.</Card.Text>
                                    <Button variant="outline-primary" as={Link} to="/servdeta">Details</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-4">
                            <Card>
                                <Card.Body>
                                    <Card.Title>Dental Care</Card.Title>
                                    <Card.Text>Professional dental services for all ages.</Card.Text>
                                    <Button variant="outline-primary" as={Link} to="/servdeta">Details</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-4">
                            <Card>
                                <Card.Body>
                                    <Card.Title>Neurology</Card.Title>
                                    <Card.Text>Expert care for neurological disorders.</Card.Text>
                                    <Button variant="outline-primary" as={Link} to="/servdeta">Details</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                    <div className="text-center">
                        <Button variant="primary" as={Link} to="/serv">View All Services</Button>
                    </div>
                </Container>
            </section>
        </>
    )

}

export default Home
