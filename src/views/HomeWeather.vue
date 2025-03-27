<template>
  <div class="home-weather">
    <div class="home-input">
      <input v-model.trim="keyword" placeholder="请输入城市名称" clearable />
      <ul>
        <!-- <li class="no-city">似乎没有找到你查找的城市</li> -->
        <!-- <li class="city-name">昆明市</li> -->
      </ul>
    </div>
    <h2 :style="{ marginTop: keyword.length ? '4rem' : '0' }">
      暂时没有保存过城市天气信息,请查询后点击右上角"+"号保存。
    </h2>

    <div class="home-recent">
      <div class="home-recent-title">近期天气</div>
      <!--v-if当父组件的值准备好时再传递给子组件-->
      <RecentWeather></RecentWeather>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import RecentWeather from '@/components/RecentWeather.vue'

const keyword = ref('')
</script>

<style lang="scss" scoped>
.home-weather {
  width: 65%;
  margin: 0 auto;

  .home-input {
    position: relative;
    padding-top: 20px;
    padding-bottom: 40px;

    input {
      width: 100%;
      padding: 0.5rem 0.25rem;
      font-size: 19px;
      color: #fff;
      background-color: transparent;
      border: none;
      border-bottom: 1px solid #fff;
      &::placeholder {
        color: #ccc;
      }
      &:focus {
        caret-color: #fff;
        outline: 5px solid transparent;
        outline-offset: 2px;
        box-shadow: 0 6px 6px 1px rgba(0, 0, 0, 0.1),
          0 2px 4px -2px rgba(0, 0, 0, 0.1);
        border-color: rgb(0, 78, 113);
      }
    }

    // ul {
    //   position: absolute;
    //   top: 62px;
    //   width: 100%;
    //   padding: 0.5rem 0.25rem;
    //   background-color: rgb(0, 78, 113);
    //   color: rgb(255, 255, 255);
    //   box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
    //     0 2px 4px -2px rgba(0, 0, 0, 0.1);

    //   .city-name {
    //     padding: 10px 0;
    //     cursor: pointer;
    //   }
    // }
  }

  h2 {
    text-align: center;
    color: #fff;
  }

  .home-recent {
    color: #fff;
    .home-recent-title {
      margin-top: 2.5rem;
    }
  }
}
</style>
