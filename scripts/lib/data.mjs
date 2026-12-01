import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseYaml } from './yaml.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, '../..');
export const DATA_DIR = path.join(ROOT_DIR, 'data');
export const GUIDES_DIR = path.join(DATA_DIR, 'guides');
export const METRICS_DIR = path.join(ROOT_DIR, 'metrics');
export const METRICS_PATH = path.join(METRICS_DIR, 'github.json');
export const SECURITY_DIR = path.join(ROOT_DIR, 'security');
export const SCANNABLE_KINDS = ['skills', 'plugins', 'mcp', 'subagents'];

export const KIND_DIRS = [
  {
    id: 'plugins',
    singular: 'plugin',
    label: { en: 'Plugins', zh: 'Plugins（复合插件）', ja: 'プラグイン' },
    badge: { en: 'Plugin', zh: 'Plugin', ja: 'プラグイン' },
    description: {
      en: 'Bundled extensions combining skills, connectors/MCP, subagents, hooks, or workflows.',
      zh: '打包好的复合扩展，通常组合了 Skills、MCP/Connectors、Subagents、Hooks 或工作流。',
      ja: 'Skills、Connector/MCP、Subagent、Hook、ワークフローを組み合わせたパッケージ型拡張。',
    },
  },
  {
    id: 'skills',
    singular: 'skill',
    label: { en: 'Skills', zh: 'Skills（技能包）', ja: 'Skills' },
    badge: { en: 'Skill', zh: 'Skill', ja: 'Skill' },
    description: {
      en: 'Standalone Agent Skills (SKILL.md, workflows, and scripts) loaded on demand.',
      zh: '独立的 Agent Skills（SKILL.md、任务工作流与本地脚本），按需加载。',
      ja: '必要なときに読み込む独立した Agent Skill（SKILL.md、ワークフロー、スクリプト）。',
    },
  },
  {
    id: 'mcp',
    singular: 'mcp',
    label: { en: 'MCP & Connectors', zh: 'MCP / Connectors', ja: 'MCP・Connector' },
    badge: { en: 'MCP', zh: 'MCP', ja: 'MCP' },
    description: {
      en: 'Model Context Protocol servers and external service connectors for tools and data.',
      zh: 'Model Context Protocol 服务器与外部服务连接器，用于接入工具和数据源。',
      ja: 'ツールやデータに接続する Model Context Protocol サーバーと外部サービス Connector。',
    },
  },
  {
    id: 'subagents',
    singular: 'subagent',
    label: { en: 'Subagents', zh: 'Subagents（子代理）', ja: 'Subagent' },
    badge: { en: 'Subagent', zh: 'Subagent', ja: 'Subagent' },
    description: {
      en: 'Specialized subagent definitions, expert personas, and role-based prompts.',
      zh: '专业子代理定义、领域专家角色与分工提示词集合。',
      ja: '専門 Subagent の定義、エキスパート人格、役割別プロンプト。',
    },
  },
  {
    id: 'configuration',
    singular: 'configuration',
    label: { en: 'Rules & Config', zh: '规则与配置', ja: 'ルール・設定' },
    badge: { en: 'Config', zh: '规则', ja: '設定' },
    description: {
      en: 'Rules packs, project briefs, and steering files such as AGENTS.md, CLAUDE.md, Cursor Rules, and Kiro Steering.',
      zh: '规则包、项目说明与导向文件，例如 AGENTS.md、CLAUDE.md、Cursor Rules 与 Kiro Steering。',
      ja: 'AGENTS.md、CLAUDE.md、Cursor Rules、Kiro Steering などのルールパック、プロジェクトブリーフ、ステアリングファイル。',
    },
  },
  {
    id: 'commands',
    singular: 'command',
    label: { en: 'Commands', zh: '斜杠命令', ja: 'コマンド' },
    badge: { en: 'Command', zh: '命令', ja: 'コマンド' },
    description: {
      en: 'Slash commands and reusable command prompts you can drop into coding agents.',
      zh: '可直接放入编码 Agent 的斜杠命令与可复用命令提示词。',
      ja: 'コーディングエージェントに追加できるスラッシュコマンドと再利用可能なコマンドプロンプト。',
    },
  },
  {
    id: 'templates',
    singular: 'template',
    label: { en: 'Templates', zh: '项目模板', ja: 'テンプレート' },
    badge: { en: 'Template', zh: '模板', ja: 'テンプレート' },
    description: {
      en: 'Cloneable agent project templates and starter kits for skills, plugins, and agent workflows.',
      zh: '可克隆的 Agent 项目模板，以及 Skill、Plugin 与 Agent 工作流的起始脚手架。',
      ja: 'クローンして使える Agent プロジェクトテンプレートと、Skill / Plugin / ワークフローのスターターキット。',
    },
  },
  {
    id: 'automation',
    singular: 'automation',
    label: { en: 'Automation & Hooks', zh: '自动化与 Hooks', ja: '自動化・Hooks' },
    badge: { en: 'Automation', zh: '自动化', ja: '自動化' },
    description: {
      en: 'Hooks, CI-run agent workflows, and scheduled or event-driven agent automations.',
      zh: 'Hooks、在 CI 中运行的 Agent 工作流，以及定时或事件驱动的 Agent 自动化。',
      ja: 'Hook、CI で実行する Agent ワークフロー、スケジュールまたはイベント駆動の Agent 自動化。',
    },
  },
  {
    id: 'tools',
    singular: 'tool',
    label: { en: 'Extension Tooling', zh: '扩展管理工具', ja: '拡張ツール' },
    badge: { en: 'Tool', zh: '工具', ja: 'ツール' },
    description: {
      en: 'Standalone tools for finding, installing, or managing agent extensions.',
      zh: '用于查找、安装或管理 Agent 扩展的独立工具。',
      ja: 'Agent 拡張の検索、インストール、管理に使う独立ツール。',
    },
  },
];

