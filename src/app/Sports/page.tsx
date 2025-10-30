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
        name: `Backpack`,
        img: 'https://m.media-amazon.com/images/I/61WVDLXCIsL._AC_UL320_.jpg',
        price: `749/-`,
        description: 'Leosportz Sports Drawstring Bag Backpack for Men Women.',
        },
        {
        name: `Hand Grip Strengthener`,
        img: 'https://m.media-amazon.com/images/I/61rUI3ktxaL._AC_UL480_FMwebp_QL65_.jpg',
        price: `111/-`,
        description: 'FitBox Sports Adjustable Hand Grip Strengthener, Finger Excerciser',
        },
        {
        name: `Boldfit Skipping Rope`,
        img: 'https://m.media-amazon.com/images/I/611QFQqBj-L._AC_UL480_FMwebp_QL65_.jpg',
        price: `299/-`,
        description: 'Boldfit Skipping Rope for Men and Women Jumping Rope.',
        },
        {
        name: `Boldfit Wrist Band`,
        img: 'https://m.media-amazon.com/images/I/71om0fxkIrL._AC_UL320_.jpg',
        price: `199/-`,
        description: 'Boldfit Wrist Band for Gym Workout Wrist Support.',
        },
        {
        name: `Sleeveless T-Shirt`,
        img: '	https://m.media-amazon.com/images/I/51rEgavMN+L._AC_UL480_FMwebp_QL65_.jpg',
        price: `295/-`,
        description: 'FitBox Sports Breeze Sleeveless T-Shirt for Gym.',
        },
        {
        name: `Home Gym Set`,
        img: '	https://m.media-amazon.com/images/I/81Ba9n0E4ZL._AC_UL480_FMwebp_QL65_.jpg',
        price: `1,709/-`,
        description: '20 Kg Home Gym Set with One Curl Rod and One Pair Dumbbell Rods.',
        },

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
            <div key={idx} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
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
