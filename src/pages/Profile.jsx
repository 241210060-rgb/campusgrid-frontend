import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Profile() {
  const navigate = useNavigate();
  const [skills, setSkills] = useState(["React", "Python"]);
const [inputValue, setInputValue] = useState("");
const [saved, setSaved] = useState(false);
const handleKeyDown = (e) => {
  if (e.key === "Enter" && inputValue.trim() !== "") {
    e.preventDefault();
    setSkills([...skills, inputValue.trim()]);
    setInputValue("");
  }
};

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-purple-200 via-purple-300 to-purple-400">
      
      {/* Mobile Navbar */}
      <div className="md:hidden flex justify-between items-center bg-white/30 backdrop-blur-lg p-4 rounded-xl m-4 w-full">
        <h2 className="text-xl font-bold text-purple-900">CampusGrid</h2>

        <button
          onClick={() => navigate("/dashboard")}
          className="text-purple-800 font-medium"
        >
          🏠 Dashboard
        </button>
      </div>

      {/* Sidebar */}
      <div className="hidden md:block w-64 bg-white/30 backdrop-blur-lg p-6 border-r border-white/40">
        <h2 className="text-2xl font-bold text-purple-900 mb-8">
          CampusGrid
        </h2>

        <div className="space-y-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="block w-full text-left text-purple-800 hover:text-purple-900 font-medium"
          >
            🏠 Dashboard
          </button>

          <button className="block w-full text-left text-purple-900 font-semibold">
            👤 Profile
          </button>

          <button
  onClick={() => navigate("/applications")}
  className="block w-full text-left text-purple-800 hover:text-purple-900 font-medium"
>
  📄 Applications
</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        
        {/* Header with Avatar */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-purple-500 flex items-center justify-center text-white text-xl font-bold">
            G
          </div>

          <h1 className="text-3xl font-bold text-purple-900">
            Your Profile
          </h1>
        </div>

        <div className="max-w-xl backdrop-blur-lg bg-white/30 p-6 rounded-3xl shadow-2xl border border-white/40">
          
          {/* Name */}
          <div className="mb-4">
            <label className="block text-purple-800 font-medium mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-2 rounded-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Branch */}
          <div className="mb-4">
            <label className="block text-purple-800 font-medium mb-1">
              Branch
            </label>
            <input
              type="text"
              placeholder="e.g. CSE"
              className="w-full p-2 rounded-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Skills (UPDATED) */}
          <div className="mb-4">
  <label className="block text-purple-800 font-medium mb-1">
    Skills
  </label>

  <div className="flex flex-wrap gap-2 mb-2">
  {skills.map((skill, index) => (
  <div
    key={index}
    className="flex items-center bg-purple-500 text-white px-3 py-1 rounded-full text-sm"
  >
    {skill}
    <button
      onClick={() => setSkills(skills.filter((_, i) => i !== index))}
      className="ml-2 text-white hover:text-gray-200"
    >
      ✕
    </button>
  </div>
))}
  </div>

  <input
    type="text"
    value={inputValue}
    onChange={(e) => setInputValue(e.target.value)}
    onKeyDown={handleKeyDown}
    placeholder="Add a skill and press Enter..."
    className="w-full p-2 rounded-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
  />
</div>

          {/* Domains */}
          <div className="mb-4">
            <label className="block text-purple-800 font-medium mb-1">
              Domains
            </label>
            <input
              type="text"
              placeholder="Web Dev, AI, Design..."
              className="w-full p-2 rounded-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Links */}
          <div className="mb-6">
            <label className="block text-purple-800 font-medium mb-1">
              Portfolio Links
            </label>
            <input
              type="text"
              placeholder="GitHub / LinkedIn"
              className="w-full p-2 rounded-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <button
  onClick={() => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2000);
  }}
  className="w-full bg-purple-700 text-white py-3 rounded-xl hover:bg-purple-800 transition"
>
  Save Profile
</button>
{saved && (
  <p className="text-green-700 text-center mt-4 font-medium">
    ✅ Profile saved successfully!
  </p>
)}

        </div>

      </div>

    </div>
  );
}

export default Profile;