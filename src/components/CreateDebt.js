import React, { useState } from 'react';

const CreateDebt = () => {
  const [formData, setFormData] = useState({
    personName: '',
    contactDetails: { phone: '', email: '', location: '' },
    amanah: { amount: '', item: '' },
    date: '',
    debtType: '',
    images: { contract: '', signature: '', proof: '' },
    description: '',
    witnessDetails: { witnessName: '', contact: '' },
  });

  // Handle input field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    const nameParts = name.split('.');  // Split name for nested objects

    if (nameParts.length === 1) {
      setFormData({ ...formData, [name]: value });
    } else {
      setFormData({
        ...formData,
        [nameParts[0]]: {
          ...formData[nameParts[0]],
          [nameParts[1]]: value,
        },
      });
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://dead-man-api.onrender.com/api/debts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(formData),  // Send the form data as JSON
      });

      const data = await response.json();

      if (response.ok) {
        alert('Debt created successfully!');
        // Redirect to another page or reset the form as needed
      } else {
        alert('Error creating debt: ' + data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error creating debt');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-semibold text-right">إضافة دين جديد</h1>
      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        <input
          type="text"
          name="personName"
          value={formData.personName}
          onChange={handleChange}
          placeholder="اسم الشخص"
          className="w-full p-2 border rounded-lg"
        />
        
        <input
          type="text"
          name="contactDetails.phone"
          value={formData.contactDetails.phone}
          onChange={handleChange}
          placeholder="رقم الهاتف"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="email"
          name="contactDetails.email"
          value={formData.contactDetails.email}
          onChange={handleChange}
          placeholder="البريد الإلكتروني"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="text"
          name="contactDetails.location"
          value={formData.contactDetails.location}
          onChange={handleChange}
          placeholder="الموقع"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="number"
          name="amanah.amount"
          value={formData.amanah.amount}
          onChange={handleChange}
          placeholder="قيمة الأمانة"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="text"
          name="amanah.item"
          value={formData.amanah.item}
          onChange={handleChange}
          placeholder="نوع الأمانة (مثال: لابتوب)"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
        />

        <select
          name="debtType"
          value={formData.debtType}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
        >
          <option value="">اختر نوع الدين</option>
          <option value="Lender">دائن</option>
          <option value="Borrower">مديون</option>
        </select>

        <input
          type="text"
          name="images.contract"
          value={formData.images.contract}
          onChange={handleChange}
          placeholder="رابط العقد"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="text"
          name="images.signature"
          value={formData.images.signature}
          onChange={handleChange}
          placeholder="رابط التوقيع"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="text"
          name="images.proof"
          value={formData.images.proof}
          onChange={handleChange}
          placeholder="رابط الإثبات"
          className="w-full p-2 border rounded-lg"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="وصف وتعليق (اختياري)"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="text"
          name="witnessDetails.witnessName"
          value={formData.witnessDetails.witnessName}
          onChange={handleChange}
          placeholder="اسم الشاهد"
          className="w-full p-2 border rounded-lg"
        />

        <input
          type="text"
          name="witnessDetails.contact"
          value={formData.witnessDetails.contact}
          onChange={handleChange}
          placeholder="تفاصيل الشاهد (مثل رقم الهاتف)"
          className="w-full p-2 border rounded-lg"
        />

        <button type="submit" className="px-6 py-2 bg-blue-500 text-white rounded-lg">
          حفظ
        </button>
      </form>
    </div>
  );
};

export default CreateDebt;
