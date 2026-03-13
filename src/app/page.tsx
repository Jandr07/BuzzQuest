import Link from "next/link"
import Sidebar from "@/components/layout/Sidebar";

function StatChip({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 bg-white border-2 border-[#F0EDE8] rounded-full px-3 py-1.5 text-sm font-extrabold text-[#2C1810]">
      <span>{icon}</span>
      <span>{label}</span>
    </div>
  )
}

function DailyChallenge() {
  return (
    <div className="relative bg-[#F5A623] rounded-2xl p-6 overflow-hidden shadow-[0_4px_0_#E08A00] mb-5">
      <div
        className="absolute right-[-20px] top-[-20px] w-48 h-48 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='64'%3E%3Cpolygon points='28,2 54,16 54,48 28,62 2,48 2,16' fill='white'/%3E%3C/svg%3E")`,
          backgroundSize: "56px 64px",
        }}
      />
      <div className="inline-flex items-center gap-1 bg-white/20 text-white text-[11px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-lg mb-3">
        ⭐ Daily Challenge
      </div>
      <h2 className="text-2xl text-white leading-snug mb-2" style={{ fontFamily: "'Fredoka One', cursive" }}>
        Compliment a stranger's energy
      </h2>
      <p className="text-white/80 text-sm leading-relaxed mb-4 max-w-lg">
        Give one genuine compliment to someone you don't know well — a barista, coworker, or neighbour. Focus on something specific and real you notice about them.
      </p>
      <div className="flex items-center gap-2 mb-5 flex-wrap">
        <div className="bg-white/20 text-white text-xs font-extrabold px-3 py-1.5 rounded-lg">●●○ Medium</div>
        <div className="bg-white/20 text-white text-xs font-extrabold px-3 py-1.5 rounded-lg">⚡ +50 XP</div>
        <div className="bg-white/20 text-white text-xs font-extrabold px-3 py-1.5 rounded-lg">⏱ ~5 min</div>
      </div>
      <Link
        href="/challenge"
        className="inline-block bg-white font-extrabold text-lg px-8 py-3 rounded-2xl shadow-[0_4px_0_rgba(255,255,255,0.4)] hover:-translate-y-0.5 transition-all duration-75 text-[#E08A00]"
        style={{ fontFamily: "'Fredoka One', cursive" }}
      >
        Let's Buzz! →
      </Link>
    </div>
  )
}

function BonusCard({ icon, title, xp, dots }: { icon: string; title: string; xp: string; dots: number }) {
  return (
    <Link
      href="/challenge"
      className="bg-white rounded-2xl shadow-[0_3px_0_#E0D0B8] p-4 border-2 border-transparent hover:border-[#F5A623] hover:-translate-y-0.5 transition-all duration-150 block"
    >
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-sm font-extrabold text-[#2C1810] leading-snug mb-3">{title}</div>
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold text-[#D4760A]">⚡ {xp}</span>
        <div className="flex gap-1">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${i <= dots ? "bg-[#F5A623]" : "bg-[#EEE]"}`} />
          ))}
        </div>
      </div>
    </Link>
  )
}

function StreakBanner() {
  return (
    <div className="bg-[#FFF3D6] border-2 border-[#F5A623] rounded-2xl p-4 flex items-center gap-4">
      <span className="text-4xl">🔥</span>
      <div className="flex-1">
        <div className="text-base text-[#2C1810]" style={{ fontFamily: "'Fredoka One', cursive" }}>On fire this week!</div>
        <div className="text-xs font-bold text-[#8B6914]">Don't break the chain</div>
      </div>
      <div className="text-4xl text-[#E08A00]" style={{ fontFamily: "'Fredoka One', cursive" }}>7</div>
    </div>
  )
}

function MiniCalendar() {
  const days = ["S", "M", "T", "W", "T", "F", "S"]
  const completed = [1, 2, 3, 5, 6, 7, 8, 10, 11, 12]
  const today = 12

  return (
    <div className="bg-white rounded-2xl shadow-[0_3px_0_#E0D0B8] p-4">
      <div className="text-base text-[#2C1810] mb-3" style={{ fontFamily: "'Fredoka One', cursive" }}>📅 March 2026</div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {days.map((d, i) => (
          <div key={i} className="text-center text-[10px] font-extrabold text-[#8B6914]">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
          <div
            key={d}
            className={`aspect-square rounded-md flex items-center justify-center text-[10px] font-bold cursor-pointer hover:scale-110 transition-transform
              ${completed.includes(d) && d >= 6 ? "bg-[#E08A00] text-white" : ""}
              ${completed.includes(d) && d < 6 ? "bg-[#F5A623] text-white" : ""}
              ${!completed.includes(d) && d !== today ? "bg-[#F5F5F0] text-[#BBB]" : ""}
              ${d === today ? "ring-2 ring-[#F5A623] text-[#D4760A]" : ""}
            `}
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  )
}

function RankProgress() {
  return (
    <div className="bg-white rounded-2xl shadow-[0_3px_0_#E0D0B8] p-4">
      <div className="text-base text-[#2C1810] mb-3" style={{ fontFamily: "'Fredoka One', cursive" }}>🐝 Rank Progress</div>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">🐝</span>
        <div>
          <div className="text-base text-[#2C1810]" style={{ fontFamily: "'Fredoka One', cursive" }}>Worker Bee</div>
          <div className="text-xs font-bold text-[#8B6914]">Next: 🌸 Field Bee at 2,000 XP</div>
        </div>
      </div>
      <div className="h-2.5 bg-[#F0EDE8] rounded-full overflow-hidden">
        <div className="h-full w-[62%] bg-gradient-to-r from-[#F5A623] to-yellow-300 rounded-full" />
      </div>
      <div className="flex justify-between text-[10px] font-extrabold text-[#8B6914] mt-1">
        <span>1,240 XP</span>
        <span>2,000 XP</span>
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl lg:text-3xl text-[#2C1810]" style={{ fontFamily: "'Fredoka One', cursive" }}>
            Good morning, Maya! 🌸
          </h1>
          <p className="text-sm text-[#8B6914] font-semibold mt-1">
            Your hive awaits. Let's build those social wings.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <StatChip icon="🔥" label="7 day streak" />
          <StatChip icon="⚡" label="1,240 XP" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">
        <div>
          <DailyChallenge />
          <h2 className="text-lg text-[#2C1810] mb-3" style={{ fontFamily: "'Fredoka One', cursive" }}>
            Bonus Challenges
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <BonusCard icon="🤝" title="Start a conversation with a total stranger" xp="+80 XP" dots={3} />
            <BonusCard icon="😄" title="Make someone genuinely laugh today" xp="+30 XP" dots={1} />
            <BonusCard icon="📞" title="Call someone you haven't spoken to in a month" xp="+60 XP" dots={2} />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <StreakBanner />
          <MiniCalendar />
          <RankProgress />
        </div>
      </div>
    </div>
    
  )
}