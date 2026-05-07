function Details() {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-200 via-purple-300 to-purple-400 p-6">
        
        <div className="max-w-2xl mx-auto backdrop-blur-lg bg-white/30 p-8 rounded-3xl shadow-2xl border border-white/40">
          
          <h1 className="text-3xl font-bold text-purple-900 mb-4">
            Hackathon Team
          </h1>
  
          <p className="text-purple-800 mb-4">
            Join our team for an upcoming hackathon. We are looking for passionate developers and designers.
          </p>
  
          <div className="mb-4">
            <p className="font-semibold text-purple-800">Role:</p>
            <p className="text-purple-700">Frontend Developer</p>
          </div>
  
          <div className="mb-6">
            <p className="font-semibold text-purple-800">Required Skills:</p>
            <p className="text-purple-700">React, JavaScript, UI Design</p>
          </div>
  
          <button className="w-full bg-purple-700 text-white py-3 rounded-xl hover:bg-purple-800 transition">
            Apply Now
          </button>
  
        </div>
  
      </div>
    );
  }
  
  export default Details;