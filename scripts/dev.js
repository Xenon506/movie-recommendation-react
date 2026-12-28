import { spawn } from 'node:child_process'
import { resolve } from 'node:path'

const vitePath = resolve('node_modules/vite/bin/vite.js')
const children = [
  spawn(process.execPath, ['server.js'], { stdio: 'inherit' }),
  spawn(process.execPath, [vitePath, ...process.argv.slice(2)], { stdio: 'inherit' }),
]

let shuttingDown = false

function stopChildren(signal) {
  if (shuttingDown) {
    return
  }

  shuttingDown = true
  for (const child of children) {
    if (child.exitCode === null) {
      child.kill(signal)
    }
  }
}

for (const child of children) {
  child.on('error', (error) => {
    console.error('Could not start a development server:', error)
    stopChildren('SIGTERM')
    process.exitCode = 1
  })

  child.on('exit', (code) => {
    if (!shuttingDown) {
      process.exitCode = code ?? 1
      stopChildren('SIGTERM')
    }
  })
}

process.on('SIGINT', () => stopChildren('SIGINT'))
process.on('SIGTERM', () => stopChildren('SIGTERM'))
