export default function AboutPage() {
  return (
    <section className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-purple-50 px-12 py-10">
      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/image.jpeg"
          alt="Fashion Style"
          width={300}
          height={300}
          className="rounded-xl border-4 border-purple-500 shadow-xl"
        />
      </div>

      {/* Text Section */}
      <div>
        <h2 className="text-4xl font-semibold text-purple-900 mb-6">
          About Fashion Hub
        </h2>
        <p className="text-lg text-gray-800 leading-8">
          Fashion Hub is dedicated to providing top-quality  
          clothing for men, women, and kids. Our collections  
          are carefully designed to combine comfort with style.  
        </p>
      </div>
    </section>
  );
}
