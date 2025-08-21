#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

// ---------------------- Parse CLI args ----------------------
function parseArgs(argv) {
  const flags = {};
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    let arg = argv[i].trim();
    if (
      (arg.startsWith('"') && arg.endsWith('"')) ||
      (arg.startsWith("'") && arg.endsWith("'"))
    ) {
      arg = arg.slice(1, -1);
    }
    if (arg.startsWith("--")) {
      const eqIndex = arg.indexOf("=");
      if (eqIndex > -1) flags[arg.slice(2, eqIndex)] = arg.slice(eqIndex + 1);
      else if (argv[i + 1] && !argv[i + 1].startsWith("--")) {
        flags[arg.slice(2)] = argv[i + 1];
        i++;
      } else flags[arg.slice(2)] = true;
    } else positional.push(arg);
  }
  return { flags, positional };
}

// ---------------------- Main ----------------------
function main() {
  const argv = process.argv.slice(2);
  const { flags, positional } = parseArgs(argv);

  const scope = (flags.scope || positional[0] || "").replace(/^\/+|\/+$/g, "");
  if (!scope) {
    console.error("❌ Scope is required (authorized/unauthorized).");
    process.exit(1);
  }

  const pagePath = (flags.path || positional[1] || "").replace(
    /^\/+|\/+$/g,
    ""
  );
  if (!pagePath) {
    console.error("❌ Page path is required.");
    process.exit(1);
  }

  const customName =
    flags.name || (positional.length >= 3 ? positional[2] : null);

  const scopeDir = path.join("src/screens", scope);
  const file = path.basename(pagePath);
  const folder = path.dirname(pagePath) === "." ? file : path.dirname(pagePath);

  const baseDir = path.join(scopeDir, folder);
  const pageDir = path.join(baseDir, "page");
  const componentDir = path.join(baseDir, "component");

  fs.mkdirSync(pageDir, { recursive: true });
  fs.mkdirSync(componentDir, { recursive: true });

  const isIndex = path.dirname(pagePath) === ".";
  const componentName = customName || capitalize(file);
  const fileName = isIndex ? "index.tsx" : `${file}.tsx`;

  // ---------------------- Generate Page ----------------------
  const pageContent = `const ${componentName} = () => {
  return <div>${componentName} Page</div>;
};
export default ${componentName};
`;
  fs.writeFileSync(path.join(pageDir, fileName), pageContent, "utf8");

  // ---------------------- Update Subrouter ----------------------
  updateSubrouter(baseDir, pagePath, componentName);

  // ---------------------- Update Router ----------------------
  updateRouter(scopeDir, scope, pagePath);

  console.log("✅ Page, subrouter, router & menu updated!");
}

// ---------------------- Subrouter ----------------------
function updateSubrouter(baseDir, pagePath, componentName) {
  const subrouterPath = path.join(baseDir, "_subrouter.tsx");
  let content = fs.existsSync(subrouterPath)
    ? fs.readFileSync(subrouterPath, "utf8")
    : "";

  const importPath =
    path.dirname(pagePath) === "."
      ? "./page"
      : `./page/${path.basename(pagePath)}`;
  const importLine = `import ${componentName} from "${importPath}";`;
  if (!content.includes(importLine)) content = importLine + "\n" + content;

  const routeEntry = `{ path: "${path.basename(
    pagePath
  )}", element: ${componentName} }`;
  const routesRegex = /const routes\s*=\s*\[(.*?)\]/s;

  if (routesRegex.test(content)) {
    let match = content.match(routesRegex);
    let inner = match[1]
      .trim()
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!inner.includes(routeEntry)) inner.push(routeEntry);
    const updatedInner = inner
      .map((i) => i.replace(/,+$/, ""))
      .map((i) => i + ",")
      .join("\n  ");
    content = content.replace(
      routesRegex,
      `const routes = [\n  ${updatedInner}\n]`
    );
  } else {
    content += `\nconst routes = [\n  ${routeEntry},\n];\n`;
  }

  if (!content.includes("export default routes"))
    content += "\nexport default routes;\n";

  fs.writeFileSync(subrouterPath, content, "utf8");
}

// ---------------------- Router.tsx ----------------------
function updateRouter(scopeDir, scope, pagePath) {
  const routerPath = path.join(scopeDir, "router.tsx");
  const redirectPath = scope === "authorized" ? "/dashboard" : "/login";

  let content = fs.existsSync(routerPath)
    ? fs.readFileSync(routerPath, "utf8")
    : "";

  // Create router.tsx if missing
  if (!content) {
    content = `import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "./Layout";
import routes from "./_subrouter";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "", element: <Navigate to="${redirectPath}" replace /> },
      ...routes.map(r => ({ path: r.path, element: <r.element /> }))
    ],
  },
]);

export default router;
`;
    fs.writeFileSync(routerPath, content, "utf8");
  }

  // Update menuItems if authorized
  if (scope === "authorized") {
    updateAuthorizedMenu(scopeDir, pagePath);
  }
}

// ---------------------- Authorized Menu ----------------------
function updateAuthorizedMenu(scopeDir, pagePath) {
  const routerPath = path.join(scopeDir, "router.tsx");
  if (!fs.existsSync(routerPath)) return;

  let content = fs.readFileSync(routerPath, "utf8");

  const parts = pagePath.split("/");
  const pathUrl = `/${pagePath}`;
  const label = capitalize(parts[parts.length - 1]);

  const newItem = `{
    label: "${label}",
    onClick: () => navigation("${pathUrl}"),
    active: !!useMatch("${pathUrl}")
  }`;

  const menuRegex =
    /(const menuItems\s*:\s*MenuItem\[\]\s*=\s*\[)([\s\S]*?)(\];)/m;
  const match = content.match(menuRegex);
  if (!match) return;

  let inner = match[2].trim();
  let items = inner
    ? inner
        .split(/,(?=\s*\{)/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  if (!items.some((i) => i.includes(`navigation("${pathUrl}")`)))
    items.push(newItem);

  items.sort((a, b) => {
    const pathA = a.match(/navigation\("([^"]+)"/)[1];
    const pathB = b.match(/navigation\("([^"]+)"/)[1];
    return pathA.localeCompare(pathB);
  });

  const updatedInner = items
    .map((i) => i.replace(/,+$/, ""))
    .map((i) => i + ",")
    .join("\n  ");
  content = content.replace(menuRegex, `$1\n  ${updatedInner}\n$3`);
  fs.writeFileSync(routerPath, content, "utf8");

  console.log(`✅ Menu item "${label}" added & sorted`);
}

// ---------------------- Helpers ----------------------
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

main();
