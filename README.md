# Email Sorting Agent

An intelligent email categorization application that automatically sorts emails into relevant categories using AI-powered rules.

## 🚀 Live Demo

**[View Live Application](https://agentic-e2a0ce38.vercel.app)**

## 📋 Description

This project is an email sorting agent that uses intelligent rules to automatically categorize emails into different folders. Built with React, TypeScript, and modern web technologies, it provides a clean and intuitive interface for managing email organization.

## ✨ Features

- **Intelligent Email Sorting**: Automatically categorizes emails into:
  - Important (high-priority items)
  - Work (professional correspondence)
  - Personal (friends and family)
  - Promotions (marketing and deals)
  - Social (social media notifications)
  - Inbox (default category)
  - Archived (stored emails)
  - Trash (deleted emails)

- **Category Filtering**: View emails by specific categories with real-time counts
- **Manual Actions**: Mark emails as read, archive, or delete with simple buttons
- **Priority Indicators**: Visual color-coded priority levels (high, medium, low)
- **Modern UI**: Clean, professional interface built with Tailwind CSS and shadcn/ui
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or higher)
- npm

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/Design-Arena-Gens/agentic-e2a0ce38.git
   cd agentic-e2a0ce38/email-sorting-agent
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 📁 Project Structure

```
email-sorting-agent/
├── src/
│   ├── components/ui/      # shadcn/ui components
│   ├── App.tsx            # Main application component
│   ├── App.css            # Application styles
│   └── main.tsx           # Application entry point
├── public/                # Static assets
├── package.json          # Project dependencies
└── vite.config.ts        # Vite configuration
```

## 💡 How It Works

The Email Sorting Agent uses a rule-based categorization system that analyzes:
- Email sender domain and address
- Subject line keywords
- Priority level
- Content patterns

When you click the "Sort Emails" button, the agent processes all emails and automatically assigns them to the most appropriate category based on these factors.

## 📚 Technologies Used

- **Frontend**: React + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Deployment**: Vercel

## 🤝 Contributing

Contributions are welcome! Feel free to fork and modify for your own use cases.

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤖 Development Info

Built with ❤️ by Devin - AI Software Engineer
- [Devin Run Link](https://app.devin.ai/sessions/2334f407ef43465eb0f44efb146987d4)
- Requested by: Design Arena Founders ([@grxxce](https://github.com/grxxce))
