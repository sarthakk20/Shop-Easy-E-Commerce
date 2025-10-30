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
        name: `Nude Nuance - 3.9g`,
        img: 'https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/11581508/2023/11/28/47570c4b-adf7-4871-b278-6dbe0331ace91701150006879MaybellineNewYorkColorSensationalNudeNuanceCreamyMatteLipsti1.jpg',
        price: `250/-`,
        description: 'New York Color Sensational Creamy Matte Lipstick - 657.',
        },
        {
        name: `Double Trouble Mascara`,
        img: 'https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/17301372/2024/9/5/91c60105-bbeb-487b-9058-80b267a7eae11725528920827-MARS-Double-Trouble-Mascara---2-Step-Volumizing--Lengthening-1.jpg',
        price: `261/-`,
        description: 'Mars: Double Trouble Mascara - 2-Step Volumizing & Lengthening',
        },
        {
        name: `Ultimate glam eye liner`,
        img: 'https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/11629082/2024/4/3/6b477495-c974-4a3c-b701-a8416f972a721712141146141-Lakme-Insta-Liner-9-ml---Black-7111712141145606-1.jpg',
        price: `139/-`,
        description: 'Lakme Ultimate glam Semi Matte, Black, 9ml.',
        },
        {
        name: `Liquid Foundation 40 ml`,
        img: 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/2025/MARCH/25/lNpfGEBm_27f9b353941d42a0a852dc3454ced3da.jpg',
        price: `318/-`,
        description: 'High Coverage SPF50 PA++++ Liquid Foundation 40 ml - Shade 03',
        },
        {
        name: `Minimalist Moisturizer`,
        img: 'https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/16900038/2023/9/6/daafe8b9-688b-4564-8b8b-25fc404a38511693992453638-Minimalist-Vitamin-B5-Lightweight--Oil-Free-Moisturizer---50-1.jpg',
        price: `339/-`,
        description: 'Vitamin B5 Lightweight & Oil Free Moisturizer - 50 g.',
        },
        {
        name: `Face Wash Cleanser`,
        img: 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/16712624/2023/8/8/3584bf5f-d3ee-4013-b961-824cbb335af61691475792332-Cetaphil-Gentle-Skin-Cleanser---125-ml-9391691475791959-1.jpg',
        price: `398/-`,
        description: 'Gentle Skin Hydrating with Niacinamide & Vitamin B5 - 125 ml',
        },
        {
        name: `Deconstruct Sunscreen`,
        img: "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/29119924/2024/4/24/228e102f-95b0-4127-b55e-26e9ccb674c71713945960328deconstructFluidBrighteningSunscreen-50gm1.jpg",
        price: `367/-`,
        description: 'Fluid Brightening Sunscreen SPF 50+ - For Dry Skin & Hydration- 50g.',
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
