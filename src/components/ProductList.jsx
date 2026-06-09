import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";
import products from "../data/products";

function ProductList({ onAddToCart }) {
  return (
    <section id="products" className="product-section">
      <Container>
        <h2 className="text-center mb-4">Our Products</h2>

        <Row>
          {products.map((product) => (
            <Col key={product.id} xs={12} sm={6} md={4} className="mb-4">
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default ProductList;