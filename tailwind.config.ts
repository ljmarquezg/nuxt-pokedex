export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './plugins/**/*.{js,ts}',
    './app/**/*.{html,vue,js}',
    './node_modules/@nuxt/ui/dist/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        bug: '#92BC2C',
        dark: '#595761',
        dragon: '#0C69C8',
        electric: '#EDD53E',
        fairy: '#EC8CE5',
        fighting: '#CE4265',
        fire: '#FB9B51',
        flying: '#90A7DA',
        ghost: '#516AAC',
        grass: '#5FBC51',
        ground: '#DC7545',
        ice: '#70CCBD',
        normal: '#9298A4',
        poison: '#A864C7',
        psychic: '#F66F71',
        rock: '#C5B489',
        steel: '#52869D',
        water: '#4A90DD',
      }
    }
  },
  plugins: [],
  safelist: [
    {
      pattern: /bg-(bug|dark|dragon|electric|fairy|fighting|fire|flying|ghost|grass|ground|ice|normal|poison|psychic|rock|steel|water)/,
    }
  ]
}