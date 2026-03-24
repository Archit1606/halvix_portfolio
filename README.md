# Halvix Technologies Portfolio

Modern, animated company portfolio website built with React, Tailwind CSS, Framer Motion, and React Icons.

## Tech Stack

- React (functional components + hooks)
- Tailwind CSS
- Framer Motion
- React Icons
- Vite

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm start
```

3. Build for production:

```bash
npm run build
```

## Tailwind Setup Used

- `tailwindcss`, `postcss`, and `autoprefixer` are installed
- Tailwind content paths are configured in `tailwind.config.js`
- Tailwind directives are added in `src/index.css`

## Project Structure

```text
src/
	components/
		common/
			GlassCard.jsx
			SectionTitle.jsx
		layout/
			CustomCursor.jsx
			Footer.jsx
			LoadingScreen.jsx
			Navbar.jsx
			ScrollProgress.jsx
		sections/
			AboutSection.jsx
			ContactSection.jsx
			HeroSection.jsx
			ProjectsSection.jsx
			ServicesSection.jsx
			TestimonialsSection.jsx
			WhyChooseUsSection.jsx
	data/
		siteData.js
	hooks/
		useCountUp.js
	pages/
		HomePage.jsx
	App.jsx
	index.css
	main.jsx
```

## Included UI Features

- Sticky blurred navbar with smooth section scrolling
- Hero with animated gradients and parallax effect
- Glassmorphism cards and soft shadows
- Services and project hover animations
- Animated count-up stats
- Testimonial auto-sliding carousel
- Contact form with loading interaction
- Custom cursor on desktop
- Scroll progress indicator
- Loading screen animation
- Fully responsive layout for mobile and desktop
