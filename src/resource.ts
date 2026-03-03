/**
 * 简单的环境检测
 */
import { join } from "path";
import { app } from "electron";
function isProduction(): boolean {
  return (
    typeof process !== "undefined" && process.env.NODE_ENV === "production"
  );
}

/**
 * 获取资源路径
 */
export function getAssetPath(assetPath: string): string {
  if (isProduction()) {
    // 生产环境

    const resourcePath = join(app.getAppPath(), "dist", assetPath);
    return `file://${resourcePath}`;
  } else {
    // 开发环境
    return assetPath;
  }
}
