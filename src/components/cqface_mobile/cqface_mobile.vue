<template>
  <div class="mask" v-if="isShow">
    <div class="wrap">
      <div class="message" style="position: relative">
        请点击链接进行人脸识别
      </div>
      <img
        src="../../assets/close.png"
        alt=""
        width="24"
        height="24"
        style="position: absolute; top: 10px; right: 16px"
        @click="closeYW"
      />
      <div class="face">
        <a :href="href">人脸识别认证入口</a>
      </div>
    </div>
  </div>
</template>
<script>
document.addEventListener('touchstart', function (ev) {
  ev.preventDefault() //全面禁止事件的默认行为
})
export default {
  data() {
    return {
      isShow: false,
      href: '#',
    }
  },
  created() {
    document.addEventListener('touchstart', function (ev) {
      ev.preventDefault() //全面禁止事件的默认行为
    })
  },
  methods: {
    /*eslint-disable*/
    //关闭窗口
    closeYW() {
      this.isShow = false
    },
  },
}
</script>
<style scoped >
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
}
.wrap {
  width: 70%;
  max-width: 300px;
  height: auto;
  background-color: #ffffff;
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.message {
  text-align: center;
  height: 40px;
  line-height: 40px;
  font-size: 14px;
}
.face {
  display: flex;
  align-items: center;
  justify-content: center;
}
a {
  text-decoration: none;
  font-size: 18px;
  font-weight: 300;
}
</style>