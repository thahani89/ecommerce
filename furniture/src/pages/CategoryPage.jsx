import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../api";

export default function CategoryPage() {

  const { category } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchProducts();

  }, [category]);

  const fetchProducts = async () => {

    try {

      setLoading(true);

      let response;

      try {

        response = await API.get(
          `/products/?category=${category}`
        );

      } catch {

        response = null;

      }

      if (
        response &&
        Array.isArray(response.data) &&
        response.data.length
      ) {

        setProducts(response.data);

      } else {

        const res = await API.get("/products/");

        const filtered = res.data.filter(
          (product) =>
            product.category?.slug === category ||
            product.category === category ||
            (
              typeof product.category === "string" &&
              product.category
                .toLowerCase()
                .replace(/\s+/g, "-") === category
            )
        );

        setProducts(filtered);

      }

    } catch (err) {

      console.log(err);

      setProducts([]);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <section className="category-page">

        <div className="products-grid">

          <h2>Loading...</h2>

        </div>

      </section>

    );

  }

  return (

    <>

      <section className="category-page">

        <div className="products-grid">

          {products.length > 0 ? (

            products.map((product) => (

              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="product-link"
              >

                <div className="product-card">

                  <div className="product-image">

                    <img
                      src={`http://127.0.0.1:8000${product.image}`}
                      alt={product.name}
                    />

                  </div>

                  <div className="product-info">

                    <h3>

                      {product.name}

                    </h3>

                    <p>

                      £{product.price}

                    </p>

                    <span className="view-details">

                      View Details →

                    </span>

                  </div>

                </div>

              </Link>

            ))

          ) : (

            <h2>

              No products found in this category.

            </h2>

          )}

        </div>

      </section>

      <style>{`
      .category-page{
  width:100%;
  padding:60px 24px;
  background:#fff;
  box-sizing:border-box;
}

.products-grid{
  max-width:1280px;
  margin:auto;
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(280px,1fr));
  gap:32px;
}

.product-link{
  text-decoration:none;
  color:inherit;
  display:block;
}

.product-card{
  background:#fff;
  border-radius:10px;
  overflow:hidden;
  transition:.35s;
  cursor:pointer;
}

.product-card:hover{
  transform:translateY(-8px);
}

.product-image{
  width:100%;
  height:320px;
  overflow:hidden;
  background:#f8f8f8;
}

.product-image img{
  width:100%;
  height:100%;
  object-fit:cover;
  transition:.35s;
}

.product-card:hover img{
  transform:scale(1.05);
}

.product-info{
  padding:20px;
}

.product-info h3{
  margin:0;
  font-size:22px;
  color:#2A254B;
  font-family:"Clash Display",sans-serif;
}

.product-info p{
  margin:12px 0;
  font-size:18px;
  color:#2A254B;
}

.view-details{
  color:#4E4D93;
  font-weight:600;
  transition:.3s;
}

.product-card:hover .view-details{
  color:#2A254B;
  padding-left:8px;
}

.products-grid h2{
  grid-column:1/-1;
  text-align:center;
  padding:80px 0;
  color:#2A254B;
}

@media(max-width:992px){

.products-grid{
grid-template-columns:repeat(2,1fr);
}

}

@media(max-width:768px){

.category-page{
padding:40px 18px;
}

.products-grid{
grid-template-columns:1fr;
}

.product-image{
height:280px;
}

.product-info h3{
font-size:20px;
}

}

@media(max-width:480px){

.product-image{
height:240px;
}

.product-info{
padding:16px;
}

.product-info h3{
font-size:18px;
}

.product-info p{
font-size:16px;
}

}
`}</style>

    </>

  );

}