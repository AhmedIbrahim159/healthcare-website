import { Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Logo from '../../Assets/Logo.png'
import { Link } from "react-router-dom"
import './Nav.css'
const Navbr = () => {
    return (
        <Navbar expand="lg" className='navbg'>
            <Container>
                <Link to="/" className='logo'><img src={Logo} /></Link>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">

                        <Link to="/" className='active'>Home</Link>

                        <NavDropdown title="Pages" id="basic-nav-dropdown">
                            <NavDropdown.Item href="/aboutus">About Us</NavDropdown.Item>
                            <NavDropdown.Item href="/team">Our Teams</NavDropdown.Item>
                            <NavDropdown.Item href="/faq">FAQ's</NavDropdown.Item>

                            <NavDropdown.Item href="/book">Booking</NavDropdown.Item>




                        </NavDropdown>
                        <NavDropdown title="Services" id="basic-nav-dropdown">
                            <NavDropdown.Item href="/serv">Service</NavDropdown.Item>
                            <NavDropdown.Item href="/servdeta">Service Details</NavDropdown.Item>

                        </NavDropdown>
                        <NavDropdown title="Blog" id="basic-nav-dropdown">
                            <NavDropdown.Item href="/blog">Blog</NavDropdown.Item>
                            <NavDropdown.Item href="/blogdeta">Blog Details</NavDropdown.Item>

                        </NavDropdown>
                        <Link to="/contact">Contact us</Link>
                        <Nav.Link >Search</Nav.Link>
                        <Nav.Link > (+01) 999 888 777</Nav.Link>
                        <Link to="/contact"><Button>Contact us   </Button></Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}
export default Navbr;