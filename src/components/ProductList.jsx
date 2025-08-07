import React from "react";

const ProductList = ({ data, search }) => {
  const filteredData = data.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {filteredData.map((product) => (
        <div
          key={product.id}
          className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition min-h-[400px] flex flex-col justify-between"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-56 w-full object-contain mb-4"
          />
          <div>
            <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
            <p className="text-blue-600 font-bold text-lg">₹{product.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
