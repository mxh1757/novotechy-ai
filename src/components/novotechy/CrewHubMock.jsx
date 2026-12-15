import { MapPin } from "lucide-react";

const rows = [
  { initials: "NY", name: "NyxVice", activity: "Heist Prep", platform: "PS5", region: "NA" },
  { initials: "LU", name: "LunaVexx", activity: "Roleplay", platform: "PS5", region: "EU" },
  { initials: "RI", name: "RikoBravado", activity: "Car Meet", platform: "PS5", region: "NA" },
];

export default function CrewHubMock() {
  return (
    <div className="rounded-2xl overflow-hidden glass-panel-strong border border-black/5 dark:border-white/10 shadow-2xl">
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-black/5 dark:border-white/10">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        <div className="ml-3 text-[10px] font-mono text-muted-foreground truncate">atlascrewhub.com/crew</div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {["All Platforms", "Heist", "NA"].map((f, i) => (
            <span
              key={f}
              className={`text-[10px] px-2 py-0.5 rounded-full border ${
                i === 0
                  ? "bg-[#00d4ff]/15 text-[#00d4ff] border-[#00d4ff]/30"
                  : "bg-black/5 dark:bg-white/5 text-muted-foreground border-black/5 dark:border-white/10"
              }`}
            >
              {f}
            </span>
          ))}
          <span className="ml-auto text-[9px] font-mono text-muted-foreground">12 listings</span>
        </div>

        <div className="space-y-1.5">
          {rows.map((r) => (
            <div key={r.name} className="flex items-center justify-between gap-2 rounded-lg bg-black/5 dark:bg-white/5 px-3 py-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#00d4ff]/30 to-[#ff3e8f]/30 flex items-center justify-center text-[8px] font-bold flex-shrink-0">
                  {r.initials}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-medium truncate">{r.name}</div>
                  <div className="text-[9px] text-[#ff3e8f]">{r.activity}</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span className="hidden sm:inline text-[9px] px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 text-muted-foreground">{r.platform}</span>
                <span className="flex items-center gap-0.5 text-[9px] text-muted-foreground">
                  <MapPin className="w-2.5 h-2.5" /> {r.region}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-muted-foreground pt-1">
          <span>PS5 · Xbox · PC</span>
          <span className="text-[#ff3e8f]">Share to Discord</span>
        </div>
      </div>
    </div>
  );
}