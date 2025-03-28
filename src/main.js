import { createApp } from 'vue'
import { createPinia } from 'pinia'
// 导入pinia持久化插件
import persist from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'

// 导入所有图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 导入echarts
import VueEcharts from 'vue-echarts'
import 'echarts'

const app = createApp(App)
const pinia = createPinia()

// Pinia持久化插件配置
pinia.use(persist)
app.use(pinia)
app.use(router)
// 全局注册echarts
app.component('v-chart', VueEcharts)

// 全局注册图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.mount('#app')
