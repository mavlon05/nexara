import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/pages/Home.vue'
import About from '@/pages/About.vue'
import Services from '@/pages/Services.vue'
import Portfolio from '@/pages/Portfolio.vue'
import Team from '@/pages/Team.vue'
import PortfolioSingle from '@/pages/PortfolioSingle.vue'
import TeamMember from '@/pages/TeamMember.vue'

const routes = [
    { path: '/', component: Home },
    { path: '/about', component: About },
    { path: '/services', component: Services },
    { path: '/portfolio', component: Portfolio },
    { path: '/portfoliosingle/:id', component: PortfolioSingle },
    { path: '/team', component: Team },
    { path: '/team/:id', component: TeamMember},
]

export default createRouter({
    history: createWebHistory(),
    routes
})
