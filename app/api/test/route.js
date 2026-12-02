import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
	const { data, error } = await supabase.from("profiles").select("name, role");
	return NextResponse.json({
		url_set:
			!!process.env.NEXT_PUBLIC_SUPABASE_URL &&
			!process.env.NEXT_PUBLIC_SUPABASE_URL.includes("paste_"),
		key_set:
			!!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
			!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes("paste_"),
		error: error ? error.message : null,
		count: data ? data.length : 0,
		data,
	});
}
