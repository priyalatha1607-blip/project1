import { rm, mkdir, readdir, stat, copyFile } from 'node:fs/promises'
import { join } from 'node:path'

const srcDir = join(process.cwd(), 'dist')
const destDir = join(process.cwd(), 'docs')

async function copyDir(src, dest) {
  const entries = await readdir(src, { withFileTypes: true })
  for (const entry of entries) {
    const srcPath = join(src, entry.name)
    const destPath = join(dest, entry.name)

    if (entry.isDirectory()) {
      await mkdir(destPath, { recursive: true })
      await copyDir(srcPath, destPath)
    } else {
      await copyFile(srcPath, destPath)
    }
  }
}

async function main() {
  await rm(destDir, { recursive: true, force: true })
  await mkdir(destDir, { recursive: true })
  await copyDir(srcDir, destDir)
  console.log('docs folder updated from dist/')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
