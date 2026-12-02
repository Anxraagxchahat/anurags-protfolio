# Anurag Verma — Developer Portfolio & Systems

Personal developer portfolio of Anurag Verma, Software Architect and Founder of OpportunityX & Skeddo. Engineered with React 19, Vite, Tailwind CSS, Framer Motion, and a 3-mode theme system.

---

## Swarm Portfolio Intro Experience

The portfolio includes an original, website-native **Swarm Portfolio Intro** experience where 18 automated multi-cursor agents collaboratively construct and reveal the portfolio section-by-section starting from a completely blank canvas with smooth cinematic camera tracking.

### Configuration & Customization (`src/components/swarm/swarmConfig.js`)

#### 1. Adjusting Animation Speed
At the top of `src/components/swarm/swarmConfig.js`, you can adjust the global `SWARM_SPEED` multiplier:
* `1.0`: Default cinematic pace.
* `0.7`: Brisk / 1.4× faster.
* `1.5`: Slower, relaxed walkthrough.

```javascript
// Global speed multiplier: Lower = faster (e.g. 0.8), Higher = slower (e.g. 1.3)
export const SWARM_SPEED = 1.0;
```

**Real-Time Testing in Browser Console:**
You can also change speed on the fly directly in the browser console without restarting:
```javascript
window.__setSwarmSpeed(0.8); // Make it faster
window.__setSwarmSpeed(1.4); // Make it slower
```

#### 2. Adjusting Cursor Count & Agents (Default: 18 Agents)
Edit `SWARM_AGENTS` in `src/components/swarm/swarmConfig.js`. You can add, remove, or customize any agent's name, role, accent color, and initial coordinates:
```javascript
export const SWARM_AGENTS = [
  {
    id: 'liam',
    name: 'Liam',
    role: 'Lead Architect',
    color: '#FF6B00',
    badgeBg: 'rgba(255, 107, 0, 0.95)',
    initial: { x: 0.12, y: 0.15 },
  },
  // Add or remove agents here
];
```

#### 3. Section Reveal Order & Flow
The sequence is driven by the storyboard director in `src/components/swarm/SwarmIntro.jsx`. The cursors build:
1. **Navbar & Logo**
2. **Hero Badges & Status**
3. **Hero Headline Typewriter ("ANURAG VERMA")**
4. **Hero Description & Interactive CTA Buttons**
5. **Hero Portrait Card Top-to-Bottom Wipe**
6. **Smooth Scroll to About (4 Pillars)**
7. **Smooth Scroll to Skills (Matrix & Category Filters)**
8. **Smooth Scroll to Projects (Flagship Radar & Skeddo)**
9. **Smooth Scroll to Exploring & Journey (Vertical Milestones)**
10. **Smooth Scroll to Contact & Footer**
11. **Smooth Camera Return to Hero & Orbital Dissolve**

#### 4. How to Replay the Intro
* **Console Helper**: Run `window.__replaySwarmIntro()` in browser DevTools.
* **Skip Anytime**: Users can click the subtle `Skip intro` floating button at bottom center or press `Escape` to skip instantly without layout shifts.
* **Mobile / Reduced-Motion**: Automatically bypassed on mobile touch devices and when `prefers-reduced-motion` is enabled for peak accessibility.
