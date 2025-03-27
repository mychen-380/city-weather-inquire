<template>
  <div class="city-weather">
    <div class="city-top">
      你正在预览{{ search }}的天气信息<span v-if="isShow"
        >，可以通过右上角的"+"号按钮保存起来</span
      >
    </div>
    <div class="city-middle">
      <h1>
        当日气温是：{{ weatherStore.searchCityWeather.temperature }}摄氏度
      </h1>
      <h1>当日天气是：{{ weatherStore.searchCityWeather.weather }}</h1>
      <h1>当日风向是：{{ weatherStore.searchCityWeather.winddirection }}风</h1>
      <h1>当日风力是：{{ weatherStore.searchCityWeather.windpower }}级</h1>
    </div>
    <hr />
    <div class="city-bottom">
      <RecentWeather :adcode="adcode"></RecentWeather>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import RecentWeather from '@/components/RecentWeather.vue'
import { useRoute } from 'vue-router'
import { useWeatherStore } from '@/stores/weather'

const weatherStore = useWeatherStore()
const route = useRoute()
const search = route.query.search
const adcode = route.params.adcode
// 判断是否保存了该城市
const isShow = computed(() => !weatherStore.savedAdcodeList.includes(adcode))

// 挂载后获取要预览的城市天气信息
onMounted(async () => {
  await weatherStore.getCityWeather(adcode)
  // console.log('天气数据：', weatherStore.searchCityWeather)
})
</script>

<style lang="scss" scoped>
.city-weather {
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  color: #fff;

  .city-top {
    text-align: center;
    padding: 0.8rem;
    // background-color: #004e71;
  }
  .city-middle {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    margin-top: 1.5rem;
  }
  hr {
    width: 100%;
    margin: 1.5rem 0 0.2rem 0;
    border: none;
    border-top: 1px solid rgba(205, 202, 202, 0.3);
  }
  .city-bottom {
    width: 65%;
    margin: 0 auto;
  }
}
</style>
