import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div>
      <Navbar />

    <div className="bg-gray-50">
      {/* Header Section */}
      <header className="bg-blue-500 text-white text-center py-12">
        <h1 className="text-4xl font-bold mb-4">منصة الديون</h1>
        <p className="text-lg mb-6">تطبيق لمساعدتك في تسجيل وتتبع ديونك والتأكد من سدادها</p>
        <div>
          <Link 
            to="/login" 
            className="bg-white text-blue-500 px-6 py-3 rounded-lg mr-4 hover:bg-gray-100 transition">
            تسجيل الدخول
          </Link>
          <Link 
            to="/register" 
            className="bg-white text-blue-500 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
            إنشاء حساب
          </Link>
        </div>
      </header>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold text-center mb-6">مميزات التطبيق</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">إضافة الديون</h3>
            <p>قم بتسجيل كافة ديونك، مع التفاصيل الضرورية مثل الاسم، المبلغ، والتاريخ.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">إدارة سداد الديون</h3>
            <p>تابع حالة ديونك وكن على اطلاع دائم بكل ما يتعلق بالسداد.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">سهولة الوصول</h3>
            <p>الوصول إلى جميع المعلومات في أي وقت ومن أي مكان باستخدام التطبيق.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-blue-100 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-6">كيف يعمل التطبيق؟</h2>
          <p className="text-lg text-center mb-4">
            المنصة تساعدك على تتبع جميع الديون الخاصة بك. بعد إنشاء حساب، يمكنك إضافة تفاصيل الديون،
            وتحديد حالتها، وكذلك إضافة شهادات وصور من العقد.
          </p>
          <p className="text-lg text-center">
            يمكنك الدخول إلى التطبيق في أي وقت لمتابعة حالتك المالية والتأكد من سداد ديونك.
          </p>
        </div>
      </section>

      {/* Footer Section */}
      
    </div>
    <Footer />
    </div>
  );
};

export default LandingPage;
