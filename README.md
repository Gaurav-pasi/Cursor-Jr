# CursorJr - Website Builder

A Node.js application that uses Google's GenAI to help you build websites step by step using Windows Command Prompt commands.

## Features

- 🤖 AI-powered website building using Google GenAI
- 🖥️ Windows Command Prompt integration
- 📁 Automatic folder and file creation
- 🎨 Complete website generation (HTML, CSS, JS)
- 🔧 Tool-based execution system

## Prerequisites

- Node.js (v14 or higher)
- Windows operating system
- Google GenAI API key

## Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd CursorJr
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Add your Google GenAI API key to the `.env` file

```bash
cp .env.example .env
```

4. Edit the `.env` file and add your API key:
```
GOOGLE_GENAI_API_KEY=your_actual_api_key_here
```

## Getting Your Google GenAI API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key and add it to your `.env` file

## Usage

Run the application:
```bash
npm start
```

Or directly with Node.js:
```bash
node index.js
```

The application will prompt you to describe the website you want to build, then guide you through the creation process using Windows Command Prompt commands.

## Project Structure

```
CursorJr/
├── index.js              # Main application file
├── package.json          # Project dependencies
├── .env                  # Environment variables (not in git)
├── .env.example          # Example environment variables
├── .gitignore           # Git ignore rules
├── README.md            # This file
└── todo_list/           # Example website created by the app
    ├── index.html
    ├── style.css
    └── script.js
```

## Environment Variables

- `GOOGLE_GENAI_API_KEY`: Your Google GenAI API key (required)

## Security

- The `.env` file is automatically ignored by Git
- Never commit API keys or secrets to version control
- Use `.env.example` to show what environment variables are needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License

## Author

Gaurav Pasi