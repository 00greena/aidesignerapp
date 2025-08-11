# DesignCraft AI

An AI-powered design assistant built with Vercel AI Gateway and Next.js 15.

## Features

- 🤖 **AI-Powered Design Assistant** - Conversational interface for design creation
- 🎨 **Smart Design Tools** - Color palette generation, layout suggestions, design analysis
- 🔄 **Real-time Collaboration** - Work with your team in real-time
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- 🔐 **Secure Authentication** - OAuth with Google and GitHub
- 🚀 **Fast Performance** - Built with Next.js 15 and React 19

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **AI**: Vercel AI Gateway with Claude 4 Sonnet, GPT-4o, Grok-3
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Auth.js (NextAuth v5)
- **Styling**: Tailwind CSS with custom design system
- **Animation**: Framer Motion
- **State Management**: Zustand
- **Deployment**: Vercel

## Quick Start

1. **Clone and install:**
```bash
git clone <repository-url>
cd designcraft-ai
npm install
```

2. **Set up environment:**
```bash
cp .env.example .env.local
# Edit .env.local with your values
```

3. **Set up database:**
```bash
npx prisma db push
```

4. **Start development server:**
```bash
npm run dev
```

## Environment Variables

```env
AI_GATEWAY_API_KEY=your_ai_gateway_key
DATABASE_URL=your_database_url
NEXTAUTH_SECRET=your_secret
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

## Project Structure

```
designcraft-ai/
├── app/                    # Next.js App Router
├── components/            # React components
├── lib/                   # Utilities and configurations
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript definitions
├── styles/                # Global styles
└── public/                # Static assets
```

## AI Features

- **Conversational Design**: Describe designs in natural language
- **Color Palette Generation**: AI-generated color schemes
- **Layout Suggestions**: Smart layout recommendations
- **Design Analysis**: AI-powered design feedback
- **Multi-model Support**: Automatic model selection for optimal results

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/designcraft-ai)

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

- 📧 Email: support@designcraft.ai
- 💬 Discord: [Join our community](https://discord.gg/designcraft)
- 📖 Docs: [Documentation](https://docs.designcraft.ai)
