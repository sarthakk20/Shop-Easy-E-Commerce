'use client';
import Link from 'next/link';
import { useState } from 'react';
import axios from 'axios';

    const categories = [
    'Home Decor',
    'Home Appliances',
    'Fashion',
    'Books',
    'Sports',
    'Beauty Products',
    ];
    
    const products = [
        {
        name: `Deer Family Ceramic Figures`,
        img: 'https://m.media-amazon.com/images/I/719UBX7SovL._AC_UL320_.jpg',
        price: `396/-`,
        description: 'Happy Deer Family Matte Finish Ceramic Figures (Set of 4, Multicolor).',
        },
        {
        name: `Ceramic Donut Vase`,
        img: 'https://m.media-amazon.com/images/I/813Kzy7rfqL._AC_UL320_.jpg',
        price: `166/-`,
        description: 'White Ceramic Donut Vase, 6 Inch Modern Flower Vase',
        },
        {
        name: `Crystal Ball Night Lamp`,
        img: 'https://m.media-amazon.com/images/I/51Oq79-eK-L._AC_UL320_.jpg',
        price: `199/-`,
        description: '3D Galaxy Crystal Ball Night Lamp with bluetooth.',
        },
        {
        name: `Wall Decoration Posters`,
        img: 'https://m.media-amazon.com/images/I/81cHNWIQcdL._AC_UL320_.jpg',
        price: `129/-`,
        description: 'Posters For Room Decoration G - Wall Decoration Poster Stickers',
        },
        {
        name: `Round Mirror`,
        img: 'https://m.media-amazon.com/images/I/71hlXD38cOL._AC_UL320_.jpg',
        price: `449/-`,
        description: 'Handmade Boho Wall Hanging Aaina.',
        },
        // {
        // name: `Microwave Oven`,
        // img: 'https://m.media-amazon.com/images/I/71X4oAhYufL._SX679_.jpg',
        // price: `7,799/-`,
        // description: 'Samsung 23 L Solo Microwave Oven (Black, Child Safety Lock)',
        // },
        // {
        // name: `Food Processor`,
        // img: "https://m.media-amazon.com/images/I/61SyP4zxhKL._SX425_.jpg",
        // price: `16,000/-`,
        // description: 'INALSA Food Processor For Kitchen With Mixer Grinder Juicer.',
        // },

    ];

    export default function ElectronicsPage() {

        const [loadBtn , setLoadButton] = useState(false)
        const [cart, setCart] = useState({})
        
        interface Product {
        name: string;
        img: string;
        price: string;
        description: string;
        }   

        const addToCart = async(product:any)=>{
            try {
                console.log("Recent Product Details: ", cart);
                setCart((prev) => [{...prev, product}]);
                console.log("Cart updated: ", [{...cart, product}]);
                setLoadButton(true);
                const response = await axios.post("/api/userCart/Cart",cart)
                console.log("Product added successfully", response.data);
                alert("Product added successfully to the cart");
                
            } catch (error) {
                console.log("Error adding into cart: ",error);
            }finally{
                setLoadButton(false)
            }
        }

    return (
        <div className="min-h-screen bg-gray-100 p-6 flex space-x-6">

        {/* Sidebar */}
        <aside className="w-1/5 bg-white rounded-lg shadow p-4 hidden sm:block">
            <h2 className="text-lg md:text-xl  font-semibold mb-4 text-gray-800">Categories</h2>
            <ul className="space-y-3 text-sm md:text-md lg:text-[17px]">
            {categories.map((cat) => (
                <li key={cat}>
                <Link href={`/${cat.toString().replace(/\s+/g, '-')}`} className="block text-gray-700 hover:text-blue-600">
                    {cat}
                </Link>
                </li>
            ))}
            </ul>
        </aside>

        {/* Products Grid */}
        <main className="flex-1 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((prod, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow p-4 flex flex-col items-center h-fit">
                <img 
                
                src={prod.img} alt={prod.name} width={120} height={80} 
                className="rounded w-[120px] h-[80px]  sm:w-[150px] sm:h-[120px] md:w-[200px] md:h-[180px] object-contain transform transition-transform duration-300 hover:scale-110" />
                <h3 
                className="mt-4 font-semibold text-gray-800">{prod.name}</h3>
                <p 
                className="text-blue-600 font-bold mt-1">{prod.price}</p>
                <p 
                className="text-gray-600 text-sm mt-2 text-center">{prod.description}</p>
                <button 
                onClick={(e) => addToCart(prod)}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                {loadBtn ? "Adding..." : "Add to Cart"}
                </button>
            </div>
            ))}
        </main>
        </div>
    );
    }
