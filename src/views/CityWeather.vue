<template>
  <div class="city-weather">
    <div class="city-top">
      你正在预览昆明的天气信息<span>，可以通过右上角的"+"号按钮保存起来</span>
    </div>
    <div class="city-middle">
      <h1>当日气温是：25摄氏度</h1>
      <h1>当日天气是：晴</h1>
      <h1>当日风向是：东南风</h1>
      <h1>当日风力是：3级</h1>
    </div>
    <hr />
    <div class="city-bottom">
      <RecentWeather></RecentWeather>
    </div>
  </div>
</template>

<script setup>
import RecentWeather from '@/components/RecentWeather.vue'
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
