"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Zap, Globe, User } from "lucide-react"

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/challenge", label: "Challenge", icon: Zap },
  { href: "/feed", label: "Hive", icon: Globe },
  { href: "/profile", label: "Profile", icon: User },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-[#F0EDE8] z-50">
      <div className="flex h-16">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className="flex-1 flex flex-col items-center justify-center gap-1 transition-transform active:scale-90"
            >
              {active && (
                <span className="absolute top-2 w-1 h-1 bg-honey rounded-full" />
              )}
              <Icon
                size={22}
                className={active ? "text-[#E08A00]" : "text-[#C0B090]"}
              />
              <span className={`text-[10px] font-extrabold ${active ? "text-[#E08A00]" : "text-[#C0B090]"}`}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
      {/* Safe area padding for iPhone home bar */}
      <div className="h-safe-area-inset-bottom bg-white" />
    </nav>
  )
}