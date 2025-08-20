import React from "react";
const ProductList = ({ products, addToCart }) => {
    return (
        <div className='grid  grid-cols-1 gap-6  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-15'>
            {products.map((product) =>
                <div key={product.id} className="bg-gray-100 flex flex-col rounded-2xl shadow-lg p-6">
                    <img
                        src={product.image}
                        alt={product.title}
                        className='h-24 w-auto object-contain mb-4'
                    />
                    <h2 className='text-lg font-bold mt-10 text-center'>{product.title}</h2>
                    <p className='text-blue-600 font-bold mb-5 text-center'>${product.price}</p>

                    <div className="flex justify-center">
                        <button onClick={() => addToCart(product)} className='bg-blue-500 text-white rounded-lg transition-all w-40 py-2'> Add to cart</button>
                    </div>
                </div>
            )}
        </div>
    );
};


export default ProductList;