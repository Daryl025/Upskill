import type { Config } from 'tailwindcss';

export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                background: '#f8f9fb',
                foreground: '#1e293b',
                card: '#ffffff',
                'card-foreground': '#1e293b',
                popover: '#ffffff',
                'popover-foreground': '#1e293b',
                primary: '#2563eb',
                'primary-foreground': '#ffffff',
                secondary: '#f1f5f9',
                'secondary-foreground': '#1e293b',
                muted: '#f1f5f9',
                'muted-foreground': '#64748b',
                accent: '#e0e7ff',
                'accent-foreground': '#1e293b',
                destructive: '#ef4444',
                'destructive-foreground': '#ffffff',
                border: '#e2e8f0',
                input: 'transparent',
                'input-background': '#ffffff',
                'switch-background': '#cbd5e1',
                ring: '#2563eb',
                'chart-1': '#2563eb',
                'chart-2': '#06b6d4',
                'chart-3': '#8b5cf6',
                'chart-4': '#10b981',
                'chart-5': '#f59e0b',
                sidebar: '#ffffff',
                'sidebar-foreground': '#1e293b',
                'sidebar-primary': '#2563eb',
                'sidebar-primary-foreground': '#ffffff',
                'sidebar-accent': '#f1f5f9',
                'sidebar-accent-foreground': '#1e293b',
                'sidebar-border': '#e2e8f0',
                'sidebar-ring': '#2563eb',
            },
            borderRadius: {
                sm: 'calc(0.75rem - 4px)',
                md: 'calc(0.75rem - 2px)',
                lg: '0.75rem',
                xl: 'calc(0.75rem + 4px)',
            },
        },
    },
    plugins: [
        function ({ addVariant }: { addVariant: (name: string, value: string) => void }) {
            addVariant('dark', '&:is(.dark *)');
        },
    ],
} satisfies Config;
