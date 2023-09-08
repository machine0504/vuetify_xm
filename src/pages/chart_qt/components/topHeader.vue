<template>
  <div id="top-header">
    <!-- <dv-decoration-8 class="header-left-decoration" /> -->
    <!-- <dv-decoration-5 class="header-center-decoration" /> -->
    <!-- <dv-decoration-8 class="header-right-decoration" :reverse="true" /> -->
    <div class="center-title">{{ item }}</div>
    <div style="position: absolute; right: 50px; top: 10px">
      <v-tooltip bottom>
        <template v-slot:activator="{ on, attrs }">
          <v-icon color="#fff" dark v-bind="attrs" v-on="on" size="36" @click="returnIndex">
            mdi-account-cog-outline
          </v-icon>
        </template>
        <span>查询设置</span>
      </v-tooltip>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TopHeader',
  data() {
    return {
    }
  },
  props:{
    item:{
        type:String,
        default:'商品房业务统计'
    }
  },
  methods: {
    returnIndex(){
        this.$emit('dialogFn',true)
    },
    selectChange(){
        this.$emit('topSelect',this.item)
    },
    swtichChange(e) {
      if (e && e == '开启全屏') {
        this.requestFullScreen()
      } else {
        this.exitFullscreen()
      }
    },
    requestFullScreen() {
      let de = document.documentElement
      if (de.requestFullscreen) {
        de.requestFullscreen()
      } else if (de.mozRequestFullScreen) {
        de.mozRequestFullScreen()
      } else if (de.webkitRequestFullScreen) {
        de.webkitRequestFullScreen()
      }
    },
    exitFullscreen() {
      let de = document
      if (de.exitFullscreen) {
        de.exitFullscreen()
      } else if (de.mozCancelFullScreen) {
        de.mozCancelFullScreen()
      } else if (de.webkitCancelFullScreen) {
        de.webkitCancelFullScreen()
      }
    },
  },
}
</script>

<style lang="scss" scoped>
#top-header {
  position: relative;
  width: 100%;
  height: 100px;
  display: flex;
  justify-content: space-between;
  flex-shrink: 0;

  .header-center-decoration {
    width: 40%;
    height: 60px;
    margin-top: 30px;
  }

  .header-left-decoration,
  .header-right-decoration {
    width: 25%;
    height: 60px;
  }

  .center-title {
    position: absolute;
    font-size: 30px;
    font-weight: bold;
    left: 50%;
    top: 15px;
    transform: translateX(-50%);
  }
}
</style>