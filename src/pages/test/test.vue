<template>
  <div id="app">
    <button @click="toggleVisible">transition</button>

    <!--方法二-->
    <transition
      enter-active-class="animate__animated animate__fadeInLeft"
      leave-active-class="animate__animated animate__fadeOutLeft"
    >
      <h1 v-show="visible">Animate.css</h1>
    </transition>
    <!--方法三-->
    <transition-group
      enter-active-class="animate__fadeInRight"
      leave-active-class="animate__fadeOutRight"
    >
      <h1 v-show="visible" class="animate__animated" :key="1">Animate.css</h1>
      <h2 v-show="visible" class="animate__animated" :key="2">Just-add-water CSS animations</h2>
    </transition-group>
  </div>
</template>

<script>

export default {
  name: 'App',
  data () {
    return {
      visible: false
    }
  },
  methods: {
    toggleVisible () {
      this.visible = !this.visible
    }
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>