// Assembly Viewer - 메인 앱 컴포넌트

import { useState, useEffect } from 'react';
import { Viewer3D } from './components/Viewer3D';
import { loadProductFromJSON } from './utils/jsonLoader';
import type { Product } from './types/product';
import './App.css';

export const App = () => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  useEffect(() => {
    loadProductFromJSON('/examples/simple-chair.json')
      .then((data) => {
        setProduct(data);
        setError(null);
      })
      .catch((err) => {
        console.error('Failed to load product:', err);
        setError(err.message || 'Failed to load product');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error}</p>
        <p>Please make sure the product JSON file exists at /examples/simple-chair.json</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="error-container">
        <h2>No Product Data</h2>
        <p>Product data could not be loaded</p>
      </div>
    );
  }

  return (
    <div className="app">
      <Viewer3D product={product} step={step} onStepChange={setStep} />
    </div>
  );
};

export default App;
