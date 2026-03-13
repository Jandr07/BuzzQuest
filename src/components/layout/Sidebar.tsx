"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Zap, Globe, User, BookOpen, Trophy, Settings } from "lucide-react"

const mainNav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/challenge", label: "Daily Challenge", icon: Zap },
  { href: "/feed", label: "Hive Feed", icon: Globe, badge: 3 },
  { href: "/profile", label: "My Profile", icon: User },
]

const secondaryNav = [
  { href: "/library", label: "Challenge Library", icon: BookOpen },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/settings", label: "Settings", icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex flex-col w-56 shrink-0 bg-white border-r-2 border-[#F0EDE8] h-screen sticky top-0">
      
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b-2 border-[#F0EDE8]">
        <div className="w-10 h-10 bg-honey rounded-xl flex items-center justify-center text-xl shadow-[0_3px_0_#E08A00]">
          🐝
        </div>
        <div>
          <div className="font-fredoka text-xl text-[#2C1810] leading-none">BuzzQuest</div>
          <div className="text-[10px] font-bold text-[#8B6914] tracking-wide mt-0.5">Social Skills Hive</div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="flex flex-col gap-1 px-2 pt-4">
        <div className="text-[10px] font-extrabold text-[#C0B090] tracking-widest uppercase px-3 pb-2">
          Menu
        </div>
        {mainNav.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all border-l-[3px] ${
                active
                  ? "bg-[#FFF3D6] text-[#D4760A] border-honey"
                  : "text-[#8B6914] border-transparent hover:bg-[#FFFBF0] hover:text-[#2C1810]"
              }`}
            >
              <Icon size={18} />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className="bg-red-500 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">
                  {badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Secondary nav */}
      <nav className="flex flex-col gap-1 px-2 pt-5">
        <div className="text-[10px] font-extrabold text-[#C0B090] tracking-widest uppercase px-3 pb-2">
          Discover
        </div>
        {secondaryNav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all border-l-[3px] ${
                active
                  ? "bg-[#FFF3D6] text-[#D4760A] border-honey"
                  : "text-[#8B6914] border-transparent hover:bg-[#FFFBF0] hover:text-[#2C1810]"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* User card at bottom */}
      <div className="mt-auto mx-3 mb-4 p-3 bg-[#FFFBF0] rounded-xl border-2 border-[#FFF3D6]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-[#2C1810] rounded-full flex items-center justify-center text-lg">
            🐝
          </div>
          <div>
            <div className="text-sm font-extrabold text-[#2C1810]">Maya Chen</div>
            <div className="text-xs font-bold text-[#D4760A]">🐝 Worker Bee</div>
          </div>
        </div>
        <div className="mt-2.5">
          <div className="flex justify-between text-[10px] font-extrabold text-[#8B6914] mb-1">
            <span>1,240 XP</span>
            <span>2,000 XP</span>
          </div>
          <div className="h-2 bg-[#F0EDE8] rounded-full overflow-hidden">
            <div className="h-full w-[62%] bg-gradient-to-r from-honey to-yellow-300 rounded-full" />
          </div>
        </div>
      </div>

    </aside>
  )
}