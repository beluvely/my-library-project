# Figma Code Connect Setup

This project is configured to work with Figma Code Connect, allowing you to link your component code with Figma designs.

## Setup Instructions

### 1. Get Your Figma Access Token

1. Go to [Figma Developer Settings](https://www.figma.com/developers/api#access-tokens)
2. Click "Get personal access token"
3. Generate a new token with appropriate permissions
4. Copy the token for the next step

### 2. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file and replace `your_figma_access_token_here` with your actual Figma access token:
   ```
   FIGMA_ACCESS_TOKEN=your_actual_token_here
   FIGMA_FILE_ID=J49dIDcLpCNY1XWo6GJ8v9
   ```

### 3. Verify Setup

Run the setup verification script:
```bash
npm run figma:setup
```

## Available Commands

- `npm run figma:setup` - Verify your Figma configuration
- `npm run figma:connect` - Publish Code Connect files to Figma
- `npm run figma:sync` - Sync with Figma designs

## Security Notes

- ⚠️ **Never commit your `.env` file** - it contains your personal access token
- ✅ The `.env` file is already added to `.gitignore`
- ✅ Use `.env.example` to document required environment variables
- ✅ Share the `.env.example` file with your team

## Code Connect Files

Code Connect files are located in:
- `projects/my-lib/src/figma/` - Contains `*.figma.ts` files that map components to Figma designs

## Configuration

The Figma configuration is stored in:
- `projects/my-lib/figma.config.json` - Main Figma Code Connect configuration

## Troubleshooting

### "No .env file found"
- Copy `.env.example` to `.env` and configure your token

### "Figma access token not configured"
- Make sure you've set a valid token in your `.env` file

### "Permission denied"
- Verify your Figma access token has the required permissions
- Make sure you have access to the Figma file specified in the configuration

## Learn More

- [Figma Code Connect Documentation](https://www.figma.com/developers/code-connect)
- [Figma API Documentation](https://www.figma.com/developers/api)
