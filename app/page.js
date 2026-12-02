"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useApp } from "@/lib/AppContext";

const ELDERLY_BUTTONS = [
  { href: "/help", key: "help", sub: "helpSub", color: "bg-blue-700", icon: "🤝" },
  { href: "/sos", key: "sos", sub: "sosSub", color: "bg-red-700", icon: "🚨" },
  { href: "/talk", key: "talk", sub: "talkSub", color: "bg-green-700", icon: "🎤" },
  { href: "/scam", key: "check", sub: "checkSub", color: "bg-amber-600", icon: "🛡️" },
];

function BigLink({ href, color, icon, title, sub }) {
  return (
    <Link
      href={href}
      className={`${color} flex min-h-40 flex-col items-center justify-center rounded-2xl p-4 text-center text-white shadow-lg active:scale-95`}
    >
      <span className="text-5xl">{icon}</span>
      <span className="mt-2 text-3xl font-bold">{title}</span>
      {sub && <span className="text-xl">{sub}</span>}
    </Link>
  );
}

export default function Home() {
  const { user, setUser, ready, t } = useApp();
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    supabase
      .from("profiles")
      .select("*")
      .order("role")
      .then(({ data }) => setProfiles(data || []));
  }, []);

  if (!ready) return null;

  // Not logged in: demo login cards
  if (!user) {
    return (
      <main className="mx-auto max-w-2xl p-6">
        <h1 className="text-3xl font-bold">{t.whoAreYou}</h1>
        <p className="mb-6 text-xl text-gray-600">{t.tapProfile}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {profiles.map((p) => (
            <button
              key={p.id}
              onClick={() => setUser(p)}
              className="rounded-2xl border-2 border-blue-700 bg-white p-5 text-left shadow active:scale-95"
            >
              <div className="text-2xl font-bold">{p.name}</div>
              <div className="text-xl text-blue-700">{t.roles[p.role]}</div>
            </button>
          ))}
        </div>
      </main>
    );
  }

  // Logged in: home by role
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-1 text-3xl font-bold">
        {t.hello}, {user.name}
      </h1>
      <p className="mb-6 text-xl text-gray-600">{t.roles[user.role]}</p>

      {user.role === "elderly" && (
        <div className="grid grid-cols-2 gap-4">
          {ELDERLY_BUTTONS.map((b) => (
            <BigLink key={b.href} href={b.href} color={b.color} icon={b.icon} title={t[b.key]} sub={t[b.sub]} />
          ))}
        </div>
      )}

      {user.role === "volunteer" && (
        <div className="grid grid-cols-1 gap-4">
          <BigLink href="/volunteer" color="bg-blue-700" icon="📋" title={t.requests} />
        </div>
      )}

      {user.role === "family" && (
        <div className="grid grid-cols-1 gap-4">
          <BigLink href="/family" color="bg-purple-700" icon="👨‍👩‍👧" title={t.family} />
        </div>
      )}

      {user.role === "coordinator" && (
        <div className="grid grid-cols-1 gap-4">
          <BigLink href="/coordinator" color="bg-teal-700" icon="🗺️" title={t.coordinator} />
        </div>
      )}
    </main>
  );
}