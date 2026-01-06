export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Find Your Study Buddy 📚
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Connect with fellow students who share your academic interests and study together!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">👤</div>
            <h3 className="text-xl font-semibold mb-2">Create Profile</h3>
            <p className="text-gray-600">Share your subjects and study preferences</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">Find Matches</h3>
            <p className="text-gray-600">Discover students with similar interests</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">📖</div>
            <h3 className="text-xl font-semibold mb-2">Study Together</h3>
            <p className="text-gray-600">Collaborate and achieve your goals</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <ol className="text-left list-decimal list-inside space-y-2 text-gray-700">
            <li>Create your profile with your name and subjects you're studying</li>
            <li>Browse other student profiles</li>
            <li>View matches based on shared subjects</li>
            <li>Connect and start studying together!</li>
          </ol>
        </div>
      </div>
    </div>
  );
}