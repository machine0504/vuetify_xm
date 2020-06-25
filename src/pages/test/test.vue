<template>
  <v-container>
      <!-- <span class="btn" @touchstart="touchstart()" @touchmove="touchmove()" @touchend="touchend()">按住说话</span> -->
 <v-touch v-on:swipeleft="left" v-on:swiperight="right">
    <div style="width:200px;height:200px;background-color: #f6ab64;"></div>
</v-touch>
  </v-container>
</template>
<script>

export default {
  data() {
    return {

    };
  },
  methods: {
    left(){
        console.log("left----111");
    },
    right(){
        console.log("right----445");
        console.log("right----445");
        console.log("right----445");
		 console.log("right---112-");
    },



    touchstart() {
        event.preventDefault() //阻止默认事件（长按的时候出现复制）
        this.startX = event.changedTouches[0].pageX
        this.startY = event.changedTouches[0].pageY
    },
    touchmove() { // 如果手指有移动，则取消所有事件，此时说明用户只是要移动而不是长按
        event.preventDefault()
        var moveEndX = event.changedTouches[0].pageX
        var moveEndY = event.changedTouches[0].pageY
        var X = moveEndX - this.startX
        var Y = moveEndY - this.startY
        if (Math.abs(X) > Math.abs(Y) && X > 0) {
            alert('left 2 right')
        } else if (Math.abs(X) > Math.abs(Y) && X < 0) {
            alert('right 2 left')
        } else if (Math.abs(Y) > Math.abs(X) && Y > 0) {
            alert('top 2 bottom')
        } else if (Math.abs(Y) > Math.abs(X) && Y < 0) {
            alert('bottom 2 top')
        } else {
            alert('just touch')
        }
    }, 

  }
};
</script>
<style scoped>
.applogo1 {
  width: 55%;
  max-width: 250px;
  margin: auto;
  padding-top: 24px;
}
#content {
  background: linear-gradient(to top, #64b5f6 10%, #b2ebf2 100%);
  height: 100%;
}
.aaa{
    background-color: #f6ab64;
}
</style>