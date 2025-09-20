export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-indigo-50 px-12 py-10">
      {/* Text Section */}
      <div>
        <h1 className="text-4xl font-bold text-indigo-800 mb-6">
          Contact Fashion Hub
        </h1>
        <p className="text-lg text-gray-700 leading-8">
          Have a question about our clothing collection?  
          Reach out to us today.  
          <br />
          📍 Address: 22 Mall Road, Thatti  
          <br />
          📞 Phone: +92 311 4455667  
          <br />
          📧 Email: support@fashionhub.com  
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/imag.jpeg"
          alt="Fashion Shop"
          width={300}
          height={300}
          className="rounded-3xl border-4 border-indigo-400 shadow-md"
        />
      </div>
    </div>
  );
}
