import React, { useState, useEffect } from "react";
import productService from "../service/productService";
import { Link } from "react-router-dom";

const Home = () => {
  const [productList, setProductList] = useState([]);
  const [msg, setMsg] = useState("");

  // Chatbot states
  const [chatOpen, setChatOpen] = useState(false);
  const [userMessage, setUserMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { sender: "bot", text: "Hello! I'm your product assistant. How can I help you today?" }
  ]);

  useEffect(() => {
    init();
  }, []);

  const init = () => {
    productService
      .getAllProduct()
      .then((res) => setProductList(res.data))
      .catch((err) => console.error(err));
  };

  const deleteProduct = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    productService.deleteProduct(id)
      .then(() => {
        setMsg("Product Deleted Successfully");
        setProductList(productList.filter(p => p.id !== id)); // remove locally
      })
      .catch((err) => {
        console.error("Delete failed:", err);
        setMsg("Failed to delete product");
      });
  };

  // Chatbot response logic (simple)
  const handleChatSend = () => {
    if (!userMessage.trim()) return;

    const message = { sender: "user", text: userMessage };
    setChatMessages([...chatMessages, message]);

    let botReply = "Sorry, I didn't understand that.";

    const text = userMessage.toLowerCase();
    if (text.includes("hello") || text.includes("hi")) botReply = "Hi there! Welcome to the Product Management System!";
    if (text.includes("how are you")) botReply = "I'm just a chatbot, but I'm doing great!";
    if (text.includes("product")) botReply = "You can add, edit, or delete products using this dashboard.";
    if (text.includes("who are you")) botReply = "I'm your AI assistant for managing products efficiently.";

    setChatMessages([...chatMessages, message, { sender: "bot", text: botReply }]);
    setUserMessage("");
  };

  return (
    <>
      {/* 🔥 HOME + TABLE + CHATBOT ANIMATION STYLES */}
      <style>
        {`
        .pm-bg {
          min-height: 100vh;
          background: linear-gradient(135deg, #141e30, #243b55);
          position: relative;
          overflow: hidden;
        }

        .particle {
          position: absolute;
          width: 8px;
          height: 8px;
          background: rgba(255,255,255,0.5);
          border-radius: 50%;
          animation: floatParticle 12s infinite ease-in-out;
        }

        .particle:nth-child(1){ left:10%; top:30%; }
        .particle:nth-child(2){ left:80%; top:20%; animation-duration:18s;}
        .particle:nth-child(3){ left:30%; top:70%; animation-duration:16s;}
        .particle:nth-child(4){ left:60%; top:60%; animation-duration:20s;}

        @keyframes floatParticle {
          0%{ transform: translateY(0); opacity:0.3;}
          50%{ transform: translateY(-80px); opacity:1;}
          100%{ transform: translateY(0); opacity:0.3;}
        }

        .dashboard-card {
          position: relative;
          background: rgba(255,255,255,0.96);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(0,0,0,0.5);
          animation: dashboardPop 1.2s ease;
        }

        @keyframes dashboardPop {0% { transform: scale(0.9); opacity:0; } 100% { transform: scale(1); opacity:1; }}

        .dashboard-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 16px;
          padding: 2px;
          background: linear-gradient(90deg, #00f260, #0575e6, #00f260);
          background-size: 300% 300%;
          animation: neonBorder 6s linear infinite;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }

        @keyframes neonBorder { 0% { background-position: 0% 50%; } 100% { background-position: 300% 50%; } }

        .dashboard-card::after {
          content:"";
          position:absolute;
          top:0;
          left:-100%;
          width:50%;
          height:100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.4), transparent);
          animation: shimmer 4s infinite;
        }

        @keyframes shimmer {0%{ left:-100%; } 100%{ left:200%; }}

        .dash-title { animation: bounceTitle 1.5s ease; }
        @keyframes bounceTitle { 0%{ transform: translateY(-30px); opacity:0;} 60%{ transform: translateY(10px);} 100%{ transform: translateY(0); opacity:1;} }

        .animated-table { animation: tableFade 1.2s ease; }
        @keyframes tableFade { from { opacity:0; transform: translateY(30px); } to { opacity:1; transform: translateY(0); } }

        .animated-row { opacity: 0; animation: rowSlide 0.6s ease forwards; }
        @keyframes rowSlide { from { opacity:0; transform: translateX(-30px); } to { opacity:1; transform: translateX(0); } }

        .animated-row:nth-child(1){ animation-delay:0.1s; }
        .animated-row:nth-child(2){ animation-delay:0.2s; }
        .animated-row:nth-child(3){ animation-delay:0.3s; }
        .animated-row:nth-child(4){ animation-delay:0.4s; }
        .animated-row:nth-child(5){ animation-delay:0.5s; }

        .animated-row:hover { background: rgba(0,242,96,0.15); transform: scale(1.01); transition: all 0.3s ease; }
        .animated-row a:hover, .animated-row button:hover { transform: scale(1.1); transition: transform 0.2s ease; }

        /* ===== CHATBOT STYLES ===== */
        .chatbot-toggle {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: #0575e6;
          color: white;
          border: none;
          border-radius: 50%;
          width: 60px;
          height: 60px;
          font-size: 1.5rem;
          cursor: pointer;
          box-shadow: 0 5px 15px rgba(0,0,0,0.3);
          z-index: 999;
        }

        .chatbot-box {
          position: fixed;
          bottom: 90px;
          right: 20px;
          width: 300px;
          max-height: 400px;
          background: #141e30;
          color: #fff;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0,0,0,0.5);
          z-index: 999;
        }

        .chatbot-header {
          padding: 10px;
          background: #0575e6;
          font-weight: bold;
          text-align: center;
        }

        .chatbot-body {
          flex: 1;
          padding: 10px;
          overflow-y: auto;
          font-size: 0.9rem;
        }

        .chatbot-message { margin: 5px 0; }
        .chatbot-message.user { text-align: right; color: #00f260; }
        .chatbot-message.bot { text-align: left; color: #fff; }

        .chatbot-input {
          display: flex;
          border-top: 1px solid #444;
        }
        .chatbot-input input {
          flex: 1;
          padding: 5px 10px;
          border: none;
          outline: none;
          background: #1e2a47;
          color: #fff;
        }
        .chatbot-input button {
          padding: 5px 10px;
          border: none;
          background: #00f260;
          color: #141e30;
          cursor: pointer;
        }
        `}
      </style>

      <div className="pm-bg">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>

        <div className="container mt-4">
          <div className="row">
            <div className="col-md-12">
              <div className="dashboard-card">
                <div className="card-header bg-dark text-white text-center fs-3 dash-title">
                  🚀 Product Management Dashboard
                  {msg && <p className="fs-5 text-success mt-2">{msg}</p>}
                </div>

                <div className="card-body">
                  <table className="table table-hover animated-table">
                    <thead>
                      <tr>
                        <th>Sr.no.</th>
                        <th>Product Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productList.map((p, i) => (
                        <tr key={p.id} className="animated-row">
                          <td>{i + 1}</td>
                          <td>{p.productName}</td>
                          <td>{p.description}</td>
                          <td>{p.price}</td>
                          <td>{p.status}</td>
                          <td>
                            <Link
                              to={`editProduct/${p.id}`}
                              className="btn btn-sm btn-primary"
                            >
                              Edit
                            </Link>
                            <button
                              className="btn btn-sm btn-danger ms-2"
                              onClick={() => deleteProduct(p.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* ===== CHATBOT WIDGET ===== */}
        <button
          className="chatbot-toggle"
          onClick={() => setChatOpen(!chatOpen)}
        >
          💬
        </button>

        {chatOpen && (
          <div className="chatbot-box">
            <div className="chatbot-header">AI Assistant</div>
            <div className="chatbot-body">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`chatbot-message ${msg.sender}`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
            <div className="chatbot-input">
              <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                placeholder="Type a message..."
                onKeyDown={(e) => e.key === "Enter" && handleChatSend()}
              />
              <button onClick={handleChatSend}>Send</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
