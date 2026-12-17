import React from "react";
import Link from "next/link";

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "CANON EOS REBEL",
      image: "https://media.raihsuite.com/RS0009/product1.png",
    },
    {
      id: 2,
      name: "PANASONIC LUMIX",
      image: "https://media.raihsuite.com/RS0009/890.png",
    },
    {
      id: 3,
      name: "NIKON Z 5",
      image: "https://media.raihsuite.com/RS0009/product1.png",
    },
    {
      id: 4,
      name: "SONY ALPHA A7",
      image: "https://media.raihsuite.com/RS0009/890.png",
    },
    {
      id: 5,
      name: "CANON EOS REBEL",
      image: "https://media.raihsuite.com/RS0009/product1.png",
    },
    {
      id: 6,
      name: "PANASONIC LUMIX",
      image: "https://media.raihsuite.com/RS0009/890.png",
    },
    {
      id: 7,
      name: "NIKON Z 5",
      image: "https://media.raihsuite.com/RS0009/product1.png",
    },
    {
      id: 8,
      name: "SONY ALPHA A7",
      image: "https://media.raihsuite.com/RS0009/890.png",
    },
  ];

  return (
    <section id="camera" className="featured-section">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>

        <div className="products-row">
          {products.map((product) => (
            <div className="product-item" key={product.id}>
              <Link href={`/product/${product.id}`} className="product-link">
                <img src={product.image} alt={product.name} />
                <h4 className="product-name">{product.name}</h4>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* <div className="btn-wrapper">
        <span  className="theme-btn">
          Explore Services
        </span>
      </div> */}
    </section>
  );
};

export default FeaturedProducts;