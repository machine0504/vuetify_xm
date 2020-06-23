<template>
  <div class="mask" v-if="isShow">
    <div class="confirm-wrap">
      <div class="message">{{msg}}</div>
      <div class="handle">
        <div
          class="btn"
          v-for="(item,index) in btns"
          :key="index"
          @click="handleBtn(index)"
          :class="{active:index===1}"
        >{{item.text}}</div>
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
      isShow: false
    };
  },
  methods: {
    async handleBtn(index) {
      this.isShow = false;
      console.log(index);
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
  z-index: 99;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
}
.confirm-wrap {
  width: 80%;
  max-width: 400px;
  /* height: 150px; */
  height: 40%;
  max-height: 150px;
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
  margin-top: 30px;
  font-weight: bold;
  color: #ffffff;
}
.confirm-wrap .handle {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 25px;
  box-sizing: border-box;
}
.confirm-wrap .handle .btn {
  background-color: #f44a56;
  font-size: 16px;
  cursor: pointer;
  color: #ffffff;
  width: 40%;
  height: 45px;
  border-radius: 5px;
  text-align: center;
  line-height: 45px;
}
.confirm-wrap .handle .active {
  background-color: #795aac;
  margin-left: 10px;
  color: #ffffff;
}
</style>