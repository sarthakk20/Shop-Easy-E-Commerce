'use client';
import { useEffect, useState } from 'react';

export default function CartPage() {

    const [cart, setCart] = useState<any[]>([]);

    const removeItem = (id: number) => {
        setCart(cart.filter((item) => item.id !== id));
    };

    // const buyItem = (item: ) => {
    //     alert(`Purchased: ${item.name} for ${item.price}`);
    //     removeItem(item.id);
    // };

    useEffect(() => {
        const fetchCart = async () => {
        const res = await fetch("/api/userCart/Cart");
        const data = await res.json();
        setCart(data.cart || []);
        };
        fetchCart();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-600 text-center">Your Cart</h1>

            <div className="p-6 text-gray-800">
    
        {cart.length === 0 ? (
            <p className='text-center text-sm'>No items in your cart.</p>
        ) : (
            <div className="space-y-4">
            {cart.map((item) => (
                <div key={item.product._id} className="border p-4 rounded-lg flex justify-between">
                <div>
                    <h2 className="text-lg font-semibold">{item.product.name}</h2>
                    <p>Quantity: {item.quantity}</p>
                </div>
                <p className="font-medium">₹{item.product.price}</p>
                </div>
            ))}
            </div>
        )}
    </div>
        </div>
    );
}
