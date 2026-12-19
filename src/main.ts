import {createApp} from 'vue'
import './styles/tokens.css'
import './styles/game.css'
import StarCards from './pages/StarCards.vue'

createApp(StarCards,{pid:'local'}).mount('#app')
