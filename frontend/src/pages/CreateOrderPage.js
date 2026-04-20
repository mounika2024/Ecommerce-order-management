import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/apiService';
import '../styles/CreateOrder.css';

function CreateOrderPage() {
  const [formData, setFormData] = useState({
    items: [{ productId: '', productName: '', quantity: 1, price: 0 }],
    tax: 0,
    discount: 0,
    paymentMethod: 'credit_card',
    shippingAddress: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      phone: ''
    },
    notes: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index] = {
      ...newItems[index],
      [field]: field === 'quantity' || field === 'price' ? parseFloat(value) : value
    };
    setFormData(prev => ({
      ...prev,
      items: newItems
    }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { productId: '', productName: '', quantity: 1, price: 0 }]
    }));
  };

  const removeItem = (index) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      shippingAddress: {
        ...prev.shippingAddress,
        [name]: value
      }
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'tax' || name === 'discount' ? parseFloat(value) : value
    }));
  };

  const calculateTotal = () => {
    const itemsTotal = formData.items.reduce((sum, item) => {
      return sum + (item.quantity * item.price);
    }, 0);
    return itemsTotal + formData.tax - formData.discount;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.items.some(item => !item.productId || !item.productName || item.quantity <= 0 || item.price <= 0)) {
      setError('All items must have valid product ID, name, quantity, and price');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await orderService.createOrder(formData);
      setSuccessMessage(`Order created successfully! Order ID: ${response.data.orderId}`);
      setTimeout(() => {
        window.location.href = '/orders';
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = calculateTotal();

  return (
    <div className="create-order-container">
      <h1>Create New Order</h1>
      
      {error && <div className="error-message">{error}</div>}
      {successMessage && <div className="success-message">{successMessage}</div>}

      <form onSubmit={handleSubmit} className="order-form">
        {/* Items Section */}
        <section className="form-section">
          <h2>Order Items</h2>
          
          {formData.items.map((item, index) => (
            <div key={index} className="item-card">
              <div className="item-number">Item {index + 1}</div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Product ID:</label>
                  <input
                    type="text"
                    value={item.productId}
                    onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                    placeholder="e.g., PROD-001"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Product Name:</label>
                  <input
                    type="text"
                    value={item.productName}
                    onChange={(e) => handleItemChange(index, 'productName', e.target.value)}
                    placeholder="e.g., Laptop"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Quantity:</label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Price (₹):</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.price}
                    onChange={(e) => handleItemChange(index, 'price', e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Subtotal:</label>
                  <div className="subtotal">₹{(item.quantity * item.price).toFixed(2)}</div>
                </div>
              </div>

              {formData.items.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="btn-remove"
                >
                  Remove Item
                </button>
              )}
            </div>
          ))}

          <button type="button" onClick={addItem} className="btn-secondary">
            + Add Item
          </button>
        </section>

        {/* Charges Section */}
        <section className="form-section">
          <h2>Order Charges</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="tax">Tax (₹):</label>
              <input
                type="number"
                id="tax"
                name="tax"
                min="0"
                step="0.01"
                value={formData.tax}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="discount">Discount (₹):</label>
              <input
                type="number"
                id="discount"
                name="discount"
                min="0"
                step="0.01"
                value={formData.discount}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="total-box">
            <h3>Total Amount: ₹{totalAmount.toFixed(2)}</h3>
          </div>
        </section>

        {/* Payment Method */}
        <section className="form-section">
          <h2>Payment Method</h2>
          
          <div className="form-group">
            <label htmlFor="paymentMethod">Select Payment Method:</label>
            <select
              id="paymentMethod"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
            >
              <option value="credit_card">Credit Card</option>
              <option value="debit_card">Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="upi">UPI</option>
              <option value="cash_on_delivery">Cash on Delivery</option>
            </select>
          </div>
        </section>

        {/* Shipping Address */}
        <section className="form-section">
          <h2>Shipping Address</h2>
          
          <div className="form-group">
            <label htmlFor="street">Street Address:</label>
            <input
              type="text"
              id="street"
              name="street"
              value={formData.shippingAddress.street}
              onChange={handleAddressChange}
              placeholder="Enter street address"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City:</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.shippingAddress.city}
                onChange={handleAddressChange}
                placeholder="Enter city"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="state">State:</label>
              <input
                type="text"
                id="state"
                name="state"
                value={formData.shippingAddress.state}
                onChange={handleAddressChange}
                placeholder="Enter state"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="zipCode">Zip Code:</label>
              <input
                type="text"
                id="zipCode"
                name="zipCode"
                value={formData.shippingAddress.zipCode}
                onChange={handleAddressChange}
                placeholder="Enter zip code"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="country">Country:</label>
              <input
                type="text"
                id="country"
                name="country"
                value={formData.shippingAddress.country}
                onChange={handleAddressChange}
                placeholder="Enter country"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone:</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.shippingAddress.phone}
                onChange={handleAddressChange}
                placeholder="Enter phone number"
                required
              />
            </div>
          </div>
        </section>

        {/* Notes */}
        <section className="form-section">
          <h2>Additional Notes</h2>
          
          <div className="form-group">
            <label htmlFor="notes">Order Notes:</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any special instructions or notes for the order"
              rows="4"
            />
          </div>
        </section>

        {/* Submit Button */}
        <div className="form-actions">
          <Link to="/orders" className="btn-secondary">Cancel</Link>
          <button type="submit" disabled={loading} className="btn-primary" style={{ fontSize: '16px', padding: '10px 30px' }}>
            {loading ? 'Creating Order...' : 'Create Order'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateOrderPage;
