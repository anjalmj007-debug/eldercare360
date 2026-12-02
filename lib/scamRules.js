export const RULES = [
	[/otp|\bpin\b|cvv/i, "Asks for OTP, PIN or CVV. Banks never do this"],
	[/blocked|suspended|kyc|expire|deactivat/i, "Creates fear about your account"],
	[/bit\.ly|tinyurl|\.xyz|\.top|\.click|https?:\/\/\d+\.\d+/i, "Suspicious or shortened link"],
	[/lottery|prize|won |reward|cashback|free gift/i, "Promises a prize or free money"],
	[/send money|transfer|collect request|pay now|upi/i, "Asks you to send or approve money"],
	[/arrest|police|customs|parcel|cbi|court/i, "Pretends to be an authority"],
	[/urgent|immediately|within 24|act now|last chance/i, "Pushes you to act in a hurry"],
];

export function checkRules(text) {
	const reasons = RULES.filter(([re]) => re.test(text)).map(([, r]) => r);
	const verdict =
		reasons.length === 0 ? "safe" : reasons.length === 1 ? "suspicious" : "scam";
	return { verdict, reasons };
}
