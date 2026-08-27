import {cpSync, existsSync, rmSync} from 'node:fs'
import {join} from 'node:path'

const projectRoot = process.cwd()
const standaloneRoot = join(projectRoot, '.next', 'standalone')
const serverFile = join(standaloneRoot, 'server.js')

if (!existsSync(serverFile)) {
  throw new Error('Standalone server was not generated. Check next.config.ts.')
}

const runtimeAssets = [
  [join(projectRoot, '.next', 'static'), join(standaloneRoot, '.next', 'static')],
  [join(projectRoot, 'public'), join(standaloneRoot, 'public')],
]

for (const [source, destination] of runtimeAssets) {
  if (!existsSync(source)) continue

  rmSync(destination, {recursive: true, force: true})
  cpSync(source, destination, {recursive: true})
}
