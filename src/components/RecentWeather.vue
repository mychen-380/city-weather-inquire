<template>
  <div class="recent-weather">
    <div class="recent-text">
      <div
        class="recent-text-item"
        v-for="(item, index) in weatherStore.cityForecast"
        :key="index"
      >
        <span>{{ item.week }}</span>
        <span>{{ item.date }}</span>
        <span>{{ item.dayweather }}</span>
        <span>风力{{ item.daypower }}级</span>
      </div>
    </div>

    <div class="weather-chart">
      <v-chart :option="option" class="chart"></v-chart>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useWeatherStore } from '@/stores/weather'

const weatherStore = useWeatherStore()
// 接收父组件传递的adcode
const props = defineProps({
  adcode: {
    type: String,
    required: true,
  },
})

const option = ref({})
const renderChart = (data) => {
  option.value = {
    xAxis: {
      type: 'category', // 类目轴，适用于离散的类目数据
      data: [data[0].date, data[1].date, data[2].date, data[3].date],
      boundaryGap: false, // 坐标轴两边不留白
      show: false, // 不显示坐标轴线
    },
    yAxis: {
      type: 'value', // 数值轴，适用于连续数据
      show: false, // 不显示坐标轴线
    },
    // 图表网格
    grid: {
      top: 30, // 上边距
      left: 100, // 左边距
      right: 100, // 右边距
      bottom: 30, // 下边距
    },
    // 配置数据系列
    series: [
      {
        name: 'Highest', // 最高温度系列
        data: [
          data[0].daytemp,
          data[1].daytemp,
          data[2].daytemp,
          data[3].daytemp,
        ],
        type: 'line', // 折线图
        lineStyle: {
          width: 2, // 线条宽度
          color: '#5470c6', // 线条颜色
        },
        label: {
          show: true, // 显示数据标签
          position: 'top', // 标签位置
          formatter: '白{c}°C', // 标签格式化
          color: '#fff', // 标签颜色
          fontSize: 12, // 标签字体大小
        },
      },
      {
        name: 'Lowest', // 最低温度系列
        data: [
          data[0].nighttemp,
          data[1].nighttemp,
          data[2].nighttemp,
          data[3].nighttemp,
        ],
        type: 'line', // 折线图
        lineStyle: {
          width: 2, // 线条宽度
          color: '#91cc75', // 线条颜色
        },
        label: {
          show: true, // 显示数据标签
          position: 'bottom', // 标签位置
          formatter: '晚{c}°C', // 标签格式化
          color: '#fff', // 标签颜色
          fontSize: 12, // 标签字体大小
        },
      },
    ],
  }
}

// 挂载时获取天气预报数据并渲染图表
onMounted(async () => {
  const res = await weatherStore.getCityForecast(props.adcode)
  renderChart(res)
})

// 当adcode变化时重新获取数据
watch(
  () => props.adcode,
  async (newValue) => {
    if (newValue) {
      const forecast = await weatherStore.getCityForecast(newValue)
      renderChart(forecast)
    }
  }
)
</script>

<style scoped>
.recent-weather {
  margin-top: 0.5rem;
  margin-bottom: 2rem;
  padding: 2.5rem 2rem 1rem 2rem;
  border-radius: 0.25rem;
  background-color: #004e71;

  .recent-text {
    display: flex;
    gap: 1.5rem;

    .recent-text-item {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      text-align: center;
      flex: 1;
    }
  }

  .weather-chart {
    margin-top: 2.5rem;
    .chart {
      height: 180px;
    }
  }
}
</style>
