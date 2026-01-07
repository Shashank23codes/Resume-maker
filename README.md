# Resume Maker | Code Clover Studio

A modern, open-source resume builder designed to help you create professional, ATS-friendly resumes in minutes. Built with **React**, **Vite**, and **Tailwind CSS**, offering a seamless real-time editing experience.

![Resume Maker Preview](./public/screenshots/preview.png)
*(Note: You can add a SCREENSHOT of the app here later)*

## ✨ Features

- **Real-time Preview**: See changes instantly as you type.
- **Multiple Templates**: Choose from professionally designed templates:
  - **Minimal**: Clean and traditional.
  - **Modern**: Stylish and bold.
  - **Two Column**: Organized and efficient.
  - **Bento**: Grid-style, modern portfolio look.
- **Advanced Customization**:
  - **Typography**: Change fonts (Inter, Merriweather, JetBrains Mono), text sizes, and line heights.
  - **Theme Colors**: Select typical accent colors.
  - **Section Control**: Reorder sections and toggle visibility.
- **Privacy First**: All data is stored locally in your browser (`localStorage`). No sign-up required, no servers storing your personal info.
- **PDF Export**: Download your resume instantly as a high-quality PDF.
- **Responsive Design**: Works on desktop and mobile.

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/), [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router](https://reactrouter.com/)
- **State Management**: React Context API + `useReducer`

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/resume-maker.git
   cd resume-maker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 📦 Building for Production

To create a production-ready build:

```bash
npm run build
```

The output files will be in the `dist` folder.

## 🌐 Deployment (Netlify)

This project is optimized for deployment on Netlify.

1. **Push to GitHub**: specificy your repo.
2. **New Site from Git**: Go to Netlify, click "Add new site", and select your repository.
3. **Build Settings**:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
4. **Deploy**: Netlify will automatically build and deploy your site.

Alternatively, for manual deployment:
1. Run `npm run build`.
2. Drag and drop the `dist` folder into Netlify Drop.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Made with ❤️ by Code Clover Studio**
