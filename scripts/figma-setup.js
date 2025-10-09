#!/usr/bin/env node

/**
 * Figma Code Connect Setup Utility
 * This script helps configure and validate your Figma access token setup
 */

require('dotenv').config();

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Check if .env file exists
const envPath = path.join(process.cwd(), '.env');
if (!fs.existsSync(envPath)) {
  console.log('❌ No .env file found!');
  console.log('📝 Please copy .env.example to .env and fill in your Figma access token');
  console.log('   cp .env.example .env');
  process.exit(1);
}

// Check if Figma access token is set
const figmaToken = process.env.FIGMA_ACCESS_TOKEN;
if (!figmaToken || figmaToken === 'your_figma_access_token_here') {
  console.log('❌ Figma access token not configured!');
  console.log('📝 Please set your FIGMA_ACCESS_TOKEN in the .env file');
  console.log('🔗 Get your token from: https://www.figma.com/developers/api#access-tokens');
  process.exit(1);
}

console.log('✅ Figma access token configured');

// Check if figma CLI is available
try {
  execSync('npx figma --version', { stdio: 'pipe' });
  console.log('✅ Figma CLI available');
} catch (error) {
  console.log('⚠️  Figma CLI not found - will be installed when needed');
}

// Display current configuration
console.log('\n📋 Current Configuration:');
console.log(`   FIGMA_ACCESS_TOKEN: ${figmaToken.substring(0, 8)}...`);
if (process.env.FIGMA_FILE_ID) {
  console.log(`   FIGMA_FILE_ID: ${process.env.FIGMA_FILE_ID}`);
}

console.log('\n🚀 Ready to use Figma Code Connect!');
console.log('💡 Run "npm run figma:connect" to sync with Figma');
