import React from 'react';
import ProductCard from './ProductCard';

const ProductContainer = ({ data }) => {
  return (
    <div className="product__container">
      {data?.map((product, index) => (
        <div className="product__card" key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};

export default ProductContainer;
