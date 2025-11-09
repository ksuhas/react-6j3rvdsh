import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <>
      <img className="product__image" src={product.image} />
      <div className="product__title">{product.title}</div>
      <div className="product__price">{product.price}</div>
      <p className="product__description">{product.description}</p>
    </>
  );
};

export default ProductCard;
