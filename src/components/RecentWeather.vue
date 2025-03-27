<template>
  <div class="recent-weather">
    <div class="recent-text">
      <div class="recent-text-item">
        <span>今天</span>
        <span>03-27</span>
        <span>多云</span>
        <span>风力3级</span>
      </div>
      <div class="recent-text-item">
        <span>今天</span>
        <span>03-27</span>
        <span>多云</span>
        <span>风力4级</span>
      </div>
      <div class="recent-text-item">
        <span>明天</span>
        <span>03-28</span>
        <span>晴</span>
        <span>风力3级</span>
      </div>
      <div class="recent-text-item">
        <span>周六</span>
        <span>03-29</span>
        <span>多云</span>
        <span>风力3级</span>
      </div>
      <div class="recent-text-item">
        <span>周日</span>
        <span>03-30</span>
        <span>多云</span>
        <span>风力3级</span>
      </div>
    </div>

    <div class="weather-chart">
      <v-chart :option="option" class="chart"></v-chart>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.recent-weather {
  margin-top: 0.5rem;
  padding: 2.5rem 3rem 0 3rem;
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
      width: 1120px;
      height: 160px;
    }
  }
}
</style>
