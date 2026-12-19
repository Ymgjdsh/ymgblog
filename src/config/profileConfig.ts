import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "https://avatars.githubusercontent.com/u/174717889?v=4", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "YMgjdsh",
	bio: "个人博客",
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/Ymgjdsh",
		},
	],
});
