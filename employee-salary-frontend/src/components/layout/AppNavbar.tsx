export default function AppNavbar() {
  return (
    <header className="h-16 bg-white border-b px-8 flex items-center justify-between">
      <h2 className="text-xl font-semibold">
        Employee Salary Management
      </h2>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">
          HR
        </div>

        <div>
          <p className="font-medium">HR Manager</p>
          <p className="text-xs text-gray-500">
            admin@acme.com
          </p>
        </div>
      </div>
    </header>
  );
}