import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="App">
      <h1>Contact</h1>
      {submitted ? (
        <p>Thank you for your message, {form.name || 'friend'}!</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '0 auto', textAlign: 'left' }}>
          <div style={{ marginBottom: '1rem' }}>
            <label>Name:<br />
              <input type="text" name="name" value={form.name} onChange={handleChange} required style={{ width: '100%' }} />
            </label>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Email:<br />
              <input type="email" name="email" value={form.email} onChange={handleChange} required style={{ width: '100%' }} />
            </label>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Message:<br />
              <textarea name="message" value={form.message} onChange={handleChange} required style={{ width: '100%' }} />
            </label>
          </div>
          <button type="submit" style={{ background: '#38b2ac', color: '#fff', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '0.5rem', fontSize: '1rem', cursor: 'pointer' }}>Send</button>
        </form>
      )}
    </div>
  );
}
