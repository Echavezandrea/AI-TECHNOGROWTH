import { Outlet, useLocation, Link } from "react-router-dom";
import { Home, BarChart3, Settings, Bell, Sprout } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: Home },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
    { path: "/control", label: "Control", icon: Settings },
    { path: "/alerts", label: "Alerts", icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-green-400">

      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-64 lg:overflow-y-auto lg:bg-white lg:border-r lg:border-gray-200">

        {/* Logo Section */}
        <div className="flex h-16 items-center gap-3 border-b border-gray-200 px-6">

          <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
            <Sprout className="w-6 h-6 text-white" />
          </div>

          <div>
            <h1 className="font-bold text-gray-800">
              Chinese Cabbage
            </h1>

            <p className="text-xs text-gray-600">
              Monitor System
            </p>
          </div>

        </div>

        {/* Navigation */}
        <nav className="mt-6 px-3">

          {navItems.map((item) => {

            const Icon = item.icon;

            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-3 mb-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >

                <Icon className="w-5 h-5" />

                <span>{item.label}</span>

              </Link>
            );
          })}

        </nav>

      </aside>

      {/* Main Content */}
      <main className="lg:pl-64 min-h-screen">

        {/* Top Header */}
        <header className="bg-green-700 h-16 flex items-center justify-between px-6 shadow-md">

          <div>
            <h2 className="text-white font-bold text-lg">
              Chinese Cabbage Monitor
            </h2>

            <p className="text-green-100 text-xs">
              Day 27 - Growth Stage: Late Vegetative
            </p>
          </div>

          <div className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white">
            🔔
          </div>

        </header>

        {/* Routed Pages Render Here */}
        <div className="p-6">

          <Outlet />

        </div>

      </main>

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">

        <nav className="flex justify-around items-center h-16">

          {navItems.map((item) => {

            const Icon = item.icon;

            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center flex-1 h-full ${
                  isActive
                    ? "text-green-600"
                    : "text-gray-600"
                }`}
              >

                <Icon className="w-5 h-5 mb-1" />

                <span className="text-xs">
                  {item.label}
                </span>

              </Link>
            );
          })}

        </nav>

      </div>

    </div>
  );
}