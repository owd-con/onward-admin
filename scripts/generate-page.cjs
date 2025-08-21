#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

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

  // generate page file
  const pageContent = `const ${componentName} = () => {
  return <div>${componentName} Page</div>;
};
export default ${componentName};
`;
  fs.writeFileSync(path.join(pageDir, fileName), pageContent, "utf8");

  // update _subrouter.tsx per folder
  updateSubrouter(baseDir, pagePath, componentName);

  // update router.tsx smartly
  updateRouter(scopeDir, scope, pagePath);

  console.log("✅ Page, router & menu updated!");
}

function updateSubrouter(baseDir, pagePath, componentName) {
  const subrouterPath = path.join(baseDir, "_subrouter.tsx");
  let routerContent = fs.existsSync(subrouterPath)
    ? fs.readFileSync(subrouterPath, "utf8")
    : "";

  const parts = pagePath.split("/");
  const isIndex = parts.length === 1;
  const importPath = isIndex ? "./page" : `./page/${parts[parts.length - 1]}`;

  const importLine = `import ${componentName} from "${importPath}";`;

  if (!routerContent.includes(importLine)) {
    routerContent = importLine + "\n" + routerContent;
  }

  const routeEntry = `  { path: "/${pagePath}", element: ${componentName} }`;
  const routesRegex = /const routes\s*=\s*\[(.*?)\]/s;

  if (routesRegex.test(routerContent)) {
    let match = routerContent.match(routesRegex);
    let inner = match[1]
      .trim()
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    if (!inner.includes(routeEntry.trim())) inner.push(routeEntry);

    inner = inner.map((line, i) =>
      i !== inner.length - 1 ? line + "," : line
    );
    routerContent = routerContent.replace(
      match[0],
      `const routes = [\n${inner.join("\n")}\n]`
    );
  } else {
    routerContent += `\nconst routes = [\n${routeEntry}\n];\n`;
  }

  if (!routerContent.includes("export default routes")) {
    routerContent += "\nexport default routes;\n";
  }

  fs.writeFileSync(subrouterPath, routerContent, "utf8");
}

function updateRouter(scopeDir, scope, newPagePath) {
  const routerPath = path.join(scopeDir, "router.tsx");
  const isAuthorized = scope === "authorized";
  let content = "";
  let fileExists = fs.existsSync(routerPath);

  if (fileExists) {
    content = fs.readFileSync(routerPath, "utf8");
  } else {
    const redirect = isAuthorized ? "/dashboard" : "/login";
    content = `import { Routes, Route, Navigate } from "react-router-dom";

interface RouteConfig<T = unknown> {
  path: string;
  element: React.ComponentType<T>;
}

const ${capitalize(scope)}Router = () => {
  return (
    <Routes>
      {routes.map((r, i) => (
        <Route key={i} path={r.path} element={<r.element />} />
      ))}
      <Route path="*" element={<Navigate to="${redirect}" replace />} />
    </Routes>
  );
}

export default ${capitalize(scope)}Router;
`;
    fs.writeFileSync(routerPath, content, "utf8");
  }

  // inject import pages & routes mapping
  if (!content.includes("const pages = import.meta.glob")) {
    const pagesImport = `const pages = import.meta.glob<{ default: RouteConfig[] }>("./*/_subrouter.tsx", { eager: true });
const routes: RouteConfig[] = Object.values(pages).flatMap(mod => mod.default || []);`;

    content = content.replace(
      /(import [\s\S]*?from [^\n]+;\n)/,
      `$1\n${pagesImport}\n`
    );
    fs.writeFileSync(routerPath, content, "utf8");
  }

  // inject/update menu items jika authorized
  if (isAuthorized) {
    updateAuthorizedMenu(scopeDir, newPagePath);
  }
}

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

  // split items aman, filter kosong
  let items = inner
    ? inner
        .split(/,(?=\s*\{)/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  // cek duplikat
  if (!items.some((item) => item.includes(`navigation("${pathUrl}")`))) {
    items.push(newItem); // <— ditambahkan TANPA koma di depan
  }

  // sort items
  items.sort((a, b) => {
    const pathA = a.match(/navigation\("([^"]+)"/)[1];
    const pathB = b.match(/navigation\("([^"]+)"/)[1];
    return pathA.localeCompare(pathB);
  });

  const updatedInner = items
    .map((i) => i.replace(/,+$/, "")) // hapus koma lama
    .map((i) => i + ",") // tambahkan trailing comma untuk semua item
    .join("\n    ");

  content = content.replace(menuRegex, `$1\n    ${updatedInner}\n$3`);
  fs.writeFileSync(routerPath, content, "utf8");
  console.log(`✅ Menu item "${label}" added & sorted`);
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

main();
