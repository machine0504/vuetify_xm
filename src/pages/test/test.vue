<template>
    <v-container>
        <div class="shoppingGuide_page" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)">aaa</div>
    </v-container>
</template>
<script>
export default {
    data(){
        return {
            startPos:{
                x:null,
                y:null,
                time:null
            },
            endPos:{
                x:null,
                y:null,
                timeStemp:null
            },
        }
    },
    mounted(){

    },
    watch: {

    },
    methods:{
       getAngle(angx, angy) {
           return Math.atan2(angy, angx) * 180 / Math.PI;
       },
       getDirection(startx, starty, endx, endy) {
           var angx = endx - startx;
           var angy = endy - starty;
           var result = 0; //默认标记没有滑动
           //如果滑动距离太短
           if (Math.abs(angx) < 2 && Math.abs(angy) < 2) {
               return result;
           }
           var angle = this.getAngle(angx, angy);
           if (angle >= -135 && angle <= -45) {
               console.log("向上");
               result = 1; //向上
           } else if (angle > 45 && angle < 135) {
               console.log("向下");
               result = 2; //向下
           } else if ((angle >= 135 && angle <= 180) || (angle >= -180 && angle < -135)) {
               console.log("向左");
               result = 3; //向左
           } else if (angle >= -45 && angle <= 45) {
               console.log("向右");
               result = 4; //向右
           }
           return result;
       },
       start (event) {
            let tabbarRef = this.$refs.tabbarRef;
            let touchS = event.targetTouches[0]; //touches数组对象获得屏幕上所有的touch，取第一个touch
            this.startPos.x = touchS.pageX;//取第一个touch的坐标值  
            this.startPos.y = touchS.pageY;//取第一个touch的坐标值  
            this.startPos.time = new Date();//取第一个touch的坐标值  
       },
       move (event) {
           //当屏幕有多个touch或者页面被缩放过，就不执行move操作
           if(event.targetTouches.length > 1 || event.scale && event.scale !== 1) return;
       },
       end (event) {
           let touchE = event.changedTouches[0];
            this.endPos.x = touchE.pageX; 
            this.endPos.y = touchE.pageY;
            this.endPos.timeStemp = new Date();
           let direction = this.getDirection(this.startPos.x, this.startPos.y, this.endPos.x, this.endPos.y);
       },
    }
}
</script>
<style scoped>

</style>