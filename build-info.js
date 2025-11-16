#!/usr/bin/env node

/**
 * Golf Score Keeper - Build Configuration
 * 
 * This script helps build and package the mini program
 */

const fs = require('fs')
const path = require('path')

const packageJson = require('./package.json')

console.log('Golf Score Keeper - Build Info')
console.log('================================')
console.log(`App Name: ${packageJson.miniprogram.appName}`)
console.log(`Version: ${packageJson.version}`)
console.log(`API Level: ${packageJson.miniprogram.apiLevel}`)
console.log('')
console.log('Build Instructions:')
console.log('1. Install Zepp CLI: npm install -g @zeppos/cli')
console.log('2. Build: npm run build')
console.log('3. Deploy: npm run deploy')
console.log('')
console.log('Device Support:')
Object.entries(packageJson.miniprogram.targets).forEach(([device, config]) => {
  console.log(`  - ${device}: ${config.package}`)
})
