import React, { useState } from 'react';
import ProductContainer from './ProductContainer';
import SortFilter from './SortFilter';
import useFetch from './useFetch';
import { PRODUCT_ENDPOINT } from './constant.js';
import './style.css';

export default function App() {
  const [sortVal, setSortVal] = useState('asc');
  const { loading, data, error } = useFetch(PRODUCT_ENDPOINT, sortVal);

  const onChangeHandler = (val) => {
    setSortVal(val);
  };

  if (loading) return <h1>'Loading...'</h1>;
  if (error) return <h1>{error}</h1>;
  return (
    <div>
      <h1>Product Details</h1>
      <SortFilter val={sortVal} onChangeHandler={onChangeHandler} />
      <ProductContainer data={data} />
    </div>
  );
}
