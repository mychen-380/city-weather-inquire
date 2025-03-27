<template>
  <header>
    <HeaderWeather></HeaderWeather>
  </header>
  <main>
    <!-- 路由出口 -->
    <router-view></router-view>
  </main>
</template>

<script setup>
  import HeaderWeather from '@/components/HeaderWeather.vue'
  import { RouterView } from 'vue-router'
</script>

<style>
  @import 'reset-css';

  body{
    width: 100%;
    height: 100%;
    background-color: #00668a;
  }
</style>