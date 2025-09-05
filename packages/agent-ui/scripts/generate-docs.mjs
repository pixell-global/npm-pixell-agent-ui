import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Project, SyntaxKind } from 'ts-morph'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const pkgDir = path.resolve(__dirname, '..')
process.chdir(pkgDir)

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true })
}

function readJSON(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

function resolveImportToFile(fromFilePath, moduleSpecifier) {
  const fromDir = path.dirname(fromFilePath)
  const candidate = path.resolve(fromDir, moduleSpecifier)
  const tryExts = ['', '.tsx', '.ts', '/index.tsx', '/index.ts']
  for (const ext of tryExts) {
    const p = candidate + ext
    if (fs.existsSync(p)) return p
  }
  return null
}

function resolveInitializerIdentifier(init) {
  if (!init) return null
  const kind = init.getKind()
  if (kind === SyntaxKind.Identifier) return init.getText()
  if (kind === SyntaxKind.AsExpression) {
    const expr = init.getExpression()
    return resolveInitializerIdentifier(expr)
  }
  return null
}

function extractRegistryMapping(sourceFile) {
  const func = sourceFile.getFunction('getDefaultRegistry')
  if (!func) throw new Error('getDefaultRegistry() not found in src/registry.tsx')
  const ret = func.getDescendantsOfKind(SyntaxKind.ReturnStatement)[0]
  if (!ret) throw new Error('No return statement in getDefaultRegistry()')
  const obj = ret.getExpression()
  if (!obj || obj.getKind() !== SyntaxKind.ObjectLiteralExpression) throw new Error('Expected object literal return')
  const mapping = []
  for (const prop of obj.getProperties()) {
    if (prop.getKind() !== SyntaxKind.PropertyAssignment) continue
    const name = prop.getName().replace(/['"]/g, '')
    const init = prop.getInitializer()
    const identifier = resolveInitializerIdentifier(init)
    if (!identifier) continue
    mapping.push({ type: name, identifier })
  }
  return mapping
}

function buildIdentifierToImportPath(sourceFile) {
  const map = new Map()
  for (const imp of sourceFile.getImportDeclarations()) {
    const module = imp.getModuleSpecifierValue()
    const resolved = resolveImportToFile(sourceFile.getFilePath(), module)
    if (!resolved) continue
    for (const spec of imp.getNamedImports()) {
      const name = spec.getName()
      map.set(name, resolved)
    }
    // default imports not expected here
  }
  return map
}

function extractPropsFromParam(param) {
  const typeNode = param.getTypeNode()
  const type = param.getType()
  const result = { kind: 'unknown', extends: undefined, props: [] }

  const text = typeNode ? typeNode.getText() : type.getText()
  if (text.startsWith('React.') || text.includes('HTMLAttributes') || text.startsWith('JSX.')) {
    result.kind = 'reference'
    result.extends = text
    return result
  }

  // If the param references a named alias like Props
  const symbol = type.getSymbol()
  if (symbol) {
    const decl = symbol.getDeclarations()?.[0]
    if (decl && decl.getKind() === SyntaxKind.TypeAliasDeclaration) {
      const alias = decl
      const aliasNode = alias.getTypeNode()
      if (aliasNode && aliasNode.getKind() === SyntaxKind.TypeLiteral) {
        result.kind = 'typeLiteral'
        for (const member of aliasNode.getMembers()) {
          if (member.getKind() !== SyntaxKind.PropertySignature) continue
          const name = member.getName()
          const opt = member.hasQuestionToken?.() ?? false
          const tnode = member.getTypeNode?.()
          const ttext = tnode ? tnode.getText() : member.getType().getText()
          result.props.push({ name, type: ttext, required: !opt })
        }
        return result
      } else {
        result.kind = 'reference'
        result.extends = decl.getName ? decl.getName() : text
        return result
      }
    }
  }

  // Inline type literal on param
  if (typeNode && typeNode.getKind() === SyntaxKind.TypeLiteral) {
    result.kind = 'typeLiteral'
    for (const member of typeNode.getMembers()) {
      if (member.getKind() !== SyntaxKind.PropertySignature) continue
      const name = member.getName()
      const opt = member.hasQuestionToken?.() ?? false
      const tnode = member.getTypeNode?.()
      const ttext = tnode ? tnode.getText() : member.getType().getText()
      result.props.push({ name, type: ttext, required: !opt })
    }
    return result
  }

  // Best effort: enumerate properties from the type
  result.kind = 'type'
  try {
    for (const prop of type.getProperties()) {
      const decl = prop.getValueDeclaration() || prop.getDeclarations()?.[0]
      const ptype = decl ? decl.getType?.() ?? prop.getTypeAtLocation(decl) : prop.getDeclaredType()
      const ttext = ptype ? ptype.getText() : 'unknown'
      const required = !(decl && decl.hasQuestionToken && decl.hasQuestionToken())
      result.props.push({ name: prop.getName(), type: ttext, required })
    }
  } catch {}
  return result
}

function extractComponentPropsInfo(sourceFile, exportName) {
  // Try function declaration: export function Name(param) {}
  let fn = sourceFile.getFunction(exportName)
  if (!fn) {
    // Try exported variable with arrow function: export const Name = (param) => {}
    const varStmt = sourceFile.getVariableDeclaration(exportName)
    if (varStmt) {
      const initializer = varStmt.getInitializer()
      if (initializer && (initializer.getKind() === SyntaxKind.ArrowFunction || initializer.getKind() === SyntaxKind.FunctionExpression)) {
        fn = initializer
      }
    }
  }
  if (!fn) return null
  const params = fn.getParameters?.() ?? []
  if (params.length === 0) return { kind: 'none', props: [] }
  return extractPropsFromParam(params[0])
}

async function main() {
  const pkg = readJSON(path.join(pkgDir, 'package.json'))
  const project = new Project({ tsConfigFilePath: path.join(pkgDir, 'tsconfig.json') })
  const registryPath = path.join(pkgDir, 'src', 'registry.tsx')
  const registrySource = project.addSourceFileAtPath(registryPath)

  const mapping = extractRegistryMapping(registrySource)
  const idToImport = buildIdentifierToImportPath(registrySource)

  const components = []

  for (const { type, identifier } of mapping) {
    const compFilePath = idToImport.get(identifier)
    if (!compFilePath) {
      components.push({ type, export: identifier, source: null, error: 'Import not resolved' })
      continue
    }
    const compSource = project.addSourceFileAtPath(compFilePath)
    const propsInfo = extractComponentPropsInfo(compSource, identifier)
    const relSource = path.relative(pkgDir, compFilePath)
    components.push({ type, export: identifier, source: relSource, propsInfo })
  }

  const outDir = path.join(pkgDir, 'docs')
  ensureDir(outDir)

  const jsonOut = {
    package: pkg.name,
    version: pkg.version,
    generatedAt: new Date().toISOString(),
    components,
  }
  fs.writeFileSync(path.join(outDir, 'components.json'), JSON.stringify(jsonOut, null, 2))

  // Markdown summary
  let md = ''
  md += `# ${pkg.name} Components\n\n`
  md += `Version: ${pkg.version}  \nGenerated: ${new Date().toISOString()}\n\n`
  for (const c of components) {
    md += `### ${c.type}\n\n`
    md += `- **export**: \
\`${c.export}\`\n`
    md += `- **source**: \
\`${c.source ?? 'unknown'}\`\n\n`
    if (!c.propsInfo || (c.propsInfo.props ?? []).length === 0) {
      if (c.propsInfo?.extends) {
        md += `Props: extends \
\`${c.propsInfo.extends}\`\n\n`
      } else {
        md += `Props: _none or not detected_\n\n`
      }
      continue
    }
    if (c.propsInfo.extends) {
      md += `Props: extends \
\`${c.propsInfo.extends}\`\n\n`
    }
    md += `| Prop | Type | Required |\n| --- | --- | :---: |\n`
    for (const p of c.propsInfo.props) {
      md += `| ${p.name} | \`${p.type}\` | ${p.required ? 'yes' : 'no'} |\n`
    }
    md += `\n`
  }
  fs.writeFileSync(path.join(outDir, 'components.md'), md)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})


