import Banner from "../components/Banner/Banner";
import { Container, Row, Col } from "react-bootstrap";
import docimg from "../Assets/doctor.7c2bc96d67d3eba1d64a.png";

const About = () => {
  return (
    <>
      <Banner title="About Us" />
      <section className="about-section py-5">
        <Container>
          <Row className="align-items-center mb-5">
            <Col md={6}>
              <img src={docimg} alt="About Us" className="img-fluid rounded" />
            </Col>
            <Col md={6}>
              <h2 className="mb-4">Who We Are</h2>
              <p className="lead">
                We are a leading healthcare provider dedicated to delivering
                excellence in medical care.
              </p>
              <p>
                Our hospital has been serving the community for over 20 years,
                providing compassionate care and advanced medical treatments. We
                believe in a patient-centric approach, ensuring that every
                individual receives personalized attention and the best possible
                outcome.
              </p>
            </Col>
          </Row>

          <Row className="mt-5">
            <Col md={6}>
              <div className="p-4 bg-light rounded h-100">
                <h3>Our Mission</h3>
                <p>
                  To improve the health and well-being of the communities we
                  serve through compassionate, high-quality, and affordable
                  healthcare services.
                </p>
              </div>
            </Col>
            <Col md={6}>
              <div className="p-4 bg-light rounded h-100">
                <h3>Our Vision</h3>
                <p>
                  To be the trusted healthcare partner of choice, recognized for
                  clinical excellence, innovation, and outstanding patient
                  experience.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};
export default About;
