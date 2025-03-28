import { defineStore } from 'pinia'
import { ref } from 'vue'
// 导入api接口函数
import { getCity, getAdcode, getWeather } from '@/apis'

export const useWeatherStore = defineStore(
  'weather',
  () => {
    // 定义状态变量
    const localCity = ref('') //当前城市信息
    const localWeather = ref({}) //当前城市天气
    const searchCityList = ref([]) //搜索城市列表
    const searchCityWeather = ref({}) //搜索城市天气
    const cityForecast = ref([]) //城市预报
    const savedCityList = ref([]) //保存的城市列表
    const savedAdcodeList = ref([]) //保存的城市adcode数组

    // 定义方法
    // 获取当前城市信息
    const getLocalCity = async () => {
      const res = await getCity()
      localCity.value = res
      return res
    }

    // 获取当前城市天气
    const getLocalWeather = async (adcode) => {
      const res = await getWeather(adcode, 'base')
      localWeather.value = res.lives[0]
      return res.lives[0]
    }

    // 根据关键字搜索城市
    const searchCity = async (keyword) => {
      searchCityList.value = []
      if (!keyword) return []

      const res = await getAdcode(keyword)
      if (res.status === '1') {
        searchCityList.value = formatCityData(res.geocodes, keyword)
      }
      return searchCityList.value
    }

    // 格式化城市数据
    const formatCityData = (data, keyword) => {
      const result = []
      data.forEach((item) => {
        if (item.level === '区县' && item.district.includes(keyword)) {
          result.push({
            type: 'district',
            name: item.district,
            adcode: item.adcode,
          })
        } else if (item.level === '市' && item.city.includes(keyword)) {
          result.push({
            type: 'city',
            name: item.city,
            adcode: item.adcode,
          })
        } else if (item.level === '省' && item.province.includes(keyword)) {
          result.push({
            type: 'province',
            name: item.province,
            adcode: item.adcode,
          })
        }
      })
      return result
    }

    // 获取城市天气
    const getCityWeather = async (adcode) => {
      const res = await getWeather(adcode, 'base')
      searchCityWeather.value = res.lives[0]
      return res.lives[0]
    }

    // 获取城市天气预报
    const getCityForecast = async (adcode) => {
      const res = await getWeather(adcode, 'all')
      cityForecast.value = formatForecastList(res.forecasts[0].casts)
      return cityForecast.value
    }

    // 格式化天气预报数据
    const formatForecastList = (data) => {
      const result = []
      const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
      let index = 0

      data.forEach((item) => {
        let week = ''
        const date = new Date(item.date)
        const dayOfWeek = date.getDay()

        if (index === 0) {
          week = '今天'
        } else if (index === 1) {
          week = '明天'
        } else {
          week = days[dayOfWeek]
        }

        result.push({
          index: index,
          week: week,
          date: item.date.split('-').slice(1).join('-'),
          dayweather: item.dayweather,
          daypower: item.daypower,
          daytemp: item.daytemp,
          nighttemp: item.nighttemp,
        })

        index++
      })

      return result
    }

    // 保存城市
    const saveCity = (adcode) => {
      if (!savedAdcodeList.value.includes(adcode)) {
        savedAdcodeList.value.push(adcode)
      }
    }

    // 删除保存的城市
    const removeCity = (adcode) => {
      savedAdcodeList.value = savedAdcodeList.value.filter(
        (item) => item !== adcode
      )
      savedCityList.value = savedCityList.value.filter(
        (item) => item.adcode !== adcode
      )
    }

    // 获取保存的城市天气
    const getSavedCityWeather = async () => {
      savedCityList.value = []
      for (const adcode of savedAdcodeList.value) {
        const res = await getWeather(adcode, 'base')
        savedCityList.value.push(res.lives[0])
      }
      return savedCityList.value
    }

    return {
      localCity,
      localWeather,
      searchCityList,
      searchCityWeather,
      cityForecast,
      savedCityList,
      savedAdcodeList,
      getLocalCity,
      getLocalWeather,
      searchCity,
      getCityWeather,
      getCityForecast,
      saveCity,
      removeCity,
      getSavedCityWeather,
    }
  },
  {
    persist: {
      key: 'weather-store', // 存储的key
      storage: localStorage, // 存储方式，默认是 localStorage
      paths: ['savedAdcodeList', 'savedCityList'], // 指定要持久化的字段
    },
  }
)
