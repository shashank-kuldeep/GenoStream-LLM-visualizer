<div align="center">

# 🤖 AI Assistant Flow Visualizer

<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&size=30&duration=3000&pause=1000&color=6366F1&center=true&vCenter=true&width=600&lines=Real-time+AI+Workflow+Visualization;Interactive+Tool+Execution+Flow;Next.js+%2B+ReactFlow+%2B+TypeScript" alt="Typing SVG" />

[![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![ReactFlow](https://img.shields.io/badge/ReactFlow-11.0-purple?style=for-the-badge&logo=react)](https://reactflow.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

<img src="https://user-images.githubusercontent.com/74038190/212284100-561aa473-3905-4a80-b561-0d28506553ee.gif" width="700">

## 🎬 Live Demo

<div align="center">

### 🚀 See It In Action!

[![Demo Video](https://img.shields.io/badge/🎥_Watch_Demo-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://drive.google.com/file/d/1cBl_PKwPFlsodS7fz9QYYf3nslkCoKfx/view?usp=drive_link)

*Click above to watch the full application demo showcasing real-time AI workflow visualization*

<img src="https://user-images.githubusercontent.com/74038190/212284158-e840e285-664b-44d7-b79b-e264b5e54825.gif" width="50">

**What you'll see in the demo:**
- 💬 Interactive chat interface with streaming responses
- 🌊 Real-time workflow visualization with sine wave positioning
- 🎯 Dynamic node creation and status updates
- ⚡ Cross-window synchronization in action
- 🎨 Beautiful animations and transitions

</div>

## ✨ Features That Sparkle

<div align="center">

| 🎯 **Real-time Visualization** | 🔄 **Dynamic Updates** | 🎨 **Beautiful UI** |
|:---:|:---:|:---:|
| Watch AI workflows unfold in real-time | Live updates without page refresh | Stunning gradients and animations |
| Interactive node connections | Sine wave positioning | Responsive design |

</div>

<img src="https://user-images.githubusercontent.com/74038190/212284158-e840e285-664b-44d7-b79b-e264b5e54825.gif" width="100%">

## 🏗️ Architecture Overview

```mermaid
graph TD
    A[🌐 User Interface] -->|Chat Input| B[💬 Chat Interface]
    B -->|HTTP Request| C[🔗 API Endpoint]
    C -->|Stream Response| D[📡 Real-time Data]
    D -->|Parse & Process| E[🧠 Flow Generator]
    E -->|Create Nodes| F[🎯 ReactFlow Canvas]
    E -->|Create Edges| G[🔗 Connection Lines]
    F --> H[📊 Visual Workflow]
    G --> H
    H -->|Real-time Updates| I[💾 LocalStorage Sync]
    I -->|Cross-window| J[🖼️ Flow Visualization Page]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#fff3e0
    style D fill:#e8f5e8
    style E fill:#fce4ec
    style F fill:#f1f8e9
    style G fill:#fff8e1
    style H fill:#e3f2fd
    style I fill:#fafafa
    style J fill:#f9fbe7
```

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212284087-bbe7e430-757e-4901-90bf-4cd2ce3e1852.gif" width="100">
</div>

## 🚀 Quick Start

<details>
<summary>📋 Prerequisites</summary>

- Node.js 18+ 
- pnpm (recommended) or npm
- Modern browser with ES6+ support

</details>

### 🔧 Installation

```bash
# Clone the repository
git clone https://github.com/your-username/kuldeep_ai.git

# Navigate to project directory
cd kuldeep_ai

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
```

### ⚙️ Environment Setup

Create `.env.local` file:

```env
NEXT_PUBLIC_API_URL=https://intern-test-frontend-mbcr.onrender.com
```

### 🏃‍♂️ Running the Application

```bash
# Development mode
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start
```

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212284136-03988914-d42b-4505-b9d4-f13db2cf8b00.gif" width="100">
</div>

## 🎨 Component Architecture

<div align="center">

```
┌─────────────────────────────────────────────────────────────┐
│                    🏠 App Layout                            │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐    ┌─────────────────────────────────┐ │
│  │   💬 Chat       │    │      🌊 Flow Visualization     │ │
│  │   Interface     │    │                                 │ │
│  │                 │    │  ┌─────────┐    ┌─────────┐    │ │
│  │  ┌───────────┐  │    │  │ 🎯 Tool │────│ 🎯 Tool │    │ │
│  │  │ 📝 Input  │  │    │  │  Node   │    │  Node   │    │ │
│  │  └───────────┘  │    │  └─────────┘    └─────────┘    │ │
│  │                 │    │         │              │       │ │
│  │  ┌───────────┐  │    │         └──────────────┘       │ │
│  │  │ 💭 Message│  │    │                                 │ │
│  │  │   List    │  │    │      ReactFlow Canvas          │ │
│  │  └───────────┘  │    └─────────────────────────────────┘ │
│  └─────────────────┘                                        │
└─────────────────────────────────────────────────────────────┘
```

</div>

## 🔄 Data Flow Diagram

<div align="center">

```
User Input ──┐
             │
             ▼
    ┌─────────────────┐
    │   Chat Request  │
    └─────────────────┘
             │
             ▼
    ┌─────────────────┐      ┌─────────────────┐
    │  Stream Parser  │ ────▶│  Node Generator │
    └─────────────────┘      └─────────────────┘
             │                        │
             ▼                        ▼
    ┌─────────────────┐      ┌─────────────────┐
    │ Message Update  │      │  Flow Update    │
    └─────────────────┘      └─────────────────┘
             │                        │
             └────────┬─────────────────┘
                      ▼
             ┌─────────────────┐
             │ LocalStorage    │
             │     Sync        │
             └─────────────────┘
                      │
                      ▼
             ┌─────────────────┐
             │ Real-time UI    │
             │    Updates      │
             └─────────────────┘
```

</div>

<img src="https://user-images.githubusercontent.com/74038190/212284115-f47cd8ff-2ffb-4b04-b5bf-4d1c14c0247f.gif" width="100%">

## 🎯 Key Features

<div align="center">

### 🌟 Interactive Chat Interface

<img src="https://user-images.githubusercontent.com/74038190/212284094-e50ceae2-de86-4dd6-9a1c-4eb1e1ce2e1a.gif" width="200">

- **Real-time messaging** with streaming responses
- **Beautiful animations** and gradient backgrounds  
- **Responsive design** for all screen sizes
- **Auto-scroll** to latest messages

### 🎨 Dynamic Flow Visualization

<img src="https://user-images.githubusercontent.com/74038190/212284119-fbfd994d-8c2a-4c07-a75d-c96e9a8f1cc1.gif" width="200">

- **Sine wave positioning** for aesthetic node layout
- **Real-time node updates** as tools execute
- **Animated connections** between workflow steps
- **Status indicators** (pending, running, completed, failed)

### ⚡ Performance Optimized

<img src="https://user-images.githubusercontent.com/74038190/212284145-bf2c01a8-c448-4f1a-b911-996024c84606.gif" width="200">

- **Efficient state management** with React hooks
- **Optimized re-renders** using useCallback and useMemo
- **Cross-window synchronization** via localStorage
- **TypeScript** for type safety and better DX

</div>

## 🛠️ Tech Stack

<div align="center">

| Frontend | Styling | State Management | Visualization |
|:--------:|:-------:|:---------------:|:-------------:|
| ![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white) | ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white) | ![React](https://img.shields.io/badge/React_Hooks-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) | ![ReactFlow](https://img.shields.io/badge/ReactFlow-FF6B6B?style=for-the-badge&logo=react&logoColor=white) |
| ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white) | ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) | ![Zustand](https://img.shields.io/badge/LocalStorage-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white) | ![D3](https://img.shields.io/badge/Animations-FF6B35?style=for-the-badge&logo=css3&logoColor=white) |

</div>

## 📁 Project Structure

```
kuldeep_ai/
├── 📁 src/
│   ├── 📁 app/
│   │   ├── 📁 flow/
│   │   │   └── 📄 page.tsx          # Flow visualization page
│   │   ├── 📁 helper/
│   │   │   └── 📄 chat.request.ts   # API communication
│   │   ├── 📁 types/
│   │   │   └── 📄 stream.interface.ts # Type definitions
│   │   └── 📄 page.tsx              # Main chat interface
│   ├── 📁 components/
│   │   ├── 📁 app/
│   │   │   ├── 📄 ChatInterface.tsx # Main chat component
│   │   │   └── 📄 ToolNode.tsx      # Flow node component
│   │   └── 📁 ui/                   # Reusable UI components
│   └── 📁 lib/
│       └── 📄 utils.ts              # Utility functions
├── 📄 .env.local                    # Environment variables
├── 📄 package.json                  # Dependencies
└── 📄 README.md                     # This file
```

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212284081-648386bb-7039-4bb6-b3d3-598fdc4bf238.gif" width="100">
</div>

## 🎮 Usage Examples

### 💬 Starting a Conversation

```typescript
// Send a message to the AI
const message = "Generate an image of a sunset";

// The system automatically:
// 1. Creates a text node for user input
// 2. Generates tool nodes for AI operations
// 3. Updates the flow visualization in real-time
// 4. Shows status changes (pending → running → completed)
```

### 🔍 Viewing Workflow

```typescript
// Click "View Workflow" button to open flow visualization
// The flow page shows:
// - Interactive node graph
// - Real-time status updates  
// - Animated connections
// - Sine wave positioning
```

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212284103-b7d4eede-7762-480b-9dc4-c4df8aa2c783.gif" width="100">
</div>

## 🎨 Customization

### 🎯 Node Styling

```typescript
// Customize node appearance in ToolNode.tsx
const getNodeStyle = () => {
  switch (status) {
    case 'running':
      return {
        background: 'linear-gradient(45deg, #3b82f6, #1d4ed8)',
        boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)'
      }
    case 'completed':
      return {
        background: 'linear-gradient(45deg, #10b981, #059669)',
        transform: 'scale(1.05)'
      }
  }
}
```

### 🌊 Flow Layout

```typescript
// Modify positioning in ChatInterface.tsx
const x = nodeCounter * 300
const y = nodeCounter % 2 === 1 ? 150 : 450 // Alternating heights
```

## 🚀 Deployment

<div align="center">

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/kuldeep_ai)

### Manual Deployment

```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

</div>

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212284126-aa4e8b0e-0b0b-4e2a-8a4e-5f8b5c2b8b0a.gif" width="100">
</div>

## 🤝 Contributing

<div align="center">

We welcome contributions! Here's how you can help:

| 🐛 **Bug Reports** | ✨ **Feature Requests** | 📖 **Documentation** |
|:---:|:---:|:---:|
| Found a bug? Open an issue! | Have an idea? Let's discuss! | Improve our docs! |

</div>

### 📝 Development Workflow

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212284152-8b5e0e0e-0b0b-4e2a-8a4e-5f8b5c2b8b0a.gif" width="100">
</div>

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

<div align="center">

---

<img src="https://user-images.githubusercontent.com/74038190/212284158-e840e285-664b-44d7-b79b-e264b5e54825.gif" width="100%">

### 🌟 Star this repo if you found it helpful!

<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&size=20&duration=2000&pause=1000&color=6366F1&center=true&vCenter=true&width=400&lines=Made+with+%E2%9D%A4%EF%B8%8F+and+TypeScript;Happy+Coding!+%F0%9F%9A%80" alt="Typing SVG" />

[![GitHub stars](https://img.shields.io/github/stars/your-username/kuldeep_ai?style=social)](https://github.com/your-username/kuldeep_ai/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/your-username/kuldeep_ai?style=social)](https://github.com/your-username/kuldeep_ai/network/members)
[![GitHub issues](https://img.shields.io/github/issues/your-username/kuldeep_ai?style=social)](https://github.com/your-username/kuldeep_ai/issues)

</div>