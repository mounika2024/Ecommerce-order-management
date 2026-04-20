import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderService } from '../services/apiService';
import '../styles/OrderDetail.css';

function OrderDetailPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrderDetail();
  }, [orderId]);

  const fetchOrderDetail = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await orderService.getOrderById(orderId);
      setOrder(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch order details');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async () => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await orderService.cancelOrder(orderId);
        fetchOrderDetail(); // Refresh the order details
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

  if (loading) {
    return <div className="order-detail-container"><p>Loading order details...</p></div>;
  }

  if (error) {
    return (
      <div className="order-detail-container">
        <div className="error-message">{error}</div>
        <Link to="/orders" className="btn-secondary">Back to Orders</Link>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="order-detail-container">
        <div className="error-message">Order not found</div>
        <Link to="/orders" className="btn-secondary">Back to Orders</Link>
      </div>
    );
  }

  return (
    <div className="order-detail-container">
      <div className="order-detail-header">
        <h1>Order Details</h1>
        <Link to="/orders" className="btn-secondary">← Back to Orders</Link>
      </div>

      <div className="order-detail-card">
        <div className="order-info">
          <div className="order-id-section">
            <h2>Order ID: {order.orderId}</h2>
            <div className="order-badges">
              {getStatusBadge(order.status)}
              {getPaymentBadge(order.paymentStatus)}
            </div>
          </div>

          <div className="order-meta">
            <div className="meta-item">
              <span className="label">Order Date:</span>
              <span className="value">{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="meta-item">
              <span className="label">Last Updated:</span>
              <span className="value">{new Date(order.updatedAt).toLocaleDateString()}</span>
            </div>
            {order.trackingNumber && (
              <div className="meta-item">
                <span className="label">Tracking Number:</span>
                <span className="value">{order.trackingNumber}</span>
              </div>
            )}
          </div>
        </div>

        <div className="order-items-section">
          <h3>Order Items</h3>
          <div className="items-list">
            {order.items.map((item, index) => (
              <div key={index} className="item-card">
                <div className="item-info">
                  <h4>{item.productName}</h4>
                  <p className="product-id">Product ID: {item.productId}</p>
                </div>
                <div className="item-details">
                  <div className="detail">
                    <span className="label">Quantity:</span>
                    <span className="value">{item.quantity}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Price:</span>
                    <span className="value">₹{item.price.toFixed(2)}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Subtotal:</span>
                    <span className="value">₹{(item.quantity * item.price).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="order-summary-section">
          <h3>Order Summary</h3>
          <div className="summary-details">
            <div className="summary-row">
              <span className="label">Items Total:</span>
              <span className="value">₹{order.totalAmount.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span className="label">Tax:</span>
              <span className="value">₹{order.tax.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span className="label">Discount:</span>
              <span className="value">-₹{order.discount.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span className="label">Final Amount:</span>
              <span className="value">₹{order.finalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="payment-info-section">
          <h3>Payment Information</h3>
          <div className="payment-details">
            <div className="detail">
              <span className="label">Payment Method:</span>
              <span className="value">{order.paymentMethod.replace('_', ' ').toUpperCase()}</span>
            </div>
            <div className="detail">
              <span className="label">Payment Status:</span>
              {getPaymentBadge(order.paymentStatus)}
            </div>
          </div>
        </div>

        <div className="shipping-address-section">
          <h3>Shipping Address</h3>
          <div className="address-details">
            <p>{order.shippingAddress.street}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
            <p>{order.shippingAddress.country}</p>
            <p><strong>Phone:</strong> {order.shippingAddress.phone}</p>
          </div>
        </div>

        {order.notes && (
          <div className="notes-section">
            <h3>Order Notes</h3>
            <p>{order.notes}</p>
          </div>
        )}

        <div className="order-actions">
          {order.status === 'pending' && (
            <button
              onClick={handleCancelOrder}
              className="btn-danger"
            >
              Cancel Order
            </button>
          )}
          <Link to="/orders" className="btn-secondary">Back to Orders</Link>
        </div>
      </div>
    </div>
  );
}

export default OrderDetailPage;