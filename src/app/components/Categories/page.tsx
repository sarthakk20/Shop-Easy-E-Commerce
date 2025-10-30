'use client';
import Link from 'next/link';

    interface CategoryCardProps {
    name: string;
    img: string;
    }

export default function CategoryCard({ name, img }: CategoryCardProps) {
    return (
        <div id="categories" className="bg-white rounded-lg shadow hover:shadow-xl cursor-pointer p-4 mx-5 my-4">
        <img src={img} alt={name} width="full" height={120} className="rounded md:w-full md:h-[200px] " />
        <h3 className="mt-4 text-lg font-semibold text-gray-800"><Link href={`/${name.replace(/\s+/g, '-')}`}>{name}</Link></h3>
        </div>
    );
    }
