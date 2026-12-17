import { notFound } from "next/navigation";
import Image from "next/image";
import products from "@/data/products";
import "./productDetail.css";

export const runtime = 'edge'; // ✅ ADD THIS

interface PageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: PageProps) {
  const product = products.find(
    (item) => item.id === parseInt(params.id)
  );

  if (!product) notFound();

  return (
    <div className="detail-page" style={{ marginTop: "10%" }}>
      <div className="detail-container">
        <div className="detail-image">
          <Image
            src={product.image}
            alt={product.name}
            width={500}
            height={500}
          />
        </div>

        <div className="detail-info">
          <h1>{product.name}</h1>

          <p className="price">
            ₹ {product.pricePerDay}
            <span> / day</span>
          </p>

          <p className="description">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
}