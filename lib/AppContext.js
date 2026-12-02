"use client";
import { createContext, useContext, useEffect, useState } from "react";

export const TEXT = {
	en: {
		appName: "ElderCare 360",
		whoAreYou: "Who are you?",
		tapProfile: "Tap your name to continue",
		switchUser: "Switch user",
		hello: "Hello",
		help: "Help",
		helpSub: "Ask a neighbour",
		sos: "SOS",
		sosSub: "Emergency",
		talk: "Talk",
		talkSub: "Talk to Sahayak",
		check: "Check message",
		checkSub: "Is it a scam?",
		requests: "Open requests",
		family: "Family dashboard",
		coordinator: "Area dashboard",
		roles: { elderly: "Elderly", volunteer: "Volunteer", family: "Family", coordinator: "Coordinator" },
	},
	ml: {
		appName: "ElderCare 360",
		whoAreYou: "നിങ്ങൾ ആരാണ്?",
		tapProfile: "തുടരാൻ നിങ്ങളുടെ പേരിൽ അമർത്തുക",
		switchUser: "ഉപയോക്താവിനെ മാറ്റുക",
		hello: "നമസ്കാരം",
		help: "സഹായം",
		helpSub: "അയൽക്കാരോട് ചോദിക്കുക",
		sos: "SOS",
		sosSub: "അടിയന്തരം",
		talk: "സംസാരിക്കുക",
		talkSub: "സഹായകിനോട് സംസാരിക്കുക",
		check: "സന്ദേശം പരിശോധിക്കുക",
		checkSub: "ഇത് തട്ടിപ്പാണോ?",
		requests: "തുറന്ന അഭ്യർത്ഥനകൾ",
		family: "കുടുംബ ഡാഷ്ബോർഡ്",
		coordinator: "പ്രദേശ ഡാഷ്ബോർഡ്",
		roles: { elderly: "വയോജനം", volunteer: "സന്നദ്ധപ്രവർത്തകൻ", family: "കുടുംബം", coordinator: "കോർഡിനേറ്റർ" },
	},
};

const Ctx = createContext(null);

export function AppProvider({ children }) {
	const [lang, setLangState] = useState("en");
	const [user, setUserState] = useState(null);
	const [ready, setReady] = useState(false);

	useEffect(() => {
		try {
			const l = localStorage.getItem("lang");
			if (l === "en" || l === "ml") setLangState(l);
			const u = localStorage.getItem("user");
			if (u) setUserState(JSON.parse(u));
		} catch (e) {}
		setReady(true);
	}, []);

	function setLang(l) {
		setLangState(l);
		try { localStorage.setItem("lang", l); } catch (e) {}
	}
	function setUser(u) {
		setUserState(u);
		try {
			if (u) localStorage.setItem("user", JSON.stringify(u));
			else localStorage.removeItem("user");
		} catch (e) {}
	}

	return (
		<Ctx.Provider value={{ lang, setLang, user, setUser, ready, t: TEXT[lang] }}>
			{children}
		</Ctx.Provider>
	);
}

export const useApp = () => useContext(Ctx);
