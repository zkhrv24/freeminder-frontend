import type { VNode } from 'vue'

export interface RouteMeta {
  requiresAuth: boolean
  nameRus: string
  icon: VNode
}

export interface RouteConfig {
  path: string
  name: string
  meta: RouteMeta
  children?: RouteConfig[]
}
