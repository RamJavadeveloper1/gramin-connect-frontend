import React, { useState } from 'react';
import ProductImageGallery from './ProductImageGallery';
import ProductHeader from './ProductHeader';
import PriceAndAvailability from './PriceAndAvailability';
import ProductActions from './ProductActions';
import SellerInfoCard from './SellerInfoCard';
import ProductDetails from './ProductDetails';
import ReviewSection from './ReviewSection';
import RelatedProductsGrid from './RelatedProductsGrid';

// Demo product data (replace with API call)
const demoProduct = {
  id: 1,
  name: 'Beige Ring Handle Circle Cross Body Bag',
  category: 'Bags',
  location: 'Jaipur',
  price: 1299,
  unit: 'piece',
  availability: 'In Stock',
  images: [
    'https://d-themes.com/react/molla/demo-1/images/products/product-8.jpg',
    'https://d-themes.com/react/molla/demo-1/images/products/product-8-2.jpg'
  ],
  shortDescription: 'Trendy beige cross body bag with ring handle.',
  longDescription: 'This stylish circle cross body bag is perfect for any occasion. Made with premium materials and a unique ring handle design.',
  seller: {
    name: 'Rural Handicrafts',
    location: 'Jaipur',
    rating: 4.7,
    reviews: 123,
    phone: '9876543210'
  },
  reviews: [
    { user: 'Amit', rating: 5, comment: 'Great quality!', date: '2024-06-01' },
    { user: 'Priya', rating: 4, comment: 'Looks amazing.', date: '2024-06-10' }
  ],
  related: [
    // ...related products
  ]
};

const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-md-6">
          <ProductImageGallery images={demoProduct.images} />
        </div>
        <div className="col-md-6">
          <ProductHeader product={demoProduct} />
          <PriceAndAvailability product={demoProduct} />
          <ProductActions
            product={demoProduct}
            quantity={quantity}
            setQuantity={setQuantity}
          />
          <SellerInfoCard seller={demoProduct.seller} />
        </div>
      </div>
      <div className="row mt-4">
        <div className="col-lg-8">
          <ProductDetails product={demoProduct} />
          <ReviewSection reviews={demoProduct.reviews} />
        </div>
        <div className="col-lg-4">
          <RelatedProductsGrid products={demoProduct.related} />
        </div>
      </div>
    </div>
  );
};

export default ProductPage;