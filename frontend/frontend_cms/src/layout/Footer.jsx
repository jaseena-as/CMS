export default function Footer() {
  return (
    <footer className="w-full bg-slate-300 border border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-3 text-center">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} CarePlus Clinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
