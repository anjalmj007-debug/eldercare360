"use client";
import Link from "next/link";
import { useApp } from "@/lib/AppContext";

export default function Header() {
	const { lang, setLang, user, setUser, t } = useApp();

	return (
		<header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b-2 border-blue-700 bg-white px-4 py-3">
			<Link href="/" className="text-2xl font-bold text-blue-800">
				{t.appName}
			</Link>

			<div className="flex items-center gap-2">
				<div className="flex overflow-hidden rounded-lg border-2 border-blue-700">
					<button
						onClick={() => setLang("en")}
						className={`px-4 py-2 text-lg font-bold ${lang === "en" ? "bg-blue-700 text-white" : "bg-white text-blue-700"}`}
					>
						English
					</button>
					<button
						onClick={() => setLang("ml")}
						className={`px-4 py-2 text-lg font-bold ${lang === "ml" ? "bg-blue-700 text-white" : "bg-white text-blue-700"}`}
					>
						മലയാളം
					</button>
				</div>

				{user && (
					<button
						onClick={() => setUser(null)}
						className="rounded-lg border-2 border-gray-400 px-3 py-2 text-lg"
						title={t.switchUser}
					>
						{user.name} ✕
					</button>
				)}
			</div>
		</header>
	);
}
