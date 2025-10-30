'use client';
import Link from 'next/link';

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
        name: `Atomic Habits`,
        img: 'https://m.media-amazon.com/images/I/81F90H7hnML._AC_UY218_.jpg',
        price: `548/-`,
        description: 'The life-changing million copy bestseller by James Clear.',
        },
        {
        name: `The Psychology of Money `,
        img: 'https://m.media-amazon.com/images/I/71XEsXS5RlL._AC_UY218_.jpg',
        price: `290/-`,
        description: 'Timeless lessons on wealth, greed, and happiness by Morgan Housel',
        },
        {
        name: `Rich Dad Poor Dad`,
        img: 'https://m.media-amazon.com/images/I/81BE7eeKzAL._AC_UY218_.jpg',
        price: `376/-`,
        description: 'What the Rich Teach Their Kids About Money That the Poor Do Not!.',
        },
        {
        name: `Dopamine Detox`,
        img: 'https://m.media-amazon.com/images/I/712K3sdLlRL._AC_UY327_FMwebp_QL65_.jpg',
        price: `192/-`,
        description: 'A Short Guide to Remove Distractions and Get Your Brain to Do Hard Things',
        },
        // {
        // name: `Laptop`,
        // img: 'https://m.media-amazon.com/images/I/71pX3Z68jxL._SX679_.jpg',
        // price: `52,999/-`,
        // description: 'ASUS Vivobook 15, AMD Ryzen 7 5825U.',
        // },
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
                <img src={prod.img} alt={prod.name} width={120} height={80} 
                className="rounded w-[120px] h-[80px]  sm:w-[150px] sm:h-[120px] md:w-[200px] md:h-[180px] object-contain  transform transition-transform duration-300 hover:scale-110" />
                <h3 className="mt-4 font-semibold text-gray-800">{prod.name}</h3>
                <p className="text-blue-600 font-bold mt-1">{prod.price}</p>
                <p className="text-gray-600 text-sm mt-2 text-center">{prod.description}</p>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Add to Cart
                </button>
            </div>
            ))}
        </main>
        </div>
    );
    }
