import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background) / <alpha-value>)',
        foreground: 'hsl(var(--foreground) / <alpha-value>)',
        card: 'hsl(var(--card) / <alpha-value>)',
        'card-foreground': 'hsl(var(--card-foreground) / <alpha-value>)',
        muted: 'hsl(var(--muted) / <alpha-value>)',
        'muted-foreground': 'hsl(var(--muted-foreground) / <alpha-value>)',
        accent: 'hsl(var(--accent) / <alpha-value>)',
        'accent-foreground': 'hsl(var(--accent-foreground) / <alpha-value>)',
        primary: 'hsl(var(--primary) / <alpha-value>)',
        'primary-foreground': 'hsl(var(--primary-foreground) / <alpha-value>)',
        border: 'hsl(var(--border) / <alpha-value>)',
        ring: 'hsl(var(--ring) / <alpha-value>)',
        sand: 'hsl(var(--sand) / <alpha-value>)',
        ember: 'hsl(var(--ember) / <alpha-value>)',
        pine: 'hsl(var(--pine) / <alpha-value>)',
        ink: 'hsl(var(--ink) / <alpha-value>)',
        stone: 'hsl(var(--stone) / <alpha-value>)',
        'stone-dark': 'hsl(var(--stone-dark) / <alpha-value>)'
      },
      maxWidth: {
        '8xl': '88rem'
      },
      fontFamily: {
        display: ['"Inter"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        ink: '0 0 0 1px hsl(var(--primary) / 0.1), 0 2px 8px -2px hsl(var(--primary) / 0.1)',
        card: '0 0 0 1px hsl(var(--border) / 1)'
      },
      backgroundImage: {
        halo: 'radial-gradient(circle at top, hsl(var(--foreground) / 0.03), transparent 70%)',
        grain: 'none'
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        rise: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' }
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      typography: ({ theme }) => ({
        brand: {
          css: {
            '--tw-prose-body': theme('colors.foreground'),
            '--tw-prose-headings': 'hsl(var(--foreground))',
            '--tw-prose-lead': theme('colors.muted-foreground'),
            '--tw-prose-links': theme('colors.primary'),
            '--tw-prose-bold': theme('colors.foreground'),
            '--tw-prose-counters': theme('colors.muted-foreground'),
            '--tw-prose-bullets': theme('colors.primary'),
            hr: { borderColor: 'hsl(var(--stone))' },
            '--tw-prose-quotes': theme('colors.foreground'),
            '--tw-prose-quote-borders': theme('colors.primary'),
            '--tw-prose-captions': theme('colors.muted-foreground'),
            '--tw-prose-code': theme('colors.foreground'),
            '--tw-prose-pre-code': theme('colors.foreground'),
            '--tw-prose-pre-bg': 'hsl(var(--background))',
            '--tw-prose-th-borders': theme('colors.border'),
            '--tw-prose-td-borders': theme('colors.border'),
            maxWidth: 'none',
            h1: { fontFamily: theme('fontFamily.display').join(','), fontWeight: '800', letterSpacing: '-0.04em', color: 'hsl(var(--stone-dark))' },
            h2: { fontFamily: theme('fontFamily.display').join(','), fontWeight: '750', letterSpacing: '-0.03em', color: 'hsl(var(--stone-dark))' },
            h3: { fontFamily: theme('fontFamily.display').join(','), fontWeight: '700', letterSpacing: '-0.02em', color: 'hsl(var(--stone))' },
            h4: { fontFamily: theme('fontFamily.display').join(','), fontWeight: '600', letterSpacing: '-0.01em', color: 'hsl(var(--stone))' },
            h5: { fontFamily: theme('fontFamily.display').join(','), fontWeight: '600', color: 'hsl(var(--muted-foreground))' },
            h6: { fontFamily: theme('fontFamily.display').join(','), fontWeight: '600', color: 'hsl(var(--muted-foreground))' },
            code: { fontWeight: '500', backgroundColor: 'hsl(var(--muted))', padding: '0.2em 0.4em', borderRadius: '4px' },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            pre: { borderRadius: '6px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--background))' },
            blockquote: { fontStyle: 'normal', fontWeight: '400', borderLeftColor: 'hsl(var(--primary))' },
            'blockquote p:first-of-type::before': { content: 'none' },
            'blockquote p:last-of-type::after': { content: 'none' },
            img: { borderRadius: '4px', border: '1px solid hsl(var(--border))' },
            a: { textDecoration: 'underline', textUnderlineOffset: '4px', transition: 'all 0.2s' },
            'a:hover': { color: 'hsl(var(--primary))', textDecorationThickness: '2px' }
          }
        }
      })
    }
  },
  plugins: [typography]
};
