const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const root = path.resolve(__dirname, '..', 'dist', 'lib');

function fixFile(filePath) {
  const text = fs.readFileSync(filePath, 'utf8');
  const source = ts.createSourceFile(filePath, text, ts.ScriptTarget.Latest, true);
  const edits = [];

  function visit(node) {
    let specifier;
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
      specifier = node.moduleSpecifier;
      if (ts.isImportDeclaration(node) && !node.importClause &&
          specifier && ts.isStringLiteral(specifier) && specifier.text.endsWith('.css')) {
        edits.push({ start: node.getStart(source), end: node.end, replacement: '' });
        return;
      }
    } else if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument)) {
      specifier = node.argument.literal;
    }

    if (specifier && ts.isStringLiteral(specifier) && /^\.{1,2}\//.test(specifier.text)) {
      const target = path.resolve(path.dirname(filePath), specifier.text);
      let replacement;
      if (fs.existsSync(`${target}.d.ts`)) {
        replacement = `${specifier.text}.js`;
      } else if (fs.existsSync(path.join(target, 'index.d.ts'))) {
        replacement = `${specifier.text}/index.js`;
      } else if (/\.(?:js|mjs|cjs)$/.test(specifier.text)) {
        return;
      } else {
        throw new Error(`Cannot resolve declaration import ${specifier.text} in ${filePath}`);
      }
      edits.push({ start: specifier.getStart(source) + 1, end: specifier.end - 1, replacement });
    }
    ts.forEachChild(node, visit);
  }

  visit(source);
  let result = text;
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    result = result.slice(0, edit.start) + edit.replacement + result.slice(edit.end);
  }
  if (result !== text) fs.writeFileSync(filePath, result);
}

function visitDirectory(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) visitDirectory(entryPath);
    else if (entry.isFile() && entry.name.endsWith('.d.ts')) fixFile(entryPath);
  }
}

visitDirectory(root);
