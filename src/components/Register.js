import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const { name, email, password } = formData;
    const registerData = { name, email, password };

    try {
      const response = await fetch('https://dead-man-api.onrender.com/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registerData),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Registration Successful');
        // Redirect to login or dashboard
        navigate('/login');
      } else {
        alert('Registration Failed: ' + data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error registering');
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-semibold text-right mb-6">إنشاء حساب جديد</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="الاسم"
          className="w-full p-2 border border-gray-300 rounded-lg"
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="البريد الإلكتروني"
          className="w-full p-2 border border-gray-300 rounded-lg"
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="كلمة المرور"
          className="w-full p-2 border border-gray-300 rounded-lg"
        />
        <button type="submit" className="w-full py-2 bg-blue-500 text-white rounded-lg">
          تسجيل
        </button>
      </form>
    </div>
  );
};

export default Register;
