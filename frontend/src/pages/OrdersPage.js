import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/apiService';
import '../styles/Orders.css';

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10
  });

  useEffect(() => {
    fetchOrders();
  }, [pagination.page]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await orderService.getOrders(pagination.page, pagination.limit);
      setOrders(response.data.orders);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination.total,
        pages: response.data.pagination.pages
      }));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await orderService.cancelOrder(orderId);
        fetchOrders();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to cancel order');
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusClass = `status-${status}`;
    return <span className={`badge ${statusClass}`}>{status}</span>;
  };

  const getPaymentBadge = (status) => {
    const statusClass = `payment-${status}`;
    return <span className={`badge ${statusClass}`}>{status}</span>;
  };

  if (loading && orders.length === 0) {
    return <div className="orders-container"><p>Loading orders...</p></div>;
  }

  return (
    <div className="orders-container">
      <h1>My Orders</h1>
      
      {error && <div className="error-message">{error}</div>}

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>No orders found</p>
          <Link to="/create-order" className="btn-primary">Create New Order</Link>
        </div>
      ) : (
        <>
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.orderId} className="order-card">
                <div className="order-header">
                  <h3>Order ID: {order.orderId}</h3>
                  <div className="order-badges">
                    {getStatusBadge(order.status)}
                    {getPaymentBadge(order.paymentStatus)}
                  </div>
                </div>

                <div className="order-details">
                  <div className="detail-row">
                    <span className="label">Date:</span>
                    <span className="value">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="detail-row">
                    <span className="label">Total Amount:</span>
                    <span className="value">₹{order.finalAmount.toFixed(2)}</span>
                  </div>

                  <div className="detail-row">
                    <span className="label">Items:</span>
                    <span className="value">{order.items.length} item(s)</span>
                  </div>

                  {order.trackingNumber && (
                    <div className="detail-row">
                      <span className="label">Tracking:</span>
                      <span className="value">{order.trackingNumber}</span>
                    </div>
                  )}
                </div>

                <div className="order-actions">
                  <Link to={`/order-detail/${order.orderId}`} className="btn-secondary">
                    View Details
                  </Link>
                  {order.status === 'pending' && (
                    <button
                      onClick={() => handleCancelOrder(order.orderId)}
                      className="btn-danger"
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {pagination.pages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                disabled={pagination.page === 1}
              >
                Previous
              </button>
              <span>Page {pagination.page} of {pagination.pages}</span>
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                disabled={pagination.page === pagination.pages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      <Link to="/create-order" className="btn-primary create-order-btn">
        + Create New Order
      </Link>
    </div>
  );
}

export default OrdersPage;
