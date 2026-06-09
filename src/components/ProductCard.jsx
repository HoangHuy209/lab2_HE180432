import { useState } from "react";
import { Card, Button, Badge } from "react-bootstrap";

function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    setAdded(true);
    onAddToCart();
  }

  return (
    <Card className="product-card h-100">
      <Card.Img
        variant="top"
        src={product.image}
        alt={product.name}
        className="product-img"
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.name}</Card.Title>

        <Card.Text className="mb-1">
          <strong>Price:</strong> {product.price}
        </Card.Text>

        <Card.Text>
          <strong>Status:</strong>{" "}
          <Badge bg="success">{product.status}</Badge>
        </Card.Text>

        <Button
          variant={added ? "secondary" : "success"}
          onClick={handleAddToCart}
          disabled={added}
          className="mt-auto"
        >
          {added ? "✓ Added to Cart" : "Add to Cart"}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;