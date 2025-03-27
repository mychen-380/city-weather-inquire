// 导入封装好的request模块
import request from './request'

// 高德地图key
const key = '1649e7787348fe06e3768ba607b8c8d7'

// 通过 ip 地址查询所在的城市
export const getCity = () => {
  return request({
    url: `/ip?key=${key}`,
    method: 'get',
  })
}

// 通过城市名查询 adcode
export const getAdcode = (cityName) => {
  return request({
    url: `/geocode/geo?address=${cityName}&key=${key}`,
    method: 'get',
  })
}

// 通过 adcode 查询城市天气
// extensions 可选 (base：返回实况天气 ; all:返回预报天气)
export const getWeather = (adcode, extensions) => {
  return request({
    url: `/weather/weatherInfo?city=${adcode}&extensions=${extensions}&key=${key}`,
    method: 'get',
  })
}

