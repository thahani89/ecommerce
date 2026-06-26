import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function PopularProducts() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchProducts();

  }, []);

  const fetchProducts = async () => {

    try {

      const productIds = [2, 3, 4];

      const responses = await Promise.all(
        productIds.map((id) =>
          API.get(`/products/${id}/`)
        )
      );

      setProducts(
        responses.map((res) => res.data)
      );

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px",
          fontSize: "18px",
        }}
      >
        Loading products...
      </div>
    );

  }

  if (!products.length) {

    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px",
        }}
      >
        No products available.
      </div>
    );

  }

  const featuredProduct = products[0];
  const otherProducts = products.slice(1);

  return (

    <section className="popular-products">

      <div className="popular-container">

        <h2
          className="popular-title"
          data-aos="fade-up"
        >
          Our popular products
        </h2>

        <div className="popular-grid">

          {/* Featured Product */}

          <div
            className="product-card featured"
            data-aos="fade-right"
          >

            <Link
              to={`/product/${featuredProduct.id}`}
              className="product-link"
            >

              <div className="product-image large">

                <img
                  src={`http://127.0.0.1:8000${featuredProduct.image}`}
                  alt={featuredProduct.name}
                />

              </div>

              <div className="product-info">

                <h4>{featuredProduct.name}</h4>

                <p>£{featuredProduct.price}</p>

                <span className="view-details">

                  View Details →

                </span>

              </div>

            </Link>

          </div>

          {/* Remaining Products */}

          {otherProducts.map((product, index) => (

            <div
              key={product.id}
              className="product-card"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >

              <Link
                to={`/product/${product.id}`}
                className="product-link"
              >

                <div className="product-image">

                  <img
                    src={`http://127.0.0.1:8000${product.image}`}
                    alt={product.name}
                  />

                </div>

                <div className="product-info">

                  <h4>{product.name}</h4>

                  <p>£{product.price}</p>

                  <span className="view-details">

                    View Details →

                  </span>

                </div>

              </Link>

            </div>

          ))}

        </div>

        <div
          className="popular-button-wrapper"
          data-aos="zoom-in"
        >

          <button
            className="popular-btn"
            onClick={() => navigate("/category")}
          >
            View Collection
          </button>

        </div>

      </div>

      <style>{`
      .popular-products{
  width:100%;
  background:#fff;
  padding:64px 24px 80px;
  box-sizing:border-box;
}

.popular-container{
  max-width:1280px;
  margin:auto;
}

.popular-title{
  margin:0 0 48px;
  font-family:"Clash Display",sans-serif;
  font-size:32px;
  font-weight:400;
  color:#2A254B;
}

.popular-grid{
  display:grid;
  grid-template-columns:2fr 1fr 1fr;
  gap:24px;
}

.product-link{
  text-decoration:none;
  color:inherit;
  display:block;
}

.product-card{
  transition:.35s;
}

.product-card:hover{
  transform:translateY(-8px);
}

.product-image{
  width:100%;
  height:375px;
  overflow:hidden;
  border-radius:10px;
  background:#F9F9F9;
}

.product-image.large{
  height:375px;
}

.product-image img{
  width:100%;
  height:100%;
  object-fit:cover;
  transition:.4s;
}

.product-card:hover img{
  transform:scale(1.05);
}

.product-info{
  margin-top:20px;
  display:flex;
  flex-direction:column;
  gap:10px;
}

.product-info h4{
  margin:0;
  font-family:"Clash Display",sans-serif;
  font-size:22px;
  color:#2A254B;
}

.product-info p{
  margin:0;
  font-size:18px;
  color:#2A254B;
}

.view-details{
  margin-top:10px;
  color:#4E4D93;
  font-size:15px;
  font-weight:600;
  transition:.3s;
}

.product-card:hover .view-details{
  color:#2A254B;
  transform:translateX(6px);
}

.popular-button-wrapper{
  display:flex;
  justify-content:center;
  margin-top:55px;
}

.popular-btn{
  width:180px;
  height:56px;
  border:none;
  background:#F9F9F9;
  cursor:pointer;
  color:#2A254B;
  font-size:16px;
  transition:.3s;
}

.popular-btn:hover{
  background:#EBE8F4;
}

@media(max-width:992px){

.popular-grid{
grid-template-columns:repeat(2,1fr);
}

.featured{
grid-column:span 2;
}

}

@media(max-width:768px){

.popular-grid{
grid-template-columns:1fr;
}

.featured{
grid-column:span 1;
}

.popular-title{
font-size:26px;
}

.product-image{
height:320px;
}

}

@media(max-width:480px){

.popular-products{
padding:40px 18px;
}

.product-image{
height:260px;
}

.product-info h4{
font-size:18px;
}

.product-info p{
font-size:16px;
}

}
`}</style>

</section>

);

}