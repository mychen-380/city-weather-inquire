<template>
  <div class="home-weather">
    <div class="home-input">
      <input
        type="text"
        v-model.trim="keyword"
        placeholder="请输入城市名称"
        @input="handleInput"
      />
      <ul v-if="keyword.length">
        <li class="no-city" v-if="weatherStore.searchCityList.length === 0">
          似乎没有找到你查找的城市
        </li>
        <li
          class="city-name"
          v-for="item in weatherStore.searchCityList"
          :key="item.adcode"
          @click="handleClick(item)"
        >
          {{ item.name }}
        </li>
      </ul>
    </div>
    <h2
      v-if="weatherStore.savedCityList.length === 0"
      :style="{ marginTop: keyword.length ? '4rem' : '0' }"
    >
      暂时没有保存过城市天气信息,请查询后点击右上角"+"号保存。
    </h2>

    <!-- 保存的城市列表 -->
    <div class="home-city">
      <div
        class="home-city-item"
        v-for="item in weatherStore.savedCityList"
        :key="item.adcode"
        v-if="keyword.length === 0"
      >
        <div class="home-city-temp">
          <span>{{ item.city }}</span>
          <span>{{ item.temperature }}度</span>
        </div>
        <div class="home-city-btn">
          <button @click="handleLook(item)">查看</button>
          <button @click="handleDelete(item.adcode)">删除</button>
        </div>
      </div>
    </div>

    <div class="home-recent">
      <div class="home-recent-title">近期天气</div>
      <!-- v-if:当父组件的值准备好时再传递给子组件-->
      <RecentWeather v-if="adcode" :adcode="adcode"></RecentWeather>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import RecentWeather from '@/components/RecentWeather.vue'
import { useWeatherStore } from '@/stores/weather'
import router from '@/router'

const weatherStore = useWeatherStore()
const keyword = ref('')
const adcode = ref('')

// 根据关键字搜索城市
const handleInput = async () => {
  await weatherStore.searchCity(keyword.value)
}

// 点击搜索的城市名跳转城市详情路由页面
const handleClick = (item) => {
  router.push({
    name: 'city',
    params: {
      adcode: item.adcode,
    },
    query: {
      search: item.name,
    },
  })
}

// 查看保存的城市天气
const handleLook = async (item) => {
  router.push({
    name: 'city',
    params: { adcode: item.adcode },
    query: { search: item.city },
  })
}
// 删除保存的城市
const handleDelete = (adcode) => {
  weatherStore.removeCity(adcode)
}

// 挂载时获取本地城市和保存的城市天气
onMounted(async () => {
  const local = await weatherStore.getLocalCity()
  // console.log('保存的城市列表：', weatherStore.savedCityList)
  await weatherStore.getSavedCityWeather()
  // console.log('获取后的城市列表：', weatherStore.savedCityList)
  adcode.value = local.adcode
})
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

    ul {
      position: absolute;
      top: 62px;
      width: 100%;
      padding: 0.5rem 0.25rem;
      background-color: rgb(0, 78, 113);
      color: rgb(255, 255, 255);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
        0 2px 4px -2px rgba(0, 0, 0, 0.1);

      .city-name {
        padding: 10px 0;
        cursor: pointer;
      }
      .no-city {
        padding: 10px 0;
      }
    }
  }

  h2 {
    text-align: center;
    color: #fff;
  }

  .home-city {
    margin-top: 0.5rem;
    margin-bottom: 2rem;
    color: #fff;

    .home-city-item {
      display: flex;
      justify-content: space-between;
      gap: 0.3rem;
      margin-bottom: 1rem;

      &:hover {
        .home-city-temp {
          width: 80%;
        }

        .home-city-btn button {
          display: block;
        }
      }

      .home-city-temp {
        display: flex;
        padding: 0.7rem 1rem;
        --tw-bg-opacity: 1;
        background-color: rgb(0 78 113 / var(--tw-bg-opacity));
        justify-content: space-between;
        cursor: pointer;
        width: 100%;
        transition: all 0.3s;
      }

      .home-city-btn {
        display: flex;
        gap: 0.5rem;

        button {
          display: none;
          text-align: center;
          --tw-bg-opacity: 1;
          background-color: rgb(234 179 8 / var(--tw-bg-opacity));
          width: 80px;
          cursor: pointer;
        }
      }
    }
  }

  .home-recent {
    color: #fff;
    .home-recent-title {
      margin-top: 2.5rem;
    }
  }
}
</style>
