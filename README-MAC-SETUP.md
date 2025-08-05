# Garuda Invest Corp - Mac Setup Instructions

## Quick Start

1. **Open Terminal** (Cmd + Space, type "Terminal")

2. **Navigate to project folder:**
   ```bash
   cd /path/to/GarudaInvest
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```

5. **Open browser to:**
   ```
   http://localhost:5000
   ```

## If You Get the ENOTSUP Error

If you see an error about "operation not supported on socket 0.0.0.0:5000", the server configuration has been updated to use localhost instead.

Try these steps:

1. **Kill any existing process:**
   ```bash
   killall node
   ```

2. **Try a different port:**
   ```bash
   PORT=3000 npm run dev
   ```
   Then visit: http://localhost:3000

3. **Or use localhost explicitly:**
   ```bash
   HOST=localhost npm run dev
   ```

## Troubleshooting

- **Permission errors:** Try `sudo npm install`
- **Port in use:** Try `PORT=3001 npm run dev` (or any other port)
- **Node.js not found:** Install from https://nodejs.org

## Project Structure

- `client/` - React frontend
- `server/` - Express backend
- `shared/` - Shared types and schemas
- `package.json` - Dependencies and scripts

The website includes:
- Professional homepage with investment focus
- About page with fund details
- Team page with leadership profiles
- Portfolio showcase
- Contact form with validation