import { useState } from "react";
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  ClipboardList,
  CreditCard,
  Users,
  FileText,
  BarChart3,
  UserX,
  UserRound,
  X,
  ChevronDown,
  Settings,
  LogOut
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Students", icon: Users },
  { name: "Teachers", icon: GraduationCap },
  { name: "Courses", icon: BookOpen },
  {
    name: "Users",
    icon: Users,
    submenu: [
      { name: "All Users", icon: UserRound },
      { name: "Block Users", icon: UserX },
    ],
  },
  { name: "Enrollments", icon: ClipboardList },
  { name: "Payments", icon: CreditCard },
  { name: "Exams", icon: FileText },
  { name: "Reports", icon: BarChart3 },
];
const handleSubmenuclick = (subItem)=>{
  setActivePage(subItem.name);
  onclose()
}

function Sidebar({
  activePage = "Dashboard",
  setActivePage = () => { },
  isOpen = false,
  onClose = () => { },
}) {
  const [expandedMenu, setExpandedMenu] = useState("Users");

  const handleMenuClick = (item) => {
    if (item.submenu) {
      setExpandedMenu(expandedMenu === item.name ? null : item.name);
    } else {
      setActivePage(item.name);
      onClose();
    }
  };

  const handleSubmenuClick = (subItem) => {
    setActivePage(subItem.name);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 w-64 h-screen bg-[#172554] text-white flex flex-col transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
      >
        {/* Header */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold">techLearn</h1>
              <p className="text-xs text-slate-400">Education Platform</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-300">
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto">
          <p className="text-xs uppercase tracking-wider text-slate-400 px-3 mb-4">
            Main menu
          </p>

          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isExpanded = expandedMenu === item.name;
              const isActive = activePage === item.name;
              const hasActiveSubmenu = item.submenu?.some(
                (sub) => sub.name === activePage
              );

              return (
                <div key={item.name}>
                  <button
                    onClick={() => handleMenuClick(item)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${isActive || hasActiveSubmenu
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      <span>{item.name}</span>
                    </div>
                    {item.submenu && (
                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""
                          }`}
                      />
                    )}
                  </button>

                  {/* Submenu */}
                  {item.submenu && (
                    <div
                      className={`grid transition-all duration-300 ${isExpanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <div className="ml-6 mt-2 pl-4 border-l border-slate-600 space-y-1">
                          {item.submenu.map((subItem) => {
                            const SubIcon = subItem.icon;
                            const subActive = activePage === subItem.name;

                            return (
                              <button
                                key={subItem.name}
                                onClick={() => handleSubmenuClick(subItem)}
                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200
                                   ${subActive
                                    ? "bg-blue-500/20 text-blue-300 font-semibold"
                                    : "text-slate-400 hover:text-white hover:bg-white/10"
                                  }`}
                              >
                                <SubIcon size={17} />
                                <span>{subItem.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="text-xs uppercase tracking-wider text-slate-400 px-3 mt-8 mb-4">
            System
          </p><button

            className={`
            w-full 
            flex item-cnter gap-w 
            px-4 py-3 rounded-b-xl text-sm 
           transition-all duration-200
           ${activePage === "Setting"


                ? "bg-blue-500/20 text-blue-300 font-semibold"
                : "text-slate-400 hover:text-white hover:bg-white/10"

              }


            `}
          >
            <Settings size={19} />
            <span>
              Setting
            </span>
          </button>
        </nav>

        <div className="p-4 border-t border-white/10 shrink-0">
          <button

            className={`
            w-full 
            flex item-cnter gap-w 
            px-4 py-3 rounded-b-xl text-sm 
           text-slate-300 
           hover:bg-red-500/20
            hover:text-red-600
           transition-all duration-200
           

            `}
          >
            <LogOut size={19} />
            <span>
              Logout
            </span>
          </button>

        </div>





      </aside>
    </>
  );
}

export default Sidebar;
