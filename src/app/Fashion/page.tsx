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
        name: `Men Slim Fit Shirt`,
        img: 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/29684214/2024/5/21/51b58146-ad2d-4dca-a8f5-5cfd41be82911716312198027HIGHLANDERMenSlimFitOpaqueCasualShirt3.jpg',
        price: `399/-`,
        description: 'Black solid opaque Casual shirt ,has a spread collar.',
        },
        {
        name: `Oversize T-shirt`,
        img: 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/2025/MAY/21/jekQSzBe_a1033f74f1754052939c425104b2ef86.jpg',
        price: `290/-`,
        description: 'The Rebel Fade Printed Graphic Printed Oversize T-shirt',
        },
        {
        name: `Cotton Straight Kurta`,
        img: 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/29102944/2024/4/23/7286bb49-b70e-4dc5-a2cc-8d40d34c9c071713856887799JompersMenPaisleyPrintedAnarkaliKurta1.jpg',
        price: `590/-`,
        description: 'Ethnic Motifs Printed Mandarin Collar Silk & Cotton Straight Kurta.',
        },
        {
            name: `Relaxed fit Jeans`,
            img: 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/27661980/2025/7/22/02757ac0-f4cc-4371-9361-4abd45a074331753194233137-Urbano-Fashion-Men-Loose-Fit-Washed-Non-Stretchable-Jeans-95-1.jpg',
            price: `192/-`,
            description: 'Men Loose Fit Washed Non-Stretchable Jeans',
        },
        {
        name: `V-Neck Sleeveless Waistcoat`,
        img: 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/2025/FEBRUARY/28/WT9EHpHU_ceb20f62f4c247aea93dac711953b3e3.jpg',
        price: `699/-`,
        description: 'Black solid corduroy waistcoat, has a V-neck, sleeveless',
        },
        {
        name: `Women Red Kurta`,
        img: 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/2025/SEPTEMBER/9/qb8vhQOD_bb7f00b29f9b42d8ae515e4da13ec681.jpg',
        price: `469/-`,
        description: 'Aaghnya Womens Red Rayon Blend Printed Straight Short Kurta',
        },
        {
        name: `Floral Straight Kurta`,
        img: 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/32166736/2025/1/28/44132bb8-25c1-4353-a0c6-45f8ccc7d00e1738049910799-Rimeline-Floral-Printed-Notch-Neck-Straight-Kurta-1001738049-1.jpg',
        price: `699/-`,
        description: 'Floral Printed Notch-Neck Straight Kurta.',
        },
        {
        name: `Light Blue Jeans`,
        img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/MAY/3/yFd0jaJ1_66ff0fc7fbf04ffa8e7ea637d47fcccb.jpg",
        price: `584/-`,
        description: 'VBEAUTI- Women High-Rise, Light Blue Jeans',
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
