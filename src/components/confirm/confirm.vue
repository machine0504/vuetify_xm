<template>
  <div class="mask" v-if="isShow">
    <div class="confirm-wrap">
      <div class="message">{{msg}}</div>
      <div class="handle" v-if="btns.length>0">
				<template v-if="btns.length==1">
					<div
					  class="btn"
					  :data-cy="'close0'"
						:style="{'backgroundColor':'#4caf50'}"
					  @click="handleBtn(0)"
					>{{btns[0].text}}</div>
				</template>
				<template v-else>
					<div
					  class="btn"
					  :data-cy="'close'+index"
					  v-for="(item,index) in btns"
						:style="{'backgroundColor':item.backgroundColor?item.backgroundColor:(index<colorArr.length?colorArr[index]:'#1976d2')}"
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
			colorArr:['#ff5252','#4caf50','#1976d2']
    };
  },
  methods: {
    async handleBtn(index) {
      this.isShow = false;
      if (this.btns[index].onPress) {
        this.btns[index].onPress();
      }
    }
  }
};
</script>
<style scoped>
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
  overflow: scroll;
}
.confirm-wrap {
  width: 80%;
  max-width: 400px;
  /* height: 150px; */
  /* height: 40%;
  max-height: 150px; */
  height: auto;
  background-color: #2e3846;
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.confirm-wrap .message {
  text-align: center;
  font-size: 18px;
  margin: 24px 15px 0;
  font-weight: bold;
  color: #ffffff;
  word-break:break-all;
	line-height: 30px;
}
.confirm-wrap .handle {
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 25px 0 10px;
  box-sizing: border-box;
}
.confirm-wrap .handle .btn {
  background-color: #2196f3;
  font-size: 14px;
  cursor: pointer;
  color: #fff;
	padding: 0 12px;
	min-width: 70px;
  height: 38px;
  border-radius: 5px;
  text-align: center;
  line-height: 38px;
	letter-spacing: 1px;
	margin: 0 5px;
}
</style>