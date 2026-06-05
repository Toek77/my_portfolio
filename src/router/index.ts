import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import SkillsView from '../views/SkillsView.vue'
import AboutView from '../views/AboutView.vue'
import ContactView from '../views/ContactView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomeView, name: 'home' },
    { path: '/projects', component: ProjectsView, name: 'projects' },
    { path: '/skills', component: SkillsView, name: 'skills' },
    { path: '/about', component: AboutView, name: 'about' },
    { path: '/contact', component: ContactView, name: 'contact' },
  ],
  scrollBehavior(to, _from, _savedPosition) {
    if (to.hash) {
      return { el: to.hash, top: 80, behavior: 'smooth' as const }
    }
    return { top: 0, behavior: 'smooth' as const }
  },
})

export default router
