// 导入axios
import axios from 'axios'

//  创建axios实例并设置基础配置（baseURL、timeout）
const instance = axios.create({
  baseURL: 'https://restapi.amap.com/v3',
  timeout: 3000,
})

// 添加响应拦截器
instance.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 导出axios实例
export default instance
