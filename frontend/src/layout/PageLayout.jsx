export default function PageLayout({ title, children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-xl mx-auto pt-16 px-4">
        <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
          {title}
        </h1>

        <div className="bg-white shadow-md rounded-xl p-8">{children}</div>
      </div>
    </div>
  );
}
