export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-pink-50 px-12 py-10">
      {/* Text Section */}
      <div>
        <h1 className="text-5xl font-bold text-pink-800 mb-6">
          Welcome to Fashion Hub
        </h1>
        <p className="text-lg text-gray-700 leading-8">
          Discover the latest trends in clothing and accessories.  
          From casual wear to stylish outfits, Fashion Hub has  
          everything to make your wardrobe stand out.  
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/img.jpeg"
          alt="Clothing Collection"
          width={300}
          height={300}
          className="rounded-2xl border-4 border-pink-400 shadow-lg"
        />
      </div>
    </main>
  );
}
