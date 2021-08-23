<template>
  <div class="bit-signature">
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
        <v-btn
          large
          @click="closeFn"
          style="margin-right: 20px; background-color: #82b1ff; color: #fff"
          v-if="!name"
          >返回</v-btn
        >
        <v-btn
          large
          @click="overwrite"
          style="margin-right: 20px; background-color: #ff5252; color: #fff"
          >重签</v-btn
        >
        <v-btn
          large
          @click="saveImg"
          style="margin-right: 20px; background-color: #1976d2; color: #fff"
          >确认</v-btn
        >
      </v-col>
    </v-row>
    <!--    <h3>签名预览</h3>
    <img :src="src" alt width="100%" height="200" />-->
  </div>
</template>
<script>
export default {
  name: "signature",
  data() {
    return {
      isShow: false,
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
      name: "",
      ywbh: "",
    };
  },
  async mounted() {
    let canvas = this.$refs.canvasF;
    canvas.height = 350;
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
      ev.preventDefault();
      if (ev.touches.length == 1) {
        this.isDraw = true; //签名标记
        let obj = {
          x: ev.targetTouches[0].clientX - l,
          y: ev.targetTouches[0].clientY - 2 * t,
        };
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
      /*eslint-disable*/
      //盐城-(开发企业)单位读取钥匙盘
      if (
        window.baseConfig.versionType.indexOf("盐城") !== -1 &&
        JSON.parse(localStorage.getItem("_userinfo")).dqdwlb == "开发企业"
      ) {
        this.$confirm('是否启用电子签章?',[
          {
            text:'否',
            onPress:()=>{
              this.src = this.$refs.canvasF.toDataURL("image/png");
              this.closeFn(null, this.src);
            }
          },
          {
            text:'是',
            onPress:async ()=>{
              var tyshxydm = JSON.parse(localStorage.getItem("_userinfo")).dwinfo.zjhm;
              var ret = gxcaPKI.signPkcs1("jsgxca", 1);
              if (ret.code == "0") {
                //CA公司 7.26修改
                var retval = gxcaPKI.getCertInfoByOid("OID.2.5.4.1111");
                if (retval.code == "0") {
                  var certinfo = retval.certinfo;
                  await this.$http
                    .post("/jgdzqz/tlbcdzqzQyKey", {
                      tyshxydm: tyshxydm,
                      ywbh: this.ywbh,
                      certinfo: certinfo,
                    })
                    .then((res) => {
                      this.src = this.$refs.canvasF.toDataURL("image/png");
                      this.closeFn(null, this.src);
                    });
                } else {
                  var retval = gxcaPKI.getCertInfoByOid("OID.2.5.4.1");
                  if(retval.code == "0"){
                    var certinfo = retval.certinfo;
                    await this.$http
                      .post("/jgdzqz/tlbcdzqzQyKey", {
                        tyshxydm: tyshxydm,
                        ywbh: this.ywbh,
                        certinfo: certinfo,
                      })
                      .then((res) => {
                        this.src = this.$refs.canvasF.toDataURL("image/png");
                        this.closeFn(null, this.src);
                      });
                  }else{
                    this.$confirm(retval.errMsg + ",code[" + retval.code + "].014MDX", [
                      {
                        text: "知道啦",
                      },
                    ]);
                  }
                }
              } else {
                this.$confirm("err=" + ret.errMsg + " code=" + ret.code, [
                  {
                    text: "知道啦",
                  },
                ]);
              }
            }
          }
        ])
      } else {
        this.src = this.$refs.canvasF.toDataURL("image/png");
        this.closeFn(null, this.src);
      }
    },
    //返回
    closeFn(e, res) {
      // 创建自定义事件
      var event = document.createEvent("HTMLEvents");
      // 初始化testEvent事件
      event.initEvent("signatureBack", false, true);
      event.data = { imgdata: res };
      document.querySelector(".bit-signature").remove();
      // 触发自定义事件
      window.dispatchEvent(event);
    },
  },
};
</script>
<style scoped>
.bit-signature {
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  bottom: 0;
  background: #fff;
  z-index: 4;
  padding: 24px 12px;
}
.canvasWrap {
  border: 1px solid #000;
}
</style>
