const AboutUs = () => {
  return (
    <div className="p-8 text-white max-w-4xl mx-auto animate-in fade-in duration-500">
      <h1 className="text-4xl font-bold mb-8 text-blue-400">About MediConnect</h1>
      
      <div className="bg-white/5 p-8 rounded-2xl border border-white/10 shadow-xl">
        <p className="text-lg text-gray-300 leading-relaxed mb-8">
          MediConnect is a modern healthcare platform designed to bridge the gap between patients and medical professionals. 
          Our goal is to digitize the healthcare experience, making it seamless, accessible, and hassle-free for everyone involved.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="border-l-4 border-blue-500 pl-4">
            <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
            <p className="text-gray-400">
              We strive to ensure that every patient receives timely care from the right specialist, 
              while providing doctors with an efficient, digital appointment management system to streamline their practice.
            </p>
          </div>

          <div className="border-l-4 border-indigo-500 pl-4">
            <h2 className="text-2xl font-semibold mb-3">Our Vision</h2>
            <p className="text-gray-400">
              To create a world-class digital ecosystem where quality healthcare is just a click away, 
              empowering both patients and providers with technology-driven solutions.
            </p>
          </div>
        </div>
      </div>
      
      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>© 2026 MediConnect. All rights reserved.</p>
      </div>
    </div>
  );
};

export default AboutUs;