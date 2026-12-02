"use client";
import { useState } from "react";

const COLORS = {
	safe: "bg-green-100 border-green-600 text-green-900",
	suspicious: "bg-amber-100 border-amber-600 text-amber-900",
	scam: "bg-red-100 border-red-600 text-red-900",
};

const T = {
	en: {
		heading: "Check a message",
		placeholder: "Paste the suspicious message here",
		check: "Check",
		checking: "Checking...",
		titles: {
			safe: "Looks safe",
			suspicious: "Be careful",
			scam: "Warning: likely a scam",
		},
		why: "Why",
		advice: "What to do",
	},
	ml: {
		heading: "സന്ദേശം പരിശോധിക്കുക",
		placeholder: "സംശയമുള്ള സന്ദേശം ഇവിടെ പേസ്റ്റ് ചെയ്യുക",
		check: "പരിശോധിക്കുക",
		checking: "പരിശോധിക്കുന്നു...",
		titles: {
			safe: "സുരക്ഷിതമാണെന്ന് തോന്നുന്നു",
			suspicious: "ശ്രദ്ധിക്കുക",
			scam: "മുന്നറിയിപ്പ്: തട്ടിപ്പായിരിക്കാം",
		},
		why: "കാരണങ്ങൾ",
		advice: "ചെയ്യേണ്ടത്",
	},
};

export default function ScamPage() {
	const [lang, setLang] = useState("en");
	const [text, setText] = useState("");
	const [result, setResult] = useState(null);
	const [loading, setLoading] = useState(false);
	const t = T[lang];

	async function check() {
		setLoading(true);
		setResult(null);
		try {
			const res = await fetch("/api/scam", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ text }),
			});
			setResult(await res.json());
		} catch (e) {
			setResult({ error: true });
		}
		setLoading(false);
	}

	return (
		<main className="mx-auto max-w-2xl p-6 text-xl">
			{/* Language switch */}
			<div className="mb-6 flex gap-2">
				<button
					onClick={() => setLang("en")}
					className={`flex-1 rounded-lg border-2 border-blue-700 p-3 text-xl font-bold ${
						lang === "en" ? "bg-blue-700 text-white" : "bg-white text-blue-700"
					}`}
				>
					English
				</button>
				<button
					onClick={() => setLang("ml")}
					className={`flex-1 rounded-lg border-2 border-blue-700 p-3 text-xl font-bold ${
						lang === "ml" ? "bg-blue-700 text-white" : "bg-white text-blue-700"
					}`}
				>
					മലയാളം
				</button>
			</div>

			<h1 className="mb-4 text-3xl font-bold">{t.heading}</h1>

			<textarea
				className="h-40 w-full rounded-lg border-2 border-gray-400 p-4 text-xl"
				placeholder={t.placeholder}
				value={text}
				onChange={(e) => setText(e.target.value)}
			/>
			<button
				onClick={check}
				disabled={loading || !text.trim()}
				className="mt-4 w-full rounded-lg bg-blue-700 p-4 text-2xl font-bold text-white disabled:opacity-50"
			>
				{loading ? t.checking : t.check}
			</button>

			{result && !result.error && (
				<div className={`mt-6 rounded-lg border-4 p-5 ${COLORS[result.verdict]}`}>
					<h2 className="text-2xl font-bold">{t.titles[result.verdict]}</h2>

					{result.reasons.length > 0 && (
						<>
							<p className="mt-4 font-semibold">{t.why}</p>
							<ul className="mt-1 list-disc space-y-1 pl-6">
								{result.reasons.map((r) => (
									<li key={r.en}>{lang === "en" ? r.en : r.ml}</li>
								))}
							</ul>
						</>
					)}

					<p className="mt-4 font-semibold">{t.advice}</p>
					<p className="mt-1">{lang === "en" ? result.advice_en : result.advice_ml}</p>
				</div>
			)}

			{result && result.error && (
				<p className="mt-6 text-red-700">Something went wrong. Please try again.</p>
			)}
		</main>
	);
}
