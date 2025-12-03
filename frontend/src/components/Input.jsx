export default function Input({ label, ...props }) {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 mb-1 font-medium">{label}</label>
      <input
        {...props}
        className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 
                   focus:ring-blue-500 focus:outline-none"
      />
    </div>
  );
}
