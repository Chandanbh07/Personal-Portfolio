# Chandanagouda Hiregoudra

Computer Science and Engineering graduate and full stack developer based in Bangalore, India. I build responsive web applications, developer tools, blockchain products and machine learning projects.

[**View live portfolio**](https://chandanagouda.vercel.app/) · [Download résumé](https://chandanagouda.vercel.app/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/chandanagouda-hiregoudra-130a9a2b3/)

## Featured projects

| Project | Overview | Links |
| --- | --- | --- |
| **Tracepad** | Browser-based code editor with multi-language execution, integrated console, clickable errors, autosave and shareable snapshots. | [Live demo](https://tracepad-five.vercel.app/) · [Source](https://github.com/Chandanbh07/Tracepad) |
| **PolyCast** | Prediction market platform with YES/NO trading, real-time market updates, authentication and blockchain integration. | [Live demo](https://poly-cast-frontend.vercel.app/demo) · [Source](https://github.com/Chandanbh07/PolyCast) |
| **Learning Management System** | MERN learning platform with role-based access, course management and progress tracking. | [Source](https://github.com/Chandanbh07/LMS) |
| **Sentiment Analysis of Indian Political Tweets** | Research comparing LSTM and RNN models using TF-IDF and Word2Vec embeddings. | [Source](https://github.com/Chandanbh07/Sentiment-Analysis-of-Indian-IPT-main) |
| **Cine Stream** | Cross-platform React Native movie streaming application. | [Source](https://github.com/Chandanbh07/Cinestream) |

<table>
  <tr>
    <td width="50%"><a href="https://tracepad-five.vercel.app/"><img src="public/tracepad.png" alt="Tracepad code editor" width="100%"/></a></td>
    <td width="50%"><a href="https://poly-cast-frontend.vercel.app/demo"><img src="public/polycast.png" alt="PolyCast prediction markets demo" width="100%"/></a></td>
  </tr>
</table>

## Portfolio features

- Responsive dark design with locally hosted layered sculptural artwork, slow cinematic motion, gentle cursor parallax, consistent editorial layouts and coordinated scroll reveals and GSAP animations.
- Featured project screenshots, live demos and source repositories.
- About, technical skills, research experience, education, certifications and research publication.
- Interactive terminal available from the main navigation and hero. Type `help` to discover commands including `projects`, `skills`, `experience`, `education` and `resume`.
- Downloadable résumé and EmailJS-powered contact form.

## Technology

React · TypeScript · Vite · Tailwind CSS · GSAP · Framer Motion · Lucide React · EmailJS

## Run locally

Install Node.js and npm, then run:

```bash
git clone https://github.com/Chandanbh07/Personal-Portfolio.git
cd Personal-Portfolio
npm ci
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

### Contact form

Create a local `.env.local` file and configure your EmailJS service, template and public key.

```dotenv
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Production build

```bash
npm run build
npm run preview
```

Vite generates the production site in `dist/`, ready for deployment on Vercel.

## Customize

| File | Purpose |
| --- | --- |
| `src/data.ts` | Profile, skills, experience, education, project links, certifications and publication |
| `src/components/Hero.tsx` | Hero layout and terminal launch |
| `src/components/Header.tsx` | Fixed global navigation |
| `public/hero-strata.webp` | Original layered sculptural hero artwork |
| `public/resume.pdf` | Downloadable résumé |
| `public/tracepad.png`, `public/polycast.png` | Featured project screenshots |
| `src/components/Contact.tsx` | EmailJS contact form |

## Get in touch

[Email](mailto:chandanhiregoudra@gmail.com) · [GitHub](https://github.com/Chandanbh07) · [LinkedIn](https://www.linkedin.com/in/chandanagouda-hiregoudra-130a9a2b3/)
