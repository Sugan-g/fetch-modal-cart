import React from "react";
const CartModal = ({ isOpen, onClose, cart, removeFromCart }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black justify-center items-center z-50 px-2">
            <div className="bg-white relative rounded-2xl w-full max-w-lg lg:max-w-4xl h-[90vh] md:h-auto overfolw-y-auto">
                <h2 className="text-xl font-bold mb-5 mt-10 ml-10 pt-10"> Your Cart</h2>
                <button className="absolute font-bold top-4 right-4 text-red-500 rounded-3xl bg-white-200 pt-10" onClick={onClose}>close</button>
                {cart.length === 0 ? (<p>Your cart is empty</p>) :
                    (
                        <ul className="">
                            {cart.map((item) => (
                                <li key={item.id} className="flex justify-between items-center border-b py-2 ml-5">
                                    <h3 className="truncate w-1/2 md:w-3/4 text-sm md:text-base md:whitespace-normal md:overflow-visible">{item.title}</h3>
                                    <div className="truncate flex items-center gap-4">
                                        <p className="font-bold text-sm md:text-base">${item.price}</p>
                                        <div className="rtl">
                                            <button className="text-xs md:text-sm ml-10 bg-red-500 rounded-2xl text-white px-2 py-2 md:px-4 md:py-2" onClick={() => removeFromCart(item.id)}>
                                                Remove
                                            </button>
                                        </div>

                                    </div>
                                </li>
                            ))}

                        </ul>
                    )
                }
            </div>
        </div>
    );
};
export default CartModal;