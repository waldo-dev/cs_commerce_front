"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  FolderTree, 
  ShoppingCart,
  Store,
  Settings,
  Building2,
  Users
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { isPlatformAdmin } from "@/lib/utils/roles";

// Menú para administradores de tienda
const storeMenuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/productos", label: "Productos", icon: Package },
  { href: "/categorias", label: "Categorías", icon: FolderTree },
  { href: "/clientes", label: "Clientes", icon: Users },
  { href: "/ordenes", label: "Órdenes", icon: ShoppingCart },
  { href: "/tienda", label: "Mi Tienda", icon: Store },
  { href: "/configuracion", label: "Configuración", icon: Settings },
];

// Menú para administradores de plataforma
const platformMenuItems = [
  { href: "/platform", label: "Dashboard", icon: LayoutDashboard },
  { href: "/platform/tiendas", label: "Tiendas", icon: Building2 },
  { href: "/platform/usuarios", label: "Usuarios", icon: Users },
  { href: "/platform/configuracion", label: "Configuración", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const isPlatform = isPlatformAdmin(user);

  const menuItems = isPlatform ? platformMenuItems : storeMenuItems;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">ChilSmart</h1>
        <p className="text-sm text-gray-500">
          {isPlatform ? 'Plataforma' : 'Commerce Admin'}
        </p>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-700 hover:bg-gray-50"
              )}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}


