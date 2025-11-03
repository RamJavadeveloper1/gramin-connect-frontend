import React, { useState } from 'react';

const ProductImageGallery = ({ images }) => {
  const [main, setMain] = useState(images[0]);
  return (
    <div>
      <img src={main} alt="Product" className="img-fluid rounded mb-3" style={{ maxHeight: 350, background: '#fff' }} />
      <div className="d-flex gap-2">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt=""
            width={60}
            className={`rounded border ${main === img ? 'border-primary' : ''}`}
            style={{ cursor: 'pointer' }}
            onClick={() => setMain(img)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductImageGallery;