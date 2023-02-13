<template>
  <div class="mask" v-if="isShow">
    <div class="final-confirm-wrap">
      <div class="final-icon">
        <div class="icon">
          <v-icon color="#ffffff" size="16">
            mdi-lightbulb-on-outline
          </v-icon>
        </div>
        <div class="title">提示</div>
        <div class="circle"></div>
      </div>
      <div class="final-top-content"></div>
      <div class="final-message">{{msg}}</div>
      <div class="final-handle" v-if="btns.length>0">
        <template v-if="btns.length==1">
					<div
					  class="btn"
						:style="{'backgroundColor':'#ffffff','color':'#3B94FF','border':'1px solid #3B94FF'}"
					  @click="handleBtn(0)"
					>{{btns[0].text}}</div>
				</template>
				<template v-else>
					<div
					  class="btn"
					  v-for="(item,index) in btns"
						:style="{'backgroundColor':item.backgroundColor?item.backgroundColor:(index<backcolorArr.length?backcolorArr[index]:'#ffffff'),'color':item.textColor?item.textColor:(index<textcolorArr.length?textcolorArr[index]:'#FFD699'),'border':item.borderColor?item.borderColor:(index<bordercolorArr.length?bordercolorArr[index]:'1px solid #FFD699')}"
					  :key="index"
					  @click="handleBtn(index)"
					>{{item.text}}</div>
				</template>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "Confirm",
  data() {
    return {
      msg: "",
      btns: [],
      isShow: false,
			backcolorArr:['#ffffff','#3B94FF','#FFD699'],
      textcolorArr:['#3B94FF','#ffffff','#ffffff'],
      bordercolorArr:['1px solid #3B94FF','1px solid #ffffff','1px solid #ffffff']
    };
  },
  methods: {
    async handleBtn(index) {
      this.isShow = false;
      if (this.btns[index].onPress) {
        this.btns[index].onPress();
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
  overflow: scroll;
  .final-confirm-wrap{
    width: 80%;
    max-width: 400px;
    height: auto;
    background-color: #fff;
    position: absolute;
    z-index: 1;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    border-radius: 5px;
    .icon{
      width: 100%;
      height: auto;
      display: flex;
      justify-content: center;
      padding-top: 6px;
    }
    .final-icon{
      width: 40px;
      height: 60px;
      background: #3B94FF;
      position: absolute;
      z-index: 99;
      top:-5px;
      left: 21px;
      .title{
        width: 100%;
        height: 20px;
        line-height: 20px;
        color: #ffffff;
        font-family: Segoe UI-Regular, Segoe UI;
        font-weight: 400;
        font-size: 12px;
        text-align: center;
      }
      .circle{
        width: 0px;
        border: 20px solid transparent;
        border-bottom-color: #ffffff;
        position: absolute;
        bottom: 0;
      }
    }
    .final-top-content{
      width: 100%;
      height: 33px;
      background-color: #F0F0F0;
    }
    .final-message{
      text-align: center;
      font-size: 16px;
      margin: 24px 15px 0;
      font-weight: 400;
      font-family: Segoe UI-Regular, Segoe UI;
      color: #555555;
      word-break:break-all;
      line-height: 30px;
    }
    .final-handle{
      width: 100%;
      display: flex;
      justify-content: center;
      margin: 25px 0 10px;
      box-sizing: border-box;
      .btn{
        font-size: 14px;
        cursor: pointer;
        color: #fff;
        font-weight: 400;
        font-family: Segoe UI-Regular, Segoe UI;
        padding: 0 12px;
        min-width: 100px;
        height: 38px;
        border-radius: 5px;
        text-align: center;
        line-height: 38px;
        letter-spacing: 1px;
        margin: 0 6px;
      }
    }
  }
}
</style>