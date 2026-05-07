import { useNavigate } from "react-router-dom";

function Applications() {
  const navigate = useNavigate();

  const applications = [
    {
      title: "Hackathon Team",
      role: "Frontend Developer",
      status: "Pending",
    },
    {
      title: "AI Research Project",
      role: "ML Engineer",
      status: "Accepted",
    },
    {
      title: "App Development",
      role: "UI/UX Designer",
      status: "Rejected",
    },
  ];

  const getStatusColor = (status) => {
    if (status === "Accepted") return "bg-green-500";
    if (status === "Rejected") return "bg-red-500";
    return "bg-yellow-500";
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-purple-200 via-purple-300 to-purple-400">
      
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

          <button
            onClick={() => navigate("/profile")}
            className="block w-full text-left text-purple-800 hover:text-purple-900 font-medium"
          >
            👤 Profile
          </button>

          <button className="block w-full text-left text-purple-900 font-semibold">
            📄 Applications
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        
        <h1 className="text-3xl font-bold text-purple-900 mb-6">
          Your Applications
        </h1>

        <div className="space-y-4">
          {applications.map((app, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/30 p-4 rounded-xl shadow-lg border border-white/40 flex justify-between items-center"
            >
              <div>
                <h2 className="text-lg font-semibold text-purple-800">
                  {app.title}
                </h2>
                <p className="text-sm text-purple-700">
                  Role: {app.role}
                </p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-white text-sm ${getStatusColor(app.status)}`}
              >
                {app.status}
              </span>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default Applications;