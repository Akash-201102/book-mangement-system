export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 18px 50px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(56, 189, 248, 0.12), transparent 45%), radial-gradient(circle at bottom right, rgba(168, 85, 247, 0.14), transparent 25%)',
      },
    },
  },
  plugins: [],
};
