import { useCart } from "../context/CartContext";

function CartPage() {
    const { cartItems, total, removeFromCart, updateQuantity } = useCart();
    const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL;
    console.log("Cart Items:", cartItems);
    return (
        <div className="pt-20 min-h-screen bg-grey-100 p-8">
            <h1 className="text-3xl font-bold mb-6 text-center">Your Cart</h1>
            {cartItems.length === 0 ? (
                <p className="text-center text-gray-600">Your cart is empty.</p>
            ) : (
                <div className="text-center mx-auto bg-white p-4 rounded-lg shadow-md">
                    {cartItems.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between mb-4"
                        >
                            <div className="flex items-center gap-4">
                                {item.product_image && (
                                    <img
                                        src={`${BASE_URL}${item.product_image}`}
                                        alt={item.product_name}
                                        className="w-20 h-20 object-contain rounded-lg"
                                    />
                                )}
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold">{item.name}</h2>
                                <p className="text-gray-600">
                                    ${item.product_price}
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <button className="bg-gray-300 px-3 py-1 rounded"
                                    onClick={() =>
                                        updateQuantity(item.id, item.quantity - 1)
                                    }
                                >
                                    -
                                </button>
                                <span>{item.quantity}</span>
                                <button className="bg-gray-300 px-3 py-1 rounded"
                                    onClick={() =>
                                        updateQuantity(item.id, item.quantity + 1)
                                    }
                                >   
                                    +
                                </button>
                                <button className="bg-red-500 text-white px-3 py-1 rounded"
                                    onClick={() => removeFromCart(item.id)}
                                >   
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                    <div className="border-t pt-4 mt-4 flex justify-between items-center">
                        <h2 className="text-xl font-bold">
                            Total: ${total.toFixed(2)}
                        </h2>
                        <p className="text-xl font-semibold">
                            Total: ${total.toFixed(2)}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
export default CartPage;