import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Login from './views/Login.vue'
import Register from './views/Register.vue'
import Profile from './views/Profile.vue'
import BooksList from './views/BooksList.vue'
import BookDetail from './views/BookDetail.vue'
import Borrowings from './views/Borrowings.vue'
import AdminDashboard from './views/AdminDashboard.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/profile', component: Profile },
  { path: '/books', component: BooksList },
  { path: '/books/:id', component: BookDetail },
  { path: '/borrowings', component: Borrowings },
  { path: '/admin', component: AdminDashboard },
]

export default createRouter({
  history: createWebHistory(),
  routes
})
