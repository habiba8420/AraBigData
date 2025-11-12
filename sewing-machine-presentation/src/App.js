import React, { useState, useEffect } from 'react';
import './App.css';

const initialBrands = [
  {
    id: 0,
    name: 'Welcome',
    isIntro: true,
    companyName: 'Premier Sewing Solutions',
    tagline: 'Your Trusted Partner for 13 Leading Sewing Machine Brands',
    description: 'Discover excellence in sewing technology with our comprehensive range of premium brands',
    imageUrl: ''
  },
  ...Array.from({ length: 13 }, (_, i) => ({
    id: i + 1,
    name: `Brand ${i + 1}`,
    tagline: 'Innovation in Every Stitch',
    description: 'Add a compelling description about this brand, its history, unique features, and what makes it special for your customers.',
    features: [
      'Key feature or benefit 1',
      'Key feature or benefit 2',
      'Key feature or benefit 3'
    ],
    imageUrl: '',
    logoUrl: ''
  }))
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [brands, setBrands] = useState(() => {
    const saved = localStorage.getItem('sewingBrands');
    return saved ? JSON.parse(saved) : initialBrands;
  });
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);

  useEffect(() => {
    localStorage.setItem('sewingBrands', JSON.stringify(brands));
  }, [brands]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % brands.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + brands.length) % brands.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const handleEdit = (brand) => {
    setEditingBrand({ ...brand });
  };

  const handleSave = () => {
    const updatedBrands = brands.map(b => 
      b.id === editingBrand.id ? editingBrand : b
    );
    setBrands(updatedBrands);
    setEditingBrand(null);
  };

  const handleCancel = () => {
    setEditingBrand(null);
  };

  const handleInputChange = (field, value) => {
    setEditingBrand(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...editingBrand.features];
    newFeatures[index] = value;
    setEditingBrand(prev => ({
      ...prev,
      features: newFeatures
    }));
  };

  const handleImageUpload = (field, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleInputChange(field, reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetData = () => {
    if (window.confirm('Are you sure you want to reset all data to default? This cannot be undone.')) {
      setBrands(initialBrands);
      localStorage.setItem('sewingBrands', JSON.stringify(initialBrands));
      setEditingBrand(null);
    }
  };

  const currentBrand = brands[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-900">Sewing Machine Brands Presentation</h1>
          <div className="flex gap-3">
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                isEditMode 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {isEditMode ? 'Exit Edit Mode' : 'Edit Mode'}
            </button>
            {isEditMode && (
              <button
                onClick={resetData}
                className="px-4 py-2 rounded-lg font-semibold bg-red-500 text-white hover:bg-red-600 transition-all"
              >
                Reset All
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Slide Content */}
          <div className="relative min-h-[600px]">
            {currentBrand.isIntro ? (
              // Intro Slide
              <div className="flex flex-col items-center justify-center min-h-[600px] p-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
                {currentBrand.imageUrl && (
                  <img 
                    src={currentBrand.imageUrl} 
                    alt="Company Logo" 
                    className="w-48 h-48 object-contain mb-8 bg-white rounded-full p-4 shadow-2xl"
                  />
                )}
                <h1 className="text-6xl font-bold mb-6 text-center animate-fade-in">
                  {currentBrand.companyName}
                </h1>
                <p className="text-3xl mb-8 text-center font-light">
                  {currentBrand.tagline}
                </p>
                <p className="text-xl text-center max-w-2xl opacity-90">
                  {currentBrand.description}
                </p>
                {isEditMode && (
                  <button
                    onClick={() => handleEdit(currentBrand)}
                    className="mt-8 px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg"
                  >
                    Edit Intro Slide
                  </button>
                )}
              </div>
            ) : (
              // Brand Slide
              <div className="grid md:grid-cols-2 gap-8 p-12 min-h-[600px]">
                {/* Left Side - Image */}
                <div className="flex flex-col items-center justify-center">
                  {currentBrand.logoUrl && (
                    <img 
                      src={currentBrand.logoUrl} 
                      alt={`${currentBrand.name} Logo`}
                      className="w-48 h-32 object-contain mb-6"
                    />
                  )}
                  {currentBrand.imageUrl ? (
                    <img 
                      src={currentBrand.imageUrl} 
                      alt={currentBrand.name}
                      className="w-full h-80 object-cover rounded-xl shadow-lg"
                    />
                  ) : (
                    <div className="w-full h-80 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-xl flex items-center justify-center shadow-lg">
                      <p className="text-gray-500 text-lg">Add Brand Image</p>
                    </div>
                  )}
                </div>

                {/* Right Side - Content */}
                <div className="flex flex-col justify-center">
                  <h2 className="text-5xl font-bold text-indigo-900 mb-4">
                    {currentBrand.name}
                  </h2>
                  <p className="text-xl text-purple-600 mb-6 font-semibold">
                    {currentBrand.tagline}
                  </p>
                  <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                    {currentBrand.description}
                  </p>
                  
                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-indigo-800 mb-4">Key Features:</h3>
                    {currentBrand.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
                        <p className="text-gray-700 text-lg">{feature}</p>
                      </div>
                    ))}
                  </div>

                  {isEditMode && (
                    <button
                      onClick={() => handleEdit(currentBrand)}
                      className="mt-8 px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-lg"
                    >
                      Edit Brand
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Navigation Controls */}
          <div className="bg-gray-50 px-8 py-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <button
                onClick={prevSlide}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-md"
              >
                ← Previous
              </button>

              {/* Slide Indicators */}
              <div className="flex gap-2">
                {brands.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentSlide 
                        ? 'bg-indigo-600 w-8' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-md"
              >
                Next →
              </button>
            </div>
            <div className="text-center mt-4 text-gray-600">
              Slide {currentSlide + 1} of {brands.length}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editingBrand && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6">
              <h2 className="text-3xl font-bold text-indigo-900">
                {editingBrand.isIntro ? 'Edit Intro Slide' : `Edit ${editingBrand.name}`}
              </h2>
            </div>

            <div className="p-8 space-y-6">
              {editingBrand.isIntro ? (
                // Intro Slide Edit Form
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={editingBrand.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={editingBrand.tagline}
                      onChange={(e) => handleInputChange('tagline', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={editingBrand.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows="3"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Company Logo/Image
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload('imageUrl', e)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <input
                      type="text"
                      placeholder="Or paste image URL"
                      value={editingBrand.imageUrl}
                      onChange={(e) => handleInputChange('imageUrl', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mt-2"
                    />
                  </div>
                </>
              ) : (
                // Brand Slide Edit Form
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Brand Name
                    </label>
                    <input
                      type="text"
                      value={editingBrand.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={editingBrand.tagline}
                      onChange={(e) => handleInputChange('tagline', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={editingBrand.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Brand Logo
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload('logoUrl', e)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <input
                      type="text"
                      placeholder="Or paste logo URL"
                      value={editingBrand.logoUrl}
                      onChange={(e) => handleInputChange('logoUrl', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mt-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Product Image
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload('imageUrl', e)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <input
                      type="text"
                      placeholder="Or paste image URL"
                      value={editingBrand.imageUrl}
                      onChange={(e) => handleInputChange('imageUrl', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mt-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Key Features
                    </label>
                    {editingBrand.features.map((feature, idx) => (
                      <input
                        key={idx}
                        type="text"
                        value={feature}
                        onChange={(e) => handleFeatureChange(idx, e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mb-2"
                        placeholder={`Feature ${idx + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-8 py-6 flex justify-end gap-4">
              <button
                onClick={handleCancel}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-lg"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
