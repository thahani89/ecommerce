import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingCart } from "lucide-react";

import API from "../api";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {

      setLoading(true);

      const res = await API.get(`/products/${id}/`);

      setProduct(res.data);

      setGallery([
        res.data.image,
        ...(res.data.gallery || []).map(img => img.image)
      ]);

      setSelectedImage(res.data.image);

    } catch (err) {

      console.log(err);

      setError("Unable to load product.");

    } finally {

      setLoading(false);

    }
  };

  const increase = () => {

    if (!product) return;

    if (quantity < product.stock) {

      setQuantity(quantity + 1);

    }

  };

  const decrease = () => {

    if (quantity > 1) {

      setQuantity(quantity - 1);

    }

  };

  const addToCart = async () => {

    await addItem(product, quantity);

    navigate("/cart");

  };

  if (loading) {

    return (

      <div className="product-loading">

        Loading product...

      </div>

    );

  }

  if (error) {

    return (

      <div className="product-loading">

        {error}

      </div>

    );

  }

  return (

    <section className="product-page">

      <div className="product-container">

        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={20} />

          Back
        </button>

        <div className="product-grid">

          {/* LEFT */}

          <div className="product-gallery">

            <div className="main-image">

              <img
                src={`http://127.0.0.1:8000${selectedImage}`}
                alt={product.name}
              />

            </div>

            <div className="thumbnail-row">

              {gallery.map((img, index) => (

                <img
                  key={index}
                  src={`http://127.0.0.1:8000${img}`}
                  alt=""
                  className={
                    selectedImage === img
                      ? "active-thumb"
                      : ""
                  }
                  onClick={() => setSelectedImage(img)}
                />

              ))}

            </div>

          </div>

          {/* RIGHT */}

          <div className="product-details">

            <h1>

              {product.name}

            </h1>

            <h2>

              £{product.price}

            </h2>

            <div className="product-meta">

              <p>

                <strong>Category :</strong>

                {product.category?.name}

              </p>

              <p>

                <strong>Brand :</strong>

                {product.brand || "N/A"}

              </p>

              <p>

                <strong>SKU :</strong>

                {product.sku}

              </p>

              <p>

                <strong>Stock :</strong>

                {product.stock}

              </p>

            </div>

            <div className="quantity-box">

              <button onClick={decrease}>

                <Minus size={18} />

              </button>

              <span>

                {quantity}

              </span>

              <button onClick={increase}>

                <Plus size={18} />

              </button>

            </div>

            <button
              className="cart-btn"
              onClick={addToCart}
            >

              <ShoppingCart size={20} />

              Add To Cart

            </button>
                        <div className="product-description">

              <h3>Description</h3>

              <p>
                {product.description ||
                  "Beautiful handcrafted furniture designed with premium quality materials. Built to last and perfect for modern interiors."}
              </p>

            </div>

            {product.sizes &&
              product.sizes.length > 0 && (

              <div className="size-chart">

                <h3>Product Dimensions</h3>

                <table>

                  <thead>

                    <tr>

                      <th>Size</th>
                      <th>Width</th>
                      <th>Depth</th>
                      <th>Height</th>
                      <th>Diameter</th>
                      <th>Capacity</th>

                    </tr>

                  </thead>

                  <tbody>

                    {product.sizes.map((size) => (

                      <tr key={size.id}>

                        <td>{size.size_name}</td>

                        <td>
                          {size.width
                            ? `${size.width} ${size.unit}`
                            : "-"}
                        </td>

                        <td>
                          {size.depth
                            ? `${size.depth} ${size.unit}`
                            : "-"}
                        </td>

                        <td>
                          {size.height
                            ? `${size.height} ${size.unit}`
                            : "-"}
                        </td>

                        <td>
                          {size.diameter
                            ? `${size.diameter} ${size.unit}`
                            : "-"}
                        </td>

                        <td>
                          {size.capacity || "-"}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

            <div className="shipping-box">

              <h3>Delivery Information</h3>

              <ul>

                <li>
                  ✓ Free delivery on orders over £100
                </li>

                <li>
                  ✓ Secure payment
                </li>

                <li>
                  ✓ Easy returns within 14 days
                </li>

                <li>
                  ✓ Carefully packed to prevent damage
                </li>

              </ul>

            </div>

          </div>

        </div>

        <div className="gallery-section">

          <h2>Product Gallery</h2>

          <div className="gallery-grid">

            {gallery.map((img, index) => (

              <img
                key={index}
                src={`http://127.0.0.1:8000${img}`}
                alt=""
                onClick={() =>
                  setSelectedImage(img)
                }
              />

            ))}

          </div>

        </div>

      </div>

      <style>{`
      .product-page{
  width:100%;
  background:#fff;
  padding:60px 20px;
  box-sizing:border-box;
}

.product-container{
  max-width:1280px;
  margin:auto;
}

.back-btn{
  display:flex;
  align-items:center;
  gap:8px;
  margin-bottom:35px;
  background:none;
  border:none;
  color:#2A254B;
  cursor:pointer;
  font-size:16px;
}

.product-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:60px;
  align-items:flex-start;
}

.product-gallery{
  display:flex;
  flex-direction:column;
  gap:20px;
}

.main-image{
  width:100%;
  aspect-ratio:1;
  background:#F9F9F9;
  border-radius:12px;
  overflow:hidden;
}

.main-image img{
  width:100%;
  height:100%;
  object-fit:cover;
}

.thumbnail-row{
  display:flex;
  gap:12px;
  flex-wrap:wrap;
}

.thumbnail-row img{
  width:90px;
  height:90px;
  object-fit:cover;
  cursor:pointer;
  border-radius:8px;
  border:2px solid transparent;
  transition:.3s;
}

.thumbnail-row img:hover{
  transform:scale(1.05);
}

.active-thumb{
  border-color:#2A254B!important;
}

.product-details h1{
  margin:0;
  font-size:42px;
  color:#2A254B;
  font-family:"Clash Display",sans-serif;
}

.product-details h2{
  margin:18px 0 30px;
  font-size:32px;
  font-weight:600;
  color:#2A254B;
}

.product-meta{
  display:grid;
  gap:12px;
  margin-bottom:30px;
}

.product-meta p{
  margin:0;
  color:#505977;
  font-size:16px;
}

.quantity-box{
  display:flex;
  align-items:center;
  gap:20px;
  margin:35px 0;
}

.quantity-box button{
  width:44px;
  height:44px;
  border:none;
  background:#F3F3F3;
  cursor:pointer;
  border-radius:8px;
  display:flex;
  justify-content:center;
  align-items:center;
}

.quantity-box button:hover{
  background:#E8E8E8;
}

.quantity-box span{
  font-size:22px;
  min-width:40px;
  text-align:center;
}

.cart-btn{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:12px;
  width:240px;
  height:58px;
  border:none;
  background:#2A254B;
  color:#fff;
  cursor:pointer;
  border-radius:8px;
  font-size:17px;
  transition:.3s;
}

.cart-btn:hover{
  background:#1d1838;
}

.product-description{
  margin-top:45px;
}

.product-description h3,
.size-chart h3,
.shipping-box h3,
.gallery-section h2{
  margin-bottom:18px;
  color:#2A254B;
}

.product-description p{
  color:#555;
  line-height:1.8;
}

.size-chart{
  margin-top:45px;
}

.size-chart table{
  width:100%;
  border-collapse:collapse;
}

.size-chart th{
  background:#2A254B;
  color:#fff;
  padding:14px;
}

.size-chart td{
  border:1px solid #ECECEC;
  padding:14px;
  text-align:center;
}

.size-chart tbody tr:nth-child(even){
  background:#FAFAFA;
}

.shipping-box{
  margin-top:50px;
  padding:24px;
  background:#F9F9F9;
  border-radius:10px;
}

.shipping-box ul{
  padding-left:18px;
  margin:0;
}

.shipping-box li{
  margin:12px 0;
  color:#555;
}

.gallery-section{
  margin-top:80px;
}

.gallery-grid{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(220px,1fr));
  gap:20px;
}

.gallery-grid img{
  width:100%;
  aspect-ratio:1;
  object-fit:cover;
  border-radius:10px;
  cursor:pointer;
  transition:.35s;
}

.gallery-grid img:hover{
  transform:scale(1.03);
}

.product-loading{
  min-height:70vh;
  display:flex;
  justify-content:center;
  align-items:center;
  font-size:22px;
  color:#2A254B;
}

@media(max-width:992px){

.product-grid{
grid-template-columns:1fr;
gap:40px;
}

.cart-btn{
width:100%;
}

}

@media(max-width:768px){

.product-details h1{
font-size:32px;
}

.product-details h2{
font-size:26px;
}

.thumbnail-row img{
width:70px;
height:70px;
}

.size-chart{
overflow-x:auto;
}

.size-chart table{
min-width:700px;
}

.gallery-grid{
grid-template-columns:repeat(2,1fr);
}

}

@media(max-width:480px){

.product-page{
padding:30px 15px;
}

.gallery-grid{
grid-template-columns:1fr;
}

.back-btn{
margin-bottom:20px;
}

.quantity-box{
justify-content:center;
}

}
`}</style>

</section>

);

}