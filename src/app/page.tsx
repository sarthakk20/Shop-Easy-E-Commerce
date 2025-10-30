'use client'
import CategoryCard from './components/Categories/page';
// import Home from './components/Home/page';

const categories = [
  { name: 'Home Decor', img: 'https://foyr.com/learn/wp-content/uploads/2021/07/home-decor-trends-2021.jpg' },
  { name: 'Fashion', img: 'https://images.pexels.com/photos/135620/pexels-photo-135620.jpeg' },
  { name: 'Home Appliances', img: 'https://media.istockphoto.com/id/1211554164/photo/3d-render-of-home-appliances-collection-set.jpg?s=612x612&w=0&k=20&c=blm3IyPyZo5ElWLOjI-hFMG-NrKQ0G76JpWGyNttF8s=' },
  { name: 'Books', img: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg' },
  { name: 'Sports', img: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg' },
  { name: 'Beauty Products', img: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D.jpg' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
        {categories.map((cat) => (
          <CategoryCard key={cat.name} name={cat.name} img={cat.img} />
        ))}
      </section>
    </div>
  );
}
