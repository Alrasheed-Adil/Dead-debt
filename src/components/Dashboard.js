import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';  // Import useNavigate for redirection
import Navbar from './Navbar';
import Footer from './Footer';

const Dashboard = () => {
  const [debts, setDebts] = useState([]);
  const [loading, setLoading] = useState(true);  // State to manage loading state
  const [error, setError] = useState(null);      // State to manage errors
  const navigate = useNavigate();  // Hook to programmatically navigate

  useEffect(() => {
    // Fetch debts from the API (ensure authentication)
    fetch('http://localhost:5000/api/debts', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch debts');
        }
        return response.json();
      })
      .then(data => {
        setDebts(data);
        setLoading(false);  // Data loaded, set loading to false
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);  // Set loading to false on error
      });
  }, []);

  // Handle logout
  const handleLogout = () => {
    // Remove the token from localStorage
    localStorage.removeItem('token');
    // Redirect to the login page
    navigate('/login');
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-3xl font-semibold text-right mb-6">قائمة الديون</h1>

        {/* Logout button */}
        <button 
          onClick={handleLogout} 
          className="px-6 py-2 bg-red-500 text-white rounded-lg mt-4 mb-4">
          تسجيل الخروج
        </button>

        {/* Loading and Error Handling */}
        {loading ? (
          <div className="text-center text-lg">جارٍ التحميل...</div>
        ) : error ? (
          <div className="text-center text-lg text-red-500">خطأ: {error}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {debts.length > 0 ? (
              debts.map(debt => (
                <div key={debt._id} className="bg-white p-6 rounded-lg shadow-lg">
                  <h2 className="text-xl font-semibold text-right">{debt.personName}</h2>
                  
                  {/* Contact Information */}
                  <div className="mt-2 text-right">
                    <strong>رقم الهاتف:</strong> {debt.contactDetails.phone}
                  </div>
                  <div className="text-right">
                    <strong>البريد الإلكتروني:</strong> {debt.contactDetails.email}
                  </div>
                  <div className="text-right">
                    <strong>الموقع:</strong> {debt.contactDetails.location || 'غير محدد'}
                  </div>

                  {/* Amanah (Amount and Item) */}
                  <div className="text-right mt-2">
                    <strong>قيمة الأمانة:</strong> {debt.amanah.amount} {debt.amanah.item}
                  </div>

                  {/* Date and Debt Type */}
                  <div className="text-right mt-2">
                    <strong>تاريخ الدين:</strong> {new Date(debt.date).toLocaleDateString()}
                  </div>
                  <div className="text-right mt-2">
                    <strong>نوع الدين:</strong> {debt.debtType === 'Lender' ? 'دائن' : 'مديون'}
                  </div>

                  {/* Description */}
                  {debt.description && (
                    <div className="text-right mt-2">
                      <strong>وصف:</strong> {debt.description}
                    </div>
                  )}

                  {/* Witness Information */}
                  {debt.witnessDetails.witnessName && (
                    <div className="text-right mt-2">
                      <strong>اسم الشاهد:</strong> {debt.witnessDetails.witnessName}
                    </div>
                  )}
                  {debt.witnessDetails.contact && (
                    <div className="text-right mt-2">
                      <strong>تفاصيل الشاهد:</strong> {debt.witnessDetails.contact}
                    </div>
                  )}

                  {/* Images (Contract, Signature, Proof) */}
                  {debt.images.contract && (
                    <div className="text-right mt-2">
                      <strong>العقد:</strong> <a href={debt.images.contract} className="text-blue-500">عرض العقد</a>
                    </div>
                  )}
                  {debt.images.signature && (
                    <div className="text-right mt-2">
                      <strong>التوقيع:</strong> <a href={debt.images.signature} className="text-blue-500">عرض التوقيع</a>
                    </div>
                  )}
                  {debt.images.proof && (
                    <div className="text-right mt-2">
                      <strong>الإثبات:</strong> <a href={debt.images.proof} className="text-blue-500">عرض الإثبات</a>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center text-lg text-gray-500">لا توجد ديون لعرضها</div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
