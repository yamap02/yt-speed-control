import { defineConfig } from "wxt";

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ["@wxt-dev/module-react"],
  manifest: {
    name: "YouTube Speed Control",
    permissions: ["storage"],
    host_permissions: ["https://www.youtube.com/*"],
    content_security_policy: {
      extension_pages: "script-src 'self'; object-src 'self';",
    },
  },
  webExt: {
    // 自動操作によるログインブロックを回避するためのフラグ
    chromiumArgs: [
      '--disable-blink-features=AutomationControlled',
    ],
    // 起動時に自動で開くページ（開発対象サイトに変更する）
    startUrls: [
      'https://www.youtube.com',
    ],
  },
});