export const KIND_IDS = KIND_DIRS.map((k) => k.id);

export function readYamlFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return parseYaml(raw, path.relative(ROOT_DIR, filePath));
}

export function loadCategories() {
  const parsed = readYamlFile(path.join(DATA_DIR, 'categories.yml'));
  return parsed.categories || [];
}

export function loadAgents() {
  const parsed = readYamlFile(path.join(DATA_DIR, 'agents.yml'));
  return parsed.agents || [];
}

export function loadGuides() {
  if (!fs.existsSync(GUIDES_DIR)) return [];
  const files = fs
    .readdirSync(GUIDES_DIR)
    .filter((f) => f.endsWith('.yml') || f.endsWith('.yaml'))
    .sort();

  const guides = [];
  for (const file of files) {
    const fullPath = path.join(GUIDES_DIR, file);
    const relPath = path.relative(ROOT_DIR, fullPath);
    const agentId = file.replace(/\.(yml|yaml)$/, '');
    const raw = readYamlFile(fullPath);
    const items = Array.isArray(raw)
      ? raw
      : raw && Array.isArray(raw.guides)
        ? raw.guides
        : raw && typeof raw === 'object' && Object.keys(raw).length === 0
          ? []
          : null;

    guides.push({
      agentId,
      file,
      relPath,
      items,
      raw,
    });
  }

  return guides;
}

export function loadMetrics() {
  if (!fs.existsSync(METRICS_PATH)) return {};
  return JSON.parse(fs.readFileSync(METRICS_PATH, 'utf8'));
}

export function getSecurityPath(kind) {
  return path.join(SECURITY_DIR, `${kind}.json`);
}

export function loadSecurityScores(kind) {
  const filePath = getSecurityPath(kind);
  if (!fs.existsSync(filePath)) return {};
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

export function loadAllSecurityScores() {
  const byKind = {};
  for (const kind of SCANNABLE_KINDS) {
    byKind[kind] = loadSecurityScores(kind);
  }
  return byKind;
}

export function parseGitHubRepo(url) {
  if (typeof url !== 'string') return null;
  const match = url.match(/^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\/|$)/);
  if (!match) return null;
  return {
    owner: match[1],
    repo: match[2].replace(/\.git$/, ''),
    slug: `${match[1]}/${match[2].replace(/\.git$/, '')}`,
  };
}

export function loadAllEntries() {
  const metrics = loadMetrics();
  const securityByKind = loadAllSecurityScores();
  const entries = [];

  for (const kindDef of KIND_DIRS) {
    const dirPath = path.join(DATA_DIR, kindDef.id);
    if (!fs.existsSync(dirPath)) continue;
    const files = fs
      .readdirSync(dirPath)
      .filter((f) => f.endsWith('.yml') || f.endsWith('.yaml'))
      .sort();

    const kindSecurity = securityByKind[kindDef.id] || {};

    for (const file of files) {
      const fullPath = path.join(dirPath, file);
      const relPath = path.relative(ROOT_DIR, fullPath);
      const data = readYamlFile(fullPath);
      const gh = parseGitHubRepo(data.repo);
      const slugKey = gh ? gh.slug.toLowerCase() : null;
      const metric = slugKey ? metrics[slugKey] || null : null;
      const security = slugKey ? kindSecurity[slugKey] || null : null;

      entries.push({
        ...data,
        kind: kindDef.id,
        file,
        relPath,
        gh,
        metrics: metric,
        security,
        rawKeys: Object.keys(data),
      });
    }
  }

  return entries;
}
