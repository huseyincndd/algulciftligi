import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "images.unsplash.com",
			},
			{
				protocol: "https",
				hostname: "akcamzeytincilik.com",
			},
			{
				protocol: "https",
				hostname: "www.eatthis.com",
			},
			{
				protocol: "https",
				hostname: "www.lovefrenchfood.com",
			},
			{
				protocol: "https",
				hostname: "ofugvfegxwvxjwfglsvn.supabase.co",
			},
			{
				protocol: "https",
				hostname: "villaqrmenu.b-cdn.net",
			},
		],
	},
};

export default nextConfig;
