<template>
  <header class="header-com">
    <nav class="nav-com">
      <router-link to="/">
        <div class="title">
          <i class="iconfont icon-sun3"></i>
          <p class="xzd-weather">新中地天气</p>
        </div>
      </router-link>
      <div class="local-weather">
        <h4 class="local">{{ weatherStore.localCity.city }}</h4>
        <span class="text-sm"
          >实时天气：{{ weatherStore.localWeather.weather }} &nbsp;{{
            weatherStore.localWeather.temperature
          }}℃</span
        >
        <span class="text-sm"
          >{{ weatherStore.localWeather.winddirection }}风{{
            weatherStore.localWeather.windpower
          }}级</span
        >
      </div>
      <div class="right-icon">
        <el-icon class="info-icon" @click="showDialog = true"
          ><InfoFilled
        /></el-icon>
        <el-icon class="add-icon" v-if="showAdd" @click="handleAdd"
          ><Plus
        /></el-icon>
      </div>
    </nav>
  </header>

  <transition name="fade">
    <div v-if="showDialog" class="info-dialog">
      <div class="dialog-content">
        <h5>关于:</h5>
        <p>这个应用可以用来追踪你选择城市的当前天气</p>
        <h5>如何使用:</h5>
        <p>1.点击搜索框输入你希望追踪的城市</p>
        <p>2.在搜索结果中选中一个城市，获取取当地最新的天气</p>
        <p>3.点击右侧的 + 号可以将追踪城市的天气情况保存在首页</p>
        <h5>移除城市:</h5>
        <p>如果你不想在首页关注某个城市，可以通过底部的按钮删除它</p>
        <el-button class="close-btn" @click="showDialog = false"
          >关闭</el-button
        >
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useWeatherStore } from '@/stores/weather'

const route = useRoute()
const weatherStore = useWeatherStore()
// 控制信息弹窗,默认关闭
const showDialog = ref(false)

// 计算属性：判断是否显示添加按钮
const showAdd = computed(() => {
  // 当路由包含search参数，并且当前城市adcode不在已保存城市列表中时，显示添加按钮
  return (
    'search' in route.query &&
    !weatherStore.savedAdcodeList.includes(route.params.adcode)
  )
})

// 处理添加城市事件
const handleAdd = () => {
  // 调用weatherStore的saveCity方法，保存当前城市adcode
  weatherStore.saveCity(route.params.adcode)
}

// 组件挂载时获取当前城市和天气
onMounted(async () => {
  // 获取当前城市信息
  const res = await weatherStore.getLocalCity()
  if (res) {
    // 如果获取成功，根据adcode获取本地城市天气
    await weatherStore.getLocalWeather(res.adcode)
  }
})
</script>

<style lang="scss" scoped>
.header-com {
  width: 100%;
  padding: 28px 0;
  outline: 5px solid transparent;
  outline-offset: 2px;
  box-shadow: 0 6px 6px 1px rgba(0, 0, 0, 0.1),
    0 2px 4px -2px rgba(0, 0, 0, 0.1);
  border-color: rgb(0, 78, 113);
  color: #ffffff;

  .nav-com {
    position: relative;
    width: 70%;
    margin: 0 auto;
    display: flex;
    align-items: center;

    a {
      text-decoration: none;
      color: #fff;
      cursor: pointer;
    }

    .title {
      display: flex;
      align-items: center;
      cursor: pointer;

      .icon-sun3 {
        font-size: 34px;
        margin-right: 7px;
        margin-left: 30px;
      }

      .xzd-weather {
        font-size: 26px;
        font-weight: 400;
        margin-right: 23px;
      }
    }

    .local-weather {
      width: 31%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .text-sm {
        font-size: 16px;
      }
    }

    .right-icon {
      .info-icon {
        cursor: pointer;
        position: absolute;
        right: 4%;
        top: 30%;
        font-size: 24px;
        transition: color 0.3s ease;
        &:hover {
          color: rgb(48, 45, 45);
        }
      }
      .add-icon {
        cursor: pointer;
        position: absolute;
        right: 0;
        top: 30%;
        font-size: 24px;
        transition: color 0.3s ease;
        &:hover {
          color: rgb(48, 45, 45);
        }
      }
    }
  }
}

.info-dialog {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  // align-items: center;
  justify-content: center;
  z-index: 1000;

  .dialog-content {
    background-color: white;
    padding: 18px;
    border-radius: 5px;
    width: 356px;
    height: 298px;
    max-width: 90%;
    position: absolute;
    top: 20%;

    h5 {
      margin-top: 16px;

      &:first-child {
        margin-top: 0;
      }
    }

    p {
      margin: 3px 0;
      line-height: 1.5;
      font-size: 14px;
    }

    .close-btn {
      margin-top: 24px;
      background-color: #00668a;
      color: white;
      border: none;
      border-radius: 4px;
      padding: 8px 18px;
      cursor: pointer;
      transition: background-color 2s ease;

      &:hover {
        background-color: #004c68;
      }
    }
  }
}

/* 过渡效果 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.6s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
