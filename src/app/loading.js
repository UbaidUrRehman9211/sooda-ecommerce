export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="bg-white p-8 rounded-xl shadow-xl text-center">
        <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

        <h1 className="text-2xl font-bold mt-5">Loading...</h1>

        <p className="text-gray-500 mt-2">
          Please wait a moment.
        </p>
      </div>
    </div>
  );
}