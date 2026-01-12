import React, { useEffect, useState } from "react";
import productService from "../service/productService";
import { useParams, useNavigate } from "react-router-dom";

const EditProduct = () => {
  const [product, setProduct] = useState({
    id: "",
    productName: "",
    description: "",
    price: "",
    status: ""
  });

  const [msg, setMsg] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  // fetch product
  useEffect(() => {
    productService
      .getProductById(id)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const updateProduct = (e) => {
    e.preventDefault();

    productService
      .updateProduct(id, { ...product, price: Number(product.price) })
      .then(() => {
        setMsg("Product Updated Successfully");
        setTimeout(() => navigate("/"), 1500);
      })
      .catch((err) => console.log(err));
  };

  return (
    <>
      {/* 🔥 EDIT PRODUCT ANIMATION STYLES */}
      <style>
        {`
        .pm-bg {
          min-height: 100vh;
          position: relative;
          background: linear-gradient(135deg, #1d4350, #a43931);
          overflow: hidden;
        }

        /* animated grid */
        .pm-bg::before {
          content: "";
          position: absolute;
          width: 200%;
          height: 200%;
          background-image:
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: gridMove 25s linear infinite;
        }

        @keyframes gridMove {
          from { transform: translate(0,0); }
          to { transform: translate(-50px,-50px); }
        }

        /* floating icons */
        .icon {
          position: absolute;
          font-size: 3rem;
          opacity: 0.75;
          animation: floatIcon 18s infinite ease-in-out;
        }

        .icon:nth-child(1) { left: 12%; top: 20%; }
        .icon:nth-child(2) { left: 75%; top: 15%; animation-duration: 22s; }
        .icon:nth-child(3) { left: 25%; top: 70%; animation-duration: 20s; }
        .icon:nth-child(4) { left: 65%; top: 65%; animation-duration: 25s; }

        @keyframes floatIcon {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-70px) rotate(180deg); }
          100% { transform: translateY(0) rotate(360deg); }
        }

        /* animated card */
        .pm-card {
          background: rgba(255,255,255,0.95);
          border-radius: 14px;
          box-shadow: 0 25px 60px rgba(0,0,0,0.45);
          animation: slideFade 1.1s ease;
        }

        @keyframes slideFade {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        `}
      </style>

      <div className="pm-bg">
        {/* floating product icons */}
        <div className="icon">📦</div>
        <div className="icon">🛒</div>
        <div className="icon">📊</div>
        <div className="icon">🏷️</div>

        <div className="container mt-4 position-relative">
          <div className="row">
            <div className="col-md-6 offset-md-3">
              <div className="card pm-card">
                <div className="card-header fs-3 text-center bg-dark text-white">
                  Edit Product
                </div>

                {msg && (
                  <p className="fs-5 text-center text-success mt-3">{msg}</p>
                )}

                <div className="card-body">
                  <form onSubmit={updateProduct}>
                    <div className="mb-3">
                      <label>Product Name</label>
                      <input
                        type="text"
                        name="productName"
                        className="form-control"
                        value={product.productName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label>Description</label>
                      <input
                        type="text"
                        name="description"
                        className="form-control"
                        value={product.description}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label>Price</label>
                      <input
                        type="text"
                        name="price"
                        className="form-control"
                        value={product.price}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label>Status</label>
                      <input
                        type="text"
                        name="status"
                        className="form-control"
                        value={product.status}
                        onChange={handleChange}
                      />
                    </div>

                    <button className="btn btn-primary col-md-12">
                      Update Product
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditProduct;
