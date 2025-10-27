'use client';
import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-12">Contact Us</h1>
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-lg shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="mb-6">
            <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="border-grey500 shadow appearance-none border rounded w-full py-3 px-4 bg-gray-50 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-[#6C31FF] focus:border-transparent"
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="border-grey500 shadow appearance-none border rounded w-full py-3 px-4 bg-gray-50 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-[#6C31FF] focus:border-transparent"
              required
            />
          </div>
          <div className="mb-8">
            <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className="border-grey500 shadow appearance-none border rounded w-full py-3 px-4 bg-gray-50 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-[#6C31FF] focus:border-transparent"
              required
            />
          </div>
          <div className="flex justify-center pb-4">
            <button
              type="submit"
              className="bg-[#6C31FF] hover:bg-[#5626D5] text-white font-bold py-3 px-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C31FF] focus:ring-offset-2 transition duration-150 ease-in-out"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;