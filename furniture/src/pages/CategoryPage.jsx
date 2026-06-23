import { useParams } from "react-router-dom";

const categoryData = {
  "plant-pots": {
    title: "Plant Pots",
    banner: "/plant-pots-banner.jpg",
    products: [
      { id: 1, name: "Modern Pot", price: "£45", image: "/pot1.png" },
      { id: 2, name: "Clay Pot", price: "£35", image: "/pot2.png" },
      { id: 3, name: "Stone Pot", price: "£55", image: "/pot3.png" },
    ],
  },

  ceramics: {
    title: "Ceramics",
    banner: "/ceramics-banner.jpg",
    products: [
      { id: 1, name: "Ceramic Vase", price: "£125", image: "/image3.png" },
      { id: 2, name: "Ceramic Bowl", price: "£85", image: "/bowl.png" },
      { id: 3, name: "Ceramic Set", price: "£180", image: "/set.png" },
    ],
  },

  tables: {
    title: "Tables",
    banner: "/tables-banner.jpg",
    products: [
      { id: 1, name: "Wood Table", price: "£499", image: "/table1.png" },
      { id: 2, name: "Coffee Table", price: "£299", image: "/table2.png" },
    ],
  },

  chairs: {
    title: "Chairs",
    banner: "/chairs-banner.jpg",
    products: [
      { id: 1, name: "Dandy Chair", price: "£250", image: "/chair.png" },
      { id: 2, name: "Luxury Chair", price: "£350", image: "/chair2.png" },
    ],
  },

  crockery: {
    title: "Crockery",
    banner: "/crockery-banner.jpg",
    products: [
      { id: 1, name: "Plate Set", price: "£120", image: "/plate.png" },
      { id: 2, name: "Serving Bowl", price: "£95", image: "/bowl2.png" },
    ],
  },

  tableware: {
    title: "Tableware",
    banner: "/tableware-banner.jpg",
    products: [
      { id: 1, name: "Luxury Spoon Set", price: "£75", image: "/spoon.png" },
      { id: 2, name: "Dining Set", price: "£250", image: "/dining.png" },
    ],
  },

  cutlery: {
    title: "Cutlery",
    banner: "/cutlery-banner.jpg",
    products: [
      { id: 1, name: "Knife Set", price: "£95", image: "/knife.png" },
      { id: 2, name: "Premium Set", price: "£150", image: "/cutlery2.png" },
    ],
  },
};

export default function CategoryPage() {
  const { category } = useParams();

  const data = categoryData[category];

  if (!data) {
    return <h1>Category Not Found</h1>;
  }

  return (
    <>
      <section className="category-page">
        <div
          className="banner"
          style={{
            backgroundImage: `url(${data.banner})`,
          }}
        >
          <h1>{data.title}</h1>
        </div>

        <div className="products-grid">
          {data.products.map((product) => (
            <div
              key={product.id}
              className="product-card"
            >
              <img
                src={product.image}
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p>{product.price}</p>

              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .category-page{
          min-height:100vh;
          background:#fff;
        }

        .banner{
          height:300px;
          background-size:cover;
          background-position:center;
          display:flex;
          align-items:center;
          justify-content:center;
        }

        .banner h1{
          color:white;
          font-size:48px;
          font-family:'Clash Display';
        }

        .products-grid{
          max-width:1280px;
          margin:60px auto;
          padding:0 20px;
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
          gap:24px;
        }

        .product-card{
          display:flex;
          flex-direction:column;
          gap:16px;
        }

        .product-card img{
          width:100%;
          height:350px;
          object-fit:cover;
          background:#F9F9F9;
        }

        .product-card h3{
          margin:0;
          color:#2A254B;
        }

        .product-card p{
          margin:0;
        }

        .product-card button{
          height:50px;
          border:none;
          background:#2A254B;
          color:white;
          cursor:pointer;
        }

        @media(max-width:768px){
          .banner{
            height:220px;
          }

          .banner h1{
            font-size:32px;
          }
        }
      `}</style>
    </>
  );
}