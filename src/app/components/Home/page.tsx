// 'use client';
// import React from 'react';
// import { useRef } from 'react';
// import { useEffect } from 'react';

//     const categories = [
//     { name: 'Electronics', img: 'https://img.freepik.com/free-photo/creative-reels-composition_23-2149711507.jpg' },
//     { name: 'Fashion', img: 'https://images.pexels.com/photos/135620/pexels-photo-135620.jpeg' },
//     { name: 'Home Appliances', img: 'https://media.istockphoto.com/id/1211554164/photo/3d-render-of-home-appliances-collection-set.jpg?s=612x612&w=0&k=20&c=blm3IyPyZo5ElWLOjI-hFMG-NrKQ0G76JpWGyNttF8s=' },
//     { name: 'Books', img: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg' },
//     { name: 'Sports', img: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg' },
//     { name: 'Beauty Products', img: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D.jpg' },
//         ];

//     export default function HomePage() {
//     const scrollRef = useRef<HTMLDivElement>(null);

//     useEffect(() => {
//         const scrollContainer = scrollRef.current;
//         let scrollAmount = 0;
//         let direction = 1; // 1 = scroll right, -1 = scroll left

//         const scrollStep = () => {
//         if (!scrollContainer) return;

//         scrollContainer.scrollLeft += direction * 1;

//         // Reverse direction at ends
//         if (
//             scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth ||
//             scrollContainer.scrollLeft <= 0
//         ) {
//             direction *= -1;
//         }
//         };

//         const interval = setInterval(scrollStep, 20);

//         return () => clearInterval(interval);
//     }, []);

//     return (
//         <div className="min-h-screen bg-gray-100 p-4">
//         <h1 className="text-3xl font-bold mb-6">ShopEasy Categories</h1>

//         <div
//             ref={scrollRef}
//             className="flex space-x-6 overflow-x-auto scrollbar-hide py-4"
//         >
//             {categories.map((cat) => (
//             <div key={cat.name} className="flex-shrink-0 bg-white rounded-lg shadow p-4">
//                 <img
//                 src={cat.img}
//                 alt={cat.name}
//                 width={200}
//                 height={120}
//                 className="rounded"
//                 />
//                 <h3 className="mt-4 text-lg font-semibold text-gray-800 text-center">
//                 {cat.name}
//                 </h3>
//             </div>
//             ))}
//         </div>
//         </div>
//     );
//     }