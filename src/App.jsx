import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';
import './App.css';

// HomePage Component
function HomePage() {
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div className="home-page">
      <h1>Price Checker</h1>
      <div className="info-section">
        <h2>Welcome to Price Checker</h2>
        <p>This application demonstrates the following concepts:</p>
        <ul>
          <li><strong>Conditional Rendering:</strong> Components display based on user actions</li>
          <li><strong>UseEffects:</strong> Automatic document title updates when navigating</li>
          <li><strong>Routing components:</strong> Navigation using BrowserRouter, Routes, Route, and Link</li>
        </ul>
        <Link to="/price-checker" className="start-button">
          Go to Price Checker
        </Link>
      </div>
    </div>
  );
}

// ProductDetails Component
function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');

  useEffect(() => {
    document.title = 'Product Details';
  }, []);

  const handleCalculate = () => {
    if (productName && quantity && unitPrice) {
      const total = parseFloat(quantity) * parseFloat(unitPrice);
      onCalculate({
        productName,
        quantity: parseFloat(quantity),
        unitPrice: parseFloat(unitPrice),
        total: total.toFixed(2)
      });
    }
  };

  const handleReset = () => {
    setProductName('');
    setQuantity('');
    setUnitPrice('');
    onReset();
  };

  return (
    <div className="product-details">
      <h2>Product Details</h2>
      <div className="form-group">
        <label htmlFor="productName">Product Name:</label>
        <input
          type="text"
          id="productName"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="Enter product name"
        />
      </div>
      <div className="form-group">
        <label htmlFor="quantity">Quantity:</label>
        <input
          type="number"
          id="quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Enter quantity"
          min="0"
        />
      </div>
      <div className="form-group">
        <label htmlFor="unitPrice">Unit Price:</label>
        <input
          type="number"
          id="unitPrice"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
          placeholder="Enter unit price"
          min="0"
          step="0.01"
        />
      </div>
      <div className="button-group">
        <button onClick={handleCalculate} className="calculate-btn">
          Calculate
        </button>
        <button onClick={handleReset} className="reset-btn">
          Reset
        </button>
      </div>
    </div>
  );
}

// BillingDetails Component
function BillingDetails({ productData }) {
  useEffect(() => {
    if (productData) {
      document.title = 'Billing Details';
    } else {
      document.title = 'Product Details';
    }
  }, [productData]);

  if (!productData) {
    return null;
  }

  return (
    <div className="billing-details">
      <h2>Billing Details</h2>
      <div className="billing-info">
        <div className="billing-row">
          <span className="label">Product Name:</span>
          <span className="value">{productData.productName}</span>
        </div>
        <div className="billing-row">
          <span className="label">Quantity:</span>
          <span className="value">{productData.quantity}</span>
        </div>
        <div className="billing-row">
          <span className="label">Unit Price:</span>
          <span className="value">${productData.unitPrice}</span>
        </div>
        <div className="billing-row total">
          <span className="label">Total Price:</span>
          <span className="value">${productData.total}</span>
        </div>
      </div>
    </div>
  );
}

// PriceChecker Component
function PriceChecker() {
  const [productData, setProductData] = useState(null);

  const handleCalculate = (data) => {
    setProductData(data);
  };

  const handleReset = () => {
    setProductData(null);
  };

  return (
    <div className="price-checker">
      <h1>Price Checker</h1>
      <div className="checker-container">
        <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
        <BillingDetails productData={productData} />
      </div>
    </div>
  );
}

// Layout Component
function Layout() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">Price Checker</Link>
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/price-checker" className="nav-link">Price Checker</Link>
            </li>
          </ul>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
