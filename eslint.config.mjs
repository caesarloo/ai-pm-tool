import { defineConfig, globalIgnores } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";
import tseslint from "typescript-eslint";

export default defineConfig([
  // 构建产物、工具脚本与配置本身不是插件源码，不参与 lint
  globalIgnores([
    "node_modules",
    "dist",
    "coverage",
    "esbuild.config.mjs",
    "eslint.config.mjs"
  ]),

  ...obsidianmd.configs.recommended,

  // tests/*.mjs 是 Node 环境脚本，不是插件源码
  {
    files: ["tests/**/*.mjs"],
    languageOptions: {
      globals: {
        console: "readonly",
        process: "readonly",
        require: "readonly",
        module: "readonly",
        __dirname: "readonly",
        __filename: "readonly",
        Buffer: "readonly"
      }
    },
    rules: {
      // 测试脚本用 import() 动态加载模块，不是 innerHTML 类注入
      "no-unsanitized/method": "off"
    }
  },

  // 只有 src 下的 TS 需要类型检查（tests 是 .mjs，不参与 project service）
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ["eslint.config.mjs"]
        },
        tsconfigRootDir: import.meta.dirname
      }
    }
  },

  // 仓库自定义（不是放宽审核规则）：
  // - sentence-case 带品牌词表（默认词表不认 AI PM Tool、OpenAI、SVN 等）；
  // - prefer-create-el 保持 error（recommended 默认 warn）；
  // - any 流入类型化参数 / async 传入 void 回调（审核 bot 反馈的同类问题本地前移，v0.1.2 起）。
  {
    files: ["src/**/*.ts"],
    plugins: { obsidianmd, "@typescript-eslint": tseslint.plugin },
    rules: {
      "obsidianmd/prefer-create-el": "error",
      "@typescript-eslint/no-unsafe-argument": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "obsidianmd/ui/sentence-case": [
        "error",
        {
          mode: "loose",
          brands: ["AI PM Tool", "OpenAI", "DeepSeek", "SecretStorage", "Obsidian"],
          acronyms: ["SVN", "API", "LLM", "SMTP", "HTTP", "HTTPS", "TLS", "URL", "ID", "AI", "PM", "YAML", "REST", "JSON", "RFC", "GBK", "UTF"],
          ignoreWords: ["data.json"],
          ignoreRegex: ["AI-PM-TOOL"]
        }
      ]
    }
  }
]);
