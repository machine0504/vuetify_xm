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
          data-cy="qz_sure"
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
      hddy:null,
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
        this.isDraw = true; //签名标记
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
      if(!this.isDraw){
        this.$confirm('请先进行签字!',[{
          text:'知道了'
        }])
      }else{
        //盐城-(开发企业-银行)单位读取钥匙盘
        if ((window.baseConfig.versionType.indexOf("盐城") !== -1||(window.baseConfig.versionType.indexOf("济源") !== -1 && localStorage.getItem("_userinfo")))) {
          if(JSON.parse(localStorage.getItem("_userinfo")).dqdwlb == "银行"||JSON.parse(localStorage.getItem("_userinfo")).dqdwlb == "开发企业"){
            this.$api.getAdi('dsj-dzyq-qzpop',{
                ywbh:this.ywbh
            }).then(res=>{
            //先判断是否已经做过选择，做过选择则不弹出提示是否启用电子签章
                // this.$http.post('/jgdzqz/hqywqzzt',{
                //   ywbh:this.ywbh
                // }).then(res=>{
                  //存在则不再弹窗
                  if(res.isdw){
                    this.src = this.$refs.canvasF.toDataURL("image/png");
                    this.closeFn(null, this.src);
                  }else{
                    this.$confirm('是否启用电子签章?',[
                      {
                        text:'否',
                        onPress:()=>{
                          //调用张永胜记录是否签章状态-8.24
                          this.$http.post('/jgdzqz/bcywsfxyqz',{
                            ywbh:this.ywbh,
                            ywsfxyqz:'否',
                            type:'dw'
                          }).then(res1=>{
                            this.src = this.$refs.canvasF.toDataURL("image/png");
                            this.closeFn(null, this.src);
                          })
                        }
                      },
                      {
                        text:'是',
                        onPress:async ()=>{
                          this.$http.post('/jgdzqz/bcywsfxyqz',{
                            ywbh:this.ywbh,
                            ywsfxyqz:'是',
                            type:'dw'
                          }).then(res1=>{
                            this.src = this.$refs.canvasF.toDataURL("image/png");
                            this.closeFn(null, this.src);
                          })
                        }
                      }
                    ])
                  }
                // })
            })
          }else{
            this.$api.getAdi('dsj-dzyq-sfqydzqz',{ 
              ywbh:this.ywbh
            } ).then(res=>{
              console.log(Number(res.sfqydzqz))
              if(!Number(res.sfqydzqz)){
              //调用张永胜记录是否签章状态-8.24
                this.$http.post('/jgdzqz/bcywsfxyqz',{
                  ywbh:this.ywbh,
                  ywsfxyqz:'是',
                  type:'gr'
                }).then(res1=>{
                  this.$http.post("/jgdzqz/tlbcdzqzQyKey", {
                      tyshxydm: JSON.parse(localStorage.getItem('_userinfo')).zjhm,
                      ywbh: this.ywbh,
                      certinfo: JSON.parse(localStorage.getItem('_userinfo')).zjhm,
                    }).then(res2=>{
                      this.src = this.$refs.canvasF.toDataURL("image/png");
                      this.closeFn(null, this.src);
                    })
                })
              }else{
                  this.src = this.$refs.canvasF.toDataURL("image/png");
                  this.closeFn(null, this.src);
              }
            })
          }
        }else if( window.baseConfig.versionType.indexOf("铜陵") !== -1&&window.baseConfig.lb=='II测试服务器'){
            this.$http.post('/jgdzqz/hqywqzzt',{
            ywbh:this.ywbh
          }).then(res=>{
            //存在则不再弹窗
            if(res.ywsfxyqz&&res.ywsfyjqz){
                  this.src = this.$refs.canvasF.toDataURL("image/png");
                  this.closeFn(null, this.src);
            }else{
              this.$confirm('是否启用电子签章/签名',[
                {
                  text:'否',
                  onPress:()=>{
                    //调用张永胜记录是否签章状态-8.24
                    this.$http.post('/jgdzqz/bcywsfxyqz',{
                      ywbh:this.ywbh,
                      ywsfxyqz:'否'
                    }).then(res1=>{
                      this.src = this.$refs.canvasF.toDataURL("image/png");
                      this.closeFn(null, this.src);
                    })
                  }
                },
                {
                  text:'是',
                  onPress:async ()=>{
                    this.$http.post('/jgdzqz/bcywsfxyqz',{
                      ywbh:this.ywbh,
                      ywsfxyqz:'是'
                    }).then(res1=>{
                      this.src = this.$refs.canvasF.toDataURL("image/png");
                      this.closeFn(null, this.src);
                    })
                  }
                }
              ])
            }
          })
        }else if(window.baseConfig.versionType.indexOf("北海") !== -1||window.baseConfig.versionType.indexOf("邢台") !== -1){
          this.$http.get('/ywdy/getYwdy?ywmcxh='+this.hddy.ywdyxh).then(res=>{
            this.$http.get('/v2/business/queryDetailData?ywbh=' + this.ywbh).then(res1=>{
              let showConfirm=false
              res.ywxl.forEach(v=>{
                  if(v.ywdyxh==res1.hd.ywxlxh&&v.hdmc=='带押交易'){
                    showConfirm=true
                  }
                })
                if(showConfirm){
                  this.$confirm(`当前正在进行交易业务涉及的房屋已设立抵押权。请确保您已充分了解该房屋的抵押情况，是否希望继续办理带押交易业务？s`,[{
                    text:'否',
                    onPress:()=>{
                      this.$router.replace('/index')
                    }
                    },
                  {
                    text:'是',
                    onPress:()=>{
                      this.src = this.$refs.canvasF.toDataURL("image/png");
                      this.closeFn(null, this.src);
                    }
                  }])
                }else{
                      this.src = this.$refs.canvasF.toDataURL("image/png");
                      this.closeFn(null, this.src);
                }
            })
          })
        }
        else {
          this.src = this.$refs.canvasF.toDataURL("image/png");
          this.closeFn(null, this.src);
        }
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
