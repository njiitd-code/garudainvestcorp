#!/usr/bin/env node

import { spawn } from 'child_process';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

console.log('🚀 Starting Garuda Invest Corp website...');
console.log('📂 Project directory:', __dirname);

// Set environment variables for Mac compatibility
process.env.NODE_ENV = 'development';
process.env.HOST = '127.0.0.1';
process.env.PORT = process.env.PORT || '3000';

console.log(`🌐 Server will start on: http://${process.env.HOST}:${process.env.PORT}`);

// Start the development server
const server = spawn('npx', ['tsx', 'server/index.ts'], {
  stdio: 'inherit',
  env: process.env,
  cwd: __dirname
});

server.on('error', (err) => {
  console.error('❌ Failed to start server:', err.message);
  process.exit(1);
});

server.on('close', (code) => {
  console.log(`📟 Server process exited with code ${code}`);
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  server.kill('SIGINT');
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down server...');
  server.kill('SIGTERM');
});