import React, { useState } from 'react';
import { Eye, EyeOff, BookOpen, Atom, DollarSign } from 'lucide-react';

const StudentSignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your signup logic here
  };

  const handleGoogleSignup = () => {
    console.log('Sign up with Google');
    // Add Google OAuth logic here
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-[url('../images/boy2.png')] bg-cover bg-center bg-no-repeat opacity-80 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-10 left-10 text-white/20 text-6xl">
          <Atom size={60} className="animate-pulse" />
        </div>
        <div className="absolute top-20 right-20 text-white/20 text-4xl">
          <BookOpen size={40} />
        </div>
        <div className="absolute bottom-32 left-20 text-white/20 text-5xl">
          <DollarSign size={50} />
        </div>
        
        {/* Math symbols decoration */}
        <div className="absolute top-16 right-32 text-white/30 text-2xl font-bold">
          ÷×
        </div>
        <div className="absolute top-40 left-32 text-white/30 text-3xl">
          +
        </div>
        <div className="absolute bottom-40 right-40 text-white/30 text-2xl">
          =
        </div>

        {/* Main content */}
        <div className="flex flex-col justify-between p-12 z-10 w-full">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <img
                src="../images/Vector (1).png"
                alt="Kynda Logo"
                className="w-10 h-10"
              />
              <span className="text-2xl font-bold text-gray-800">KYNDA</span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex justify-center items-center flex-1">
          </div>

          {/* Hero Text */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-gray-900">
              Learn <span className="text-orange-500">Smarter</span> and Achieve Much More
            </h1>
            <p className="text-gray-700 text-lg">
              Find the right tutors for your subjects, build confidence in every lesson, and prepare to excel in your exams.
            </p>
            
            {/* Reviews */}
            <div className="flex items-center gap-3 mt-6">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-blue-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-green-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-purple-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-pink-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-yellow-400 border-2 border-white"></div>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500 text-lg">★★★★★</span>
                  <span className="font-bold text-gray-900">4.5</span>
                </div>
                <p className="text-sm text-gray-600">from 500+ Students Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full">
          {/* Form Card */}
          <div className="bg-white rounded-2xl  shadow-xl p-8">
            {/* Logo for mobile */}
            <div className="flex justify-center mb-6 lg:hidden">
              <img
                src="../images/Vector (1).png"
                alt="Kynda Logo"
                className="w-12 h-12"
              />
            </div>

            {/* Header */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Welcome to Kynda</h2>
              <p className="text-gray-600 text-sm mt-1">Create a profile and let's get you started</p>
            </div>

            {/* Form */}
            <div className="space-y-4">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Anabel"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Mercy"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  />
                </div>
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@gmail.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <select className="px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                      <option>🇺🇸</option>
                      <option>🇳🇬</option>
                      <option>🇬🇧</option>
                    </select>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="+1 808 765 4321"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-[#1E2382] text-white py-3 rounded-lg font-semibold hover:bg-[#151a5f] transition duration-300 mt-6"
              >
                Get Started
              </button>
            </div>

            {/* Sign In Link */}
            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account?{' '}
              <a href="/login" className="text-blue-600 hover:text-blue-800 font-semibold">
                Login
              </a>
            </p>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 border-t border-gray-300"></div>
              <span className="text-gray-500 text-sm">Or</span>
              <div className="flex-1 border-t border-gray-300"></div>
            </div>

            {/* Google Sign Up */}
            <button
              onClick={handleGoogleSignup}
              className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition duration-300"
            >
              <img
                src="https://www.google.com/favicon.ico"
                alt="Google"
                className="w-5 h-5"
              />
              Sign up with Google
            </button>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default StudentSignUp;