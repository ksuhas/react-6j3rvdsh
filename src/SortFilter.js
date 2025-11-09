import React from 'react';

const SortFilter = ({ val, onChangeHandler }) => {
  const onSelectHandler = (evt) => {
    onChangeHandler(evt.target.value);
  };
  return (
    <>
      <label>Sort Products By Price </label>
      <select value={val} onChange={onSelectHandler}>
        <option value="asc">asc</option>
        <option val="desc">desc</option>
      </select>
    </>
  );
};

export default SortFilter;
