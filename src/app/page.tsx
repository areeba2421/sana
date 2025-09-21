"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-gray-900 text-white">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-gray-900/80 backdrop-blur-md shadow-md z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          {/* Restaurant Logo */}
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
            🍴FoodiesHub
          </h1>
          <ul className="flex gap-6 text-gray-200 font-medium">
            <li><a href="#home" className="hover:text-red-400">Home</a></li>
            <li><a href="#about" className="hover:text-red-400">About</a></li>
            <li><a href="#menu" className="hover:text-red-400">Menu</a></li>
            <li><a href="#contact" className="hover:text-red-400">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center relative bg-[url('https://source.unsplash.com/1600x900/?restaurant,food')] bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-6xl font-extrabold mb-4 text-white drop-shadow-lg">
            Welcome to FoodiesHub
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Taste the best flavors in town with our delicious menu & cozy ambiance 🍕🍔🥂
          </p>
          <a
            href="#menu"
            className="mt-6 inline-block bg-gradient-to-r from-red-500 to-yellow-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            Explore Menu
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 text-center container mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-6 text-red-400"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          About Us
        </motion.h2>
        <p className="mb-10 text-gray-300 max-w-2xl mx-auto">
          FoodiesHub is more than just a restaurant – it’s a place where flavors meet emotions.  
          From traditional recipes to modern delights, we bring the best food to your table with love ❤️.
        </p>
        <motion.img
          src="https://source.unsplash.com/1200x600/?dining,restaurant"
          alt="Restaurant Interior"
          className="rounded-xl shadow-2xl mx-auto hover:scale-105 transition-transform"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-yellow-400">Our Menu</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Margherita Pizza", img: "https://source.unsplash.com/400x300/?pizza", price: "$12" },
            { title: "Cheese Burger", img: "https://source.unsplash.com/400x300/?burger", price: "$8" },
            { title: "Pasta Alfredo", img: "https://source.unsplash.com/400x300/?pasta", price: "$10" },
            { title: "Sushi Platter", img: "https://source.unsplash.com/400x300/?sushi", price: "$15" },
            { title: "Grilled Steak", img: "https://source.unsplash.com/400x300/?steak", price: "$20" },
            { title: "Ice Cream Sundae", img: "https://source.unsplash.com/400x300/?icecream", price: "$6" },
          ].map((food, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg hover:shadow-red-500/50 hover:scale-105 transition-transform"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <img src={food.img} alt={food.title} className="rounded-xl mb-4 w-full h-40 object-cover" />
              <h3 className="text-2xl font-semibold text-red-400 mb-2">{food.title}</h3>
              <p className="text-yellow-400 font-bold">{food.price}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-red-900 to-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-6 text-yellow-400">Contact Us</h2>
        <p className="mb-8 text-gray-300">Book your table or order online – we’re always here for you!</p>
        <motion.form
          className="max-w-lg mx-auto bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg space-y-4"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-red-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-red-400"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-red-400"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-500 to-yellow-500 py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
          >
            Send Message
          </button>
        </motion.form>

        {/* Map Image */}
        <div className="mt-10">
          <img
            src="https://source.unsplash.com/1200x400/?map,location"
            alt="Restaurant Location"
            className="rounded-xl shadow-2xl mx-auto"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 text-center p-4">
        © {new Date().getFullYear()} FoodiesHub | Taste with ❤️
      </footer>
    </div>
  );
}
