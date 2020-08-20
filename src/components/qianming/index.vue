<template>
  <v-container fluid>
    <h3>请输入签名</h3>
    <div class="canvasWrap">
      <canvas
        @touchstart="touchStart"
        @touchmove="touchMove"
        @touchend="touchEnd"
        ref="canvasF"
        @mousedown="mouseDown"
        @mousemove="mouseMove"
        @mouseup="mouseUp"
      ></canvas>
    </div>
    <v-row>
      <v-col>
        <v-btn @click="overwrite" color="error" style="margin:0 20px">清除签名</v-btn>
        <v-btn @click="saveImg" color="success">保存签名</v-btn>
      </v-col>
    </v-row>
    <h3>签名预览</h3>
    <img :src="src" alt width="100%" height="200" />
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      points: [],
      canvasTxt: null,
      startX: 0,
      startY: 0,
      moveY: 0,
      moveX: 0,
      endY: 0,
      endX: 0,
      w: null,
      h: null,
      isDown: false,
      color: "#000",
      linewidth: 3,
      isDraw: false, //签名标记,
      src: "",
    };
  },
  mounted() {
    let canvas = this.$refs.canvasF;
    canvas.height = 400;
    canvas.width = document.body.clientWidth;
    this.canvasTxt = canvas.getContext("2d");
    this.canvasTxt.strokeStyle = this.color;
    this.canvasTxt.lineWidth = this.linewidth;
    /*禁止页面拖动*/
    // document.body.addEventListener("touchmove",e=> {
    //     e.preventDefault();
    //   },
    //   { passive: false }
    // );
  },
  methods: {
    //电脑设备事件
    mouseDown(ev) {
      ev = ev || event;
      ev.preventDefault();
      let obj = {
        x: ev.offsetX,
        y: ev.offsetY,
      };
      this.startX = obj.x;
      this.startY = obj.y;
      this.canvasTxt.beginPath(); //开始作画
      this.points.push(obj); //记录点
      this.isDown = true;
    },
    mouseMove(ev) {
      ev = ev || event;
      ev.preventDefault();
      if (this.isDown) {
        let obj = {
          x: ev.offsetX,
          y: ev.offsetY,
        };
        this.moveY = obj.y;
        this.moveX = obj.x;
        this.canvasTxt.moveTo(this.startX, this.startY); //移动画笔
        this.canvasTxt.lineTo(obj.x, obj.y); //创建线条
        this.canvasTxt.stroke(); //画线
        this.startY = obj.y;
        this.startX = obj.x;
        this.points.push(obj); //记录点
      }
    },
    mouseUp(ev) {
      ev = ev || event;
      ev.preventDefault();
      if (1) {
        let obj = {
          x: ev.offsetX,
          y: ev.offsetY,
        };
        this.canvasTxt.closePath(); //收笔
        this.points.push(obj); //记录点
        this.points.push({ x: -1, y: -1 });
        this.isDown = false;
      }
    },
    //移动设备事件
    touchStart(ev) {
      ev = ev || event;
      let canvas = this.$refs.canvasF;
      var l = canvas.offsetLeft;
      var t = canvas.offsetTop;
      console.log(t);
      ev.preventDefault();
      if (ev.touches.length == 1) {
        this.isDraw = true; //签名标记
        let obj = {
          x: ev.targetTouches[0].clientX - l,
          y: ev.targetTouches[0].clientY - 2 * t,
        };
        console.log(obj);
        this.startX = obj.x;
        this.startY = obj.y;
        this.canvasTxt.beginPath(); //开始作画
        this.points.push(obj); //记录点
      }
    },
    touchMove(ev) {
      ev = ev || event;
      let canvas = this.$refs.canvasF;
      var l = canvas.offsetLeft;
      var t = canvas.offsetTop;
      ev.preventDefault();
      if (ev.touches.length == 1) {
        let obj = {
          x: ev.targetTouches[0].clientX - l,
          y: ev.targetTouches[0].clientY - 2 * t,
        };
        this.moveY = obj.y;
        this.moveX = obj.x;
        this.canvasTxt.moveTo(this.startX, this.startY); //移动画笔
        this.canvasTxt.lineTo(obj.x, obj.y); //创建线条
        this.canvasTxt.stroke(); //画线
        this.startY = obj.y;
        this.startX = obj.x;
        this.points.push(obj); //记录点
      }
    },
    touchEnd(ev) {
      ev = ev || event;
      let canvas = this.$refs.canvasF;
      var l = canvas.offsetLeft;
      var t = canvas.offsetTop;
      ev.preventDefault();
      if (ev.touches.length == 1) {
        let obj = {
          x: ev.targetTouches[0].clientX - l,
          y: ev.targetTouches[0].clientY - 2 * t,
        };
        this.canvasTxt.closePath(); //收笔
        this.points.push(obj); //记录点
        this.points.push({ x: -1, y: -1 }); //记录点
      }
    },
    //重写
    overwrite() {
      this.canvasTxt.clearRect(
        0,
        0,
        this.$refs.canvasF.width,
        this.$refs.canvasF.height
      );
      this.points = [];
      this.isDraw = false; //签名标记
      this.src = "";
    },
    //保存
    saveImg() {
      this.src = this.$refs.canvasF.toDataURL("image/png");
    },
  },
};
</script>
<style scoped>
.canvasWrap {
  border: 1px solid #000;
}
</style>