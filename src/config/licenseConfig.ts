import type { LicenseConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 文章版权声明（文章页 License 区块消费）。类型见 src/types/config.ts。
 */
export const licenseConfig: LicenseConfig = withUserConfig("license", {
	enable: true,
	name: "转载请先取得作者许可",
	url: "https://github.com/Ymgjdsh",
});
