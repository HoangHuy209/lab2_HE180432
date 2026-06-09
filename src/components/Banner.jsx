import { Carousel } from "react-bootstrap";

function Banner() {
  return (
    <section id="home">
      <Carousel controls indicators interval={2500}>
        <Carousel.Item>
          <img
            className="d-block w-100 banner-img"
            src="https://audaces.com/wp-content/uploads/2023/12/fashion-collection-planning-how-to.webp"
            alt="Fashion Collection"
          />
          <Carousel.Caption>
            <h3>FASHION COLLECTION 2026</h3>
            <p>Discover the latest fashion trends for 2026.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 banner-img"
            src="https://www.shutterstock.com/image-photo/womens-clothing-comfortable-vacation-clothes-600w-2288000823.jpg"
            alt="Summer Sale"
          />
          <Carousel.Caption>
            <h3>SUMMER SALE UP TO 50%</h3>
            <p>Enjoy special discounts on selected products.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 banner-img"
            src="https://file.hstatic.net/1000152342/collection/1920x760-aokang-3_e42082a0c01f4867b2725dcaf16ef3bf.jpg"
            alt="New Arrivals"
          />
          <Carousel.Caption>
            <h3>NEW ARRIVALS</h3>
            <p>Explore our newest clothing collection.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </section>
  );
}

export default Banner;