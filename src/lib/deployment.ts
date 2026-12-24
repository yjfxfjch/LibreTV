/** 构建标记供浏览器与预构建产物使用；服务端额外检查运行环境，不能靠客户端关闭限制。 */
export function isVercelMode(): boolean {
  return process.env.JCHTV_VERCEL_MODE === '1' || process.env.VERCEL === '1';
}
