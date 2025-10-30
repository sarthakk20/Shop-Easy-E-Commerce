'use client'
import Link from "next/link";
import Cart from '../../Cart/page'
import { useRouter } from 'next/navigation'; 
export default function Navbar() {
    const router = useRouter();
    const handleChange = (e: { target: { value: any; }; }) => {
        const selected = e.target.value;
        if (selected) {
            router.push(selected);
        }
    };

    return (
        <nav className="bg-blue-600 text-white flex justify-between items-center p-4">
        <div className="text-xl sm:text-2xl font-bold">ShopEasy</div>
        <ul className="flex space-x-3 sm:space-x-4 md:space-x-6">
            <li><Link href="/" className="hover:underline text-md hidden sm:block">Home</Link></li>
            <li><Link href="/Cart" className="hover:underline text-sm sm:text-md">Cart 🛒</Link></li>
            <li>
            <select
            name="dropdown"
            id="Categories"
            defaultValue="/#categories"
            onChange={handleChange}
            className="bg-blue-600 text-sm sm:text-md text-white cursor-pointer rounded-md border-none focus:outline-none"
            aria-label="Categories"
        >
            <option value="/#categories">All Categories</option>
            <option value="/Home-Decor">Home Decor</option>
            <option value="/Fashion">Fashion</option>
            <option value="/Home-Appliances">Home Appliances</option>
            <option value="/Sports">Sports</option>
            <option value="/Books">Books</option>
            <option value="/Beauty-Products">Beauty Products</option>
        </select>
            </li>
        </ul>
        </nav>
    );
    }
