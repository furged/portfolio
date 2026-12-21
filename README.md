# Anushka Shakya - Retro Windows Portfolio

A personal portfolio website for **Anushka Shakya (`furged`)**, styled as an early-2000s personal site running inside a Windows 98 / Windows 2000 desktop environment.

## Installation & Running

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Asset Placement Instructions

Place your personal files in `public/assets/`:

1. **Profile Photograph**: `public/assets/profile.jpg`
   - Used inside the **MEET ANUSHKA** floating window.
   - Until this file is added, the window displays a clearly labeled retro placeholder.
2. **Resume PDF**: `public/assets/Anushka_Shakya_Resume.pdf`
   - Used by the **Download CV** button and Start Menu **Download CV** item.

## Project Structure

- `src/data/portfolioData.js` - Structured profile, skills, education, certifications, 6 projects, and 7 social links.
- `src/components/BootScreen.jsx` - Short Windows-style startup dialog with a skip button.
- `src/components/Navigation.jsx` - Top taskbar (`Start`, `landing page`, `mobile`, `+`), Start menu, sound toggle, and clock tray.
- `src/components/Desktop.jsx` - Main desktop layout and responsive mobile preview mode.
- `src/components/Window.jsx` - Draggable, minimizable, closable Windows 98/2000 dialog with mouse/touch dragging and z-index focus management.
- `src/components/AboutMe.jsx` - Pixelated `about me!` typography, name, and bio.
- `src/components/Skills.jsx` - 12 circular icon-based skill badges with hover tooltips.
- `src/components/Education.jsx` - KIET Group of Institutions B.Tech CSE (AI) details.
- `src/components/Certifications.jsx` - AWS certifications (2025 & 2026).
- `src/components/MeetAnushka.jsx` - Floating profile window.
- `src/components/Socials.jsx` - Floating social & contact links window.
- `src/components/LifeOutsideTerminal.jsx` - Floating `life outside terminal.exe` window.
- `src/components/Projects.jsx` - 6 featured projects with descriptions, highlights, tech tags, GitHub links, and Sentinel AI live demo link.
- `src/components/SoundController.jsx` - Web Audio API retro click/open/close/nav synthesizer with mute toggle.
- `src/components/Icons.jsx` - Custom SVG icons for all 12 skills and 7 social platforms.
- `src/styles/retro.css` - Windows 98/2000 bevels, pixel cursors, typography, and responsive styles.
