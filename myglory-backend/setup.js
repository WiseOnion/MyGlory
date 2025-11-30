#!/usr/bin/env node

/**
 * MyGlory Backend Setup Script
 * Helps with initial setup and configuration
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 MyGlory Backend Setup');
console.log('========================\n');

// Check if .env exists
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.log('❌ .env file not found. Please create one based on the .env.example');
  process.exit(1);
}

console.log('✅ Environment file found');

// Check Node.js version
const nodeVersion = process.version;
console.log(`📦 Node.js version: ${nodeVersion}`);

// Check if dependencies are installed
const packageLockPath = path.join(__dirname, 'package-lock.json');
if (!fs.existsSync(packageLockPath)) {
  console.log('⚠️  Dependencies not installed. Run: npm install');
} else {
  console.log('✅ Dependencies installed');
}

// Check MongoDB connection (basic check)
console.log('\n🔍 MongoDB Connection Check:');
console.log('Make sure MongoDB is running locally or update MONGODB_URI in .env for MongoDB Atlas');

console.log('\n📋 Next Steps:');
console.log('1. Start MongoDB service (if using local MongoDB)');
console.log('2. Update .env file with your configuration');
console.log('3. Run: npm run dev');
console.log('4. Test API at: http://localhost:5000/api/health');

console.log('\n🔗 Useful Commands:');
console.log('- Start development server: npm run dev');
console.log('- Start production server: npm start');
console.log('- Check API health: curl http://localhost:5000/api/health');

console.log('\n📚 API Documentation:');
console.log('- Health check: GET /api/health');
console.log('- Register: POST /api/auth/register');
console.log('- Login: POST /api/auth/login');

console.log('\n✨ Setup complete! Ready to start developing.');

// Optional: Try to start the server
const startServer = process.argv.includes('--start');
if (startServer) {
  console.log('\n🚀 Starting server...');
  try {
    execSync('npm run dev', { stdio: 'inherit', cwd: __dirname });
  } catch (error) {
    console.error('Failed to start server:', error.message);
  }
}