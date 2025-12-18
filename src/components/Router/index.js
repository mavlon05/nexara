import { createRouter, createWebHistory } from 'vue-router'

// Sahifalarni import qilish
import Home from '@/pages/Home.vue'
import AboutUs from '@/pages/About.vue'
import TeamMember from '@/components/TeamMember.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/about',
        name: 'AboutUs',
        component: AboutUs
    },
    {
        path: '/TeamMember/:id',
        component: TeamMember,
        props: true
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
