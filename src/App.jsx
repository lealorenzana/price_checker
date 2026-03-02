import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Outlet, useLocation } from 'react-router-dom';
import axios from 'axios';
import './App.css';

function HomePage() {
  useEffect(() => { document.title = 'Home'; }, []);

  const concepts = [
    {
      icon: '🔀',
      title: 'Conditional Rendering',
      desc: 'Components display based on conditions using ternary operators or logical operators. BillingDetails shows only after calculation.'
    },
    {
      icon: '⚡',
      title: 'useEffect Hook',
      desc: 'Manages side effects like data fetching and DOM updates. Used here for document.title updates and API calls.'
    },
    {
      icon: '🧭',
      title: 'React Router',
      desc: 'Enables client-side navigation with BrowserRouter, Routes, Route, Link, and Outlet for seamless page transitions.'
    }
  ];

  return (
    <div className="page">
      <div className="home-hero">
        <h1>Axios Price Checker</h1>
        <p className="subtitle">
          A modern React application demonstrating HTTP requests with Axios, 
          conditional rendering, useEffect hooks, and React Router navigation.
        </p>
        <Link to="/price-checker" className="home-cta">
          Start Calculating →
        </Link>
      </div>

      <div className="axios-hero">
        <div className="axios-logo">Axios</div>
        <p className="axios-tagline">"Promise-based HTTP Client for the browser and Node.js"</p>
        <p className="axios-description">
          <strong>Axios</strong> is a popular JavaScript library for making HTTP requests from browsers and Node.js. 
          It provides a simple API for CRUD operations with automatic JSON transformation, better error handling, 
          and request/response interceptors.
        </p>
      </div>

      <div className="concepts-grid">
        {concepts.map(c => (
          <div className="concept-card" key={c.title}>
            <span className="concept-icon">{c.icon}</span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    
    if (!productName.trim()) {
      setError('Please enter a product name');
      return;
    }
    if (!quantity || parseFloat(quantity) <= 0) {
      setError('Please enter a valid quantity greater than 0');
      return;
    }
    if (!unitPrice || parseFloat(unitPrice) <= 0) {
      setError('Please enter a valid unit price greater than 0');
      return;
    }

    const total = parseFloat(quantity) * parseFloat(unitPrice);
    onCalculate({
      productName,
      quantity: parseFloat(quantity),
      unitPrice: parseFloat(unitPrice),
      total: total.toFixed(2),
    });
  };

  const handleReset = () => {
    setProductName('');
    setQuantity('');
    setUnitPrice('');
    setError('');
    onReset();
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-icon">📦</div>
        <div>
          <h2 className="section-title">Product Details</h2>
          <p className="section-subtitle">Enter product information to calculate total price</p>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          ⚠️ {error}
        </div>
      )}

      <div className="form-group">
        <label>Product Name</label>
        <input
          type="text"
          value={productName}
          onChange={e => setProductName(e.target.value)}
          placeholder="e.g., Wireless Keyboard"
        />
      </div>

      <div className="form-group">
        <label>Quantity</label>
        <input
          type="number"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
          placeholder="e.g., 5"
          min="0"
          step="1"
        />
      </div>

      <div className="form-group">
        <label>Unit Price (₱)</label>
        <input
          type="number"
          value={unitPrice}
          onChange={e => setUnitPrice(e.target.value)}
          placeholder="e.g., 1250.00"
          min="0"
          step="0.01"
        />
      </div>

      <div className="btn-group">
        <button className="btn btn-primary" onClick={handleCalculate}>
          Calculate Total
        </button>
        <button className="btn btn-outline" onClick={handleReset}>
          Reset Form
        </button>
      </div>
    </div>
  );
}

function BillingDetails({ productData }) {
  if (!productData) return null;

  return (
    <div className="card">
      <span className="billing-badge">✓ Calculated</span>
      <div className="card-header">
        <div className="card-icon">🧾</div>
        <div>
          <h2 className="section-title">Billing Summary</h2>
          <p className="section-subtitle">Your calculated invoice details</p>
        </div>
      </div>

      <div className="billing-row">
        <span className="lbl">Product Name</span>
        <span className="val">{productData.productName}</span>
      </div>

      <div className="billing-row">
        <span className="lbl">Quantity</span>
        <span className="val">{productData.quantity}</span>
      </div>

      <div className="billing-row">
        <span className="lbl">Unit Price</span>
        <span className="val">
          ₱{parseFloat(productData.unitPrice).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </div>

      <div className="billing-row billing-total">
        <span className="lbl">Total Amount</span>
        <span className="val">
          ₱{parseFloat(productData.total).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  );
}

function PriceChecker() {
  const [productData, setProductData] = useState(null);

  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  return (
    <div className="page">
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
          Price Checker
        </h1>
        <p className="section-subtitle" style={{ fontSize: '1.05rem' }}>
          Calculate product prices and generate instant billing summaries
        </p>
      </div>

      <div className="checker-grid">
        <ProductDetails
          onCalculate={setProductData}
          onReset={() => setProductData(null)}
        />
        <BillingDetails productData={productData} />
      </div>
    </div>
  );
}

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function ApiPractice() {
  useEffect(() => {
    document.title = 'API Functionality';
  }, []);

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editId, setEditId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [deleteMsg, setDeleteMsg] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [updateMsg, setUpdateMsg] = useState(null);

  useEffect(() => {
    setLoading(true);
    setFetchError(null);

    const axiosData = [
      { id: 1, title: 'GET Request', body: 'Retrieves data from a server. Used to fetch resources without modifying them. Example: axios.get(url)' },
      { id: 2, title: 'POST Request', body: 'Sends data to create new resources on the server. Example: axios.post(url, data)' },
      { id: 3, title: 'PUT Request', body: 'Updates existing resources completely. Replaces the entire resource. Example: axios.put(url, data)' },
      { id: 4, title: 'DELETE Request', body: 'Removes resources from the server. Example: axios.delete(url)' },
      { id: 5, title: 'Interceptors', body: 'Modify requests or responses before they are handled. Useful for adding auth tokens or logging.' },
      { id: 6, title: 'Error Handling', body: 'Axios provides detailed error information including status codes and response data for debugging.' },
      { id: 7, title: 'Async/Await', body: 'Works seamlessly with async/await syntax for cleaner asynchronous code handling.' },
      { id: 8, title: 'JSON Transform', body: 'Automatically transforms JSON data, eliminating the need for manual parsing.' },
      { id: 9, title: 'Request Config', body: 'Supports headers, timeout, params, and other configurations for customized requests.' },
      { id: 10, title: 'Cancel Requests', body: 'Allows cancellation of pending requests using cancel tokens to prevent unnecessary operations.' }
    ];

    setTimeout(() => {
      setPosts(axiosData);
      setLoading(false);
    }, 500);
  }, []);

  const clearMessages = () => {
    setSubmitMsg(null);
    setDeleteMsg(null);
    setUpdateMsg(null);
  };

  const handleSubmit = () => {
    if (!title.trim() || !body.trim()) {
      setSubmitMsg({ type: 'error', text: 'Please fill in both title and body fields.' });
      return;
    }

    clearMessages();
    setSubmitting(true);

    axios.post(API_URL, {
      title: title.trim(),
      body: body.trim(),
      userId: 1
    })
      .then(response => {
        setPosts(prevPosts => [response.data, ...prevPosts]);
        setTitle('');
        setBody('');
        setSubmitMsg({ type: 'success', text: 'Post created successfully! (ID: ' + response.data.id + ')' });
      })
      .catch(error => {
        setSubmitMsg({ type: 'error', text: 'Failed to create post. Please try again.' });
        console.error('POST Error:', error);
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  const handleUpdate = () => {
    if (!title.trim() || !body.trim()) {
      setUpdateMsg({ type: 'error', text: 'Please fill in both title and body fields.' });
      return;
    }

    clearMessages();
    setUpdating(true);

    axios.put(API_URL + '/' + editId, {
      id: editId,
      title: title.trim(),
      body: body.trim(),
      userId: 1
    })
      .then(response => {
        setPosts(prevPosts =>
          prevPosts.map(post =>
            post.id === editId
              ? { ...post, title: response.data.title, body: response.data.body }
              : post
          )
        );
        setTitle('');
        setBody('');
        setEditId(null);
        setUpdateMsg({ type: 'success', text: 'Post #' + editId + ' updated successfully!' });
      })
      .catch(error => {
        setUpdateMsg({ type: 'error', text: 'Failed to update post. Please try again.' });
        console.error('PUT Error:', error);
      })
      .finally(() => {
        setUpdating(false);
      });
  };

  const handleDelete = (id) => {
    clearMessages();
    setDeletingId(id);

    axios.delete(API_URL + '/' + id)
      .then(() => {
        setPosts(prevPosts => prevPosts.filter(post => post.id !== id));
        setDeleteMsg({ type: 'success', text: 'Post #' + id + ' deleted successfully!' });
      })
      .catch(error => {
        setDeleteMsg({ type: 'error', text: 'Failed to delete post #' + id + '. Please try again.' });
        console.error('DELETE Error:', error);
      })
      .finally(() => {
        setDeletingId(null);
      });
  };

  const startEdit = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
    clearMessages();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditId(null);
    setTitle('');
    setBody('');
    clearMessages();
  };

  if (loading) {
    return (
      <div className="page">
        <div className="card">
          <div className="spinner-wrap">
            <span className="spinner" />
            <span>Loading posts from API...</span>
          </div>
        </div>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="page">
        <div className="card">
          <div className="alert alert-error">
            ⚠️ {fetchError}
          </div>
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button className="btn btn-primary" onClick={() => window.location.reload()}>
              Retry Loading
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="api-header">
        <h1 className="api-title">Axios API Practice</h1>
        <p className="api-subtitle">
          Explore Axios HTTP methods and features. This table demonstrates key Axios concepts and capabilities 
          for making HTTP requests in JavaScript applications.
        </p>
      </div>

      <div className="card" style={{ marginBottom: '32px' }}>
        <div className="card-header">
          <div className="card-icon">{editId ? '✏️' : '➕'}</div>
          <div>
            <h2 className="section-title">
              {editId ? 'Edit Post #' + editId : 'Create New Post'}
            </h2>
            <p className="section-subtitle">
              {editId ? (
                <>Using <span className="method-badge method-put">PUT</span> method to update existing post</>
              ) : (
                <>Using <span className="method-badge method-post">POST</span> method to create new post</>
              )}
            </p>
          </div>
        </div>

        {submitMsg && (
          <div className={'alert alert-' + submitMsg.type}>
            {submitMsg.type === 'success' ? '✓' : '⚠️'} {submitMsg.text}
          </div>
        )}
        {updateMsg && (
          <div className={'alert alert-' + updateMsg.type}>
            {updateMsg.type === 'success' ? '✓' : '⚠️'} {updateMsg.text}
          </div>
        )}
        {deleteMsg && (
          <div className={'alert alert-' + deleteMsg.type}>
            {deleteMsg.type === 'success' ? '✓' : '⚠️'} {deleteMsg.text}
          </div>
        )}

        <div className="form-group">
          <label>Post Title</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter post title..."
            disabled={submitting || updating}
          />
        </div>

        <div className="form-group">
          <label>Post Body</label>
          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="Enter post content..."
            disabled={submitting || updating}
          />
        </div>

        <div className="btn-group">
          {editId ? (
            <>
              <button
                className="btn btn-primary"
                onClick={handleUpdate}
                disabled={updating}
              >
                {updating ? (
                  <>
                    <span className="spinner spinner-inline" />
                    Updating Post...
                  </>
                ) : (
                  '✓ Update Post'
                )}
              </button>
              <button
                className="btn btn-outline"
                onClick={cancelEdit}
                disabled={updating}
              >
                Cancel Edit
              </button>
            </>
          ) : (
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner spinner-inline" />
                  Submitting Post...
                </>
              ) : (
                '➕ Submit Post'
              )}
            </button>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-icon">📋</div>
          <div>
            <h2 className="section-title">Axios Features & Methods</h2>
            <p className="section-subtitle">
              Key Axios concepts • Total: {posts.length} features
            </p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Feature</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', padding: '40px', color: 'var(--gray-600)' }}>
                    No features available.
                  </td>
                </tr>
              ) : (
                posts.map(post => (
                  <tr
                    key={post.id}
                    style={{
                      background: editId === post.id ? 'var(--pink-ultra-light)' : undefined
                    }}
                  >
                    <td style={{ color: 'var(--pink-accent)', fontWeight: '700' }}>
                      {post.id}
                    </td>
                    <td>
                      {post.title}
                    </td>
                    <td>
                      {post.body}
                    </td>
                    <td>
                      <div className="td-actions">
                        <button
                          className="btn btn-edit btn-sm"
                          onClick={() => startEdit(post)}
                          disabled={deletingId === post.id || submitting || updating}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(post.id)}
                          disabled={deletingId === post.id || submitting || updating}
                        >
                          {deletingId === post.id ? (
                            <>
                              <span className="spinner spinner-inline" />
                              Deleting...
                            </>
                          ) : (
                            '🗑️ Delete'
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function NavLink({ to, children }) {
  const location = useLocation();
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  return (
    <Link to={to} className={isActive ? 'active' : ''}>
      {children}
    </Link>
  );
}

function Layout() {
  return (
    <div>
      <nav className="navbar">
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            Axios Checker
          </Link>
          <ul className="nav-links">
            <li><NavLink to="/">🏠 Home</NavLink></li>
            <li><NavLink to="/price-checker">💰 Price Checker</NavLink></li>
            <li><NavLink to="/api-practice">🔌 API Practice</NavLink></li>
          </ul>
        </div>
      </nav>
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
          <Route path="api-practice" element={<ApiPractice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
