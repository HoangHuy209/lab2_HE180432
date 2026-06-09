import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { GiShoppingCart } from "react-icons/gi";

function Header({ cartCount }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand href="#" className="fw-bold">
          SHOP FASHION
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#products">Products</Nav.Link>
            <Nav.Link href="#men">Men</Nav.Link>
            <Nav.Link href="#women">Women</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>

          <div className="cart-box">
            <GiShoppingCart className="cart-icon" />
            <span className="ms-2">Cart</span>
            <Badge bg="danger" className="ms-2">
              {cartCount}
            </Badge>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;