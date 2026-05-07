import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const opportunities = [
    {
      title: "Hackathon Team",
      role: "Frontend Developer",
      domain: "Web Dev",
    },
    {
      title: "AI Research Project",
      role: "ML Engineer",
      domain: "AI/ML",
    },
    {
      title: "App Development",
      role: "UI/UX Designer",
      domain: "Design",
    },
  ];

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-purple-200 via-purple-300 to-purple-400">
      {/* Mobile Navbar */}
<div className="md:hidden flex justify-between items-center bg-white/30 backdrop-blur-lg p-4 rounded-xl mb-4">
  <h2 className="text-xl font-bold text-purple-900">CampusGrid</h2>

  <button
    onClick={() => navigate("/profile")}
    className="text-purple-800 font-medium"
  >
    👤 Profile
  </button>
</div>
      
      {/* Sidebar */}
      <div className="w-64 bg-white/30 backdrop-blur-lg p-6 border-r border-white/40">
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

          <button
            onClick={() => navigate("/profile")}
            className="block w-full text-left text-purple-800 hover:text-purple-900 font-medium"
          >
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
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-purple-900">
            Opportunities
          </h1>

          <input
            type="text"
            placeholder="Search..."
            className="p-2 rounded-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/30 p-6 rounded-2xl shadow-lg border border-white/40 transition duration-300 hover:scale-[1.03] hover:shadow-2xl"
            >
              <h2 className="text-xl font-semibold text-purple-800">
                {item.title}
              </h2>

              <p className="text-sm text-purple-700 mt-2">
                Role: {item.role}
              </p>

              <p className="text-sm text-purple-700">
                Domain: {item.domain}
              </p>

              <button
                onClick={() => navigate("/details")}
                className="mt-4 w-full bg-purple-700 text-white py-2 rounded-lg hover:bg-purple-800 transition"
              >
                View Details
              </button>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default Dashboard;