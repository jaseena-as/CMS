export default function Header() {
  return (
    <header className="w-full bg-slate-300 border border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md bg-blue-600 text-white flex items-center justify-center font-semibold">
            CP
          </div>
          <div>
            <h1 className="text-sm font-semibold text-gray-800">
              CarePlus Clinic
            </h1>
            <p className="text-xs text-gray-500">
              Clinic Management System
            </p>
          </div>
        </div>

        <span className="text-sm text-gray-500">
          Secure Login Portal
        </span>
      </div>
    </header>
  );
}
