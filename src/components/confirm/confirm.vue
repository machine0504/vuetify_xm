<template>
  <!-- <div class="mask" v-if="isShow">
        <div class="confirm-wrap">
            <div class="message">{{msg}}</div>
            <div class="handle">
                <div class="btn" v-for="(item,index) in btns" :key="index" @click="handleBtn(index)" :class="{active:index===1}">{{item.text}}</div>
            </div>
        </div>
  </div>-->
  <v-row justify="center">
    <v-dialog v-model="isShow" max-width="290">
      <v-card>
        <v-card-title class="headline">{{msg}}</v-card-title>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" v-for="(item,index) in btns" :key="index" @click="handleBtn(index)">{{item.text}}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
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
  background: rgba(0, 0, 0, 0.5);
}
.confirm-wrap {
  width: 80%;
  max-width: 400px;
  height: 150px;
  background-color: #e3f2fd;
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 20px;
}
.confirm-wrap .message {
  text-align: center;
  font-size: 18px;
  margin-top: 30px;
  font-weight: bold;
}
.confirm-wrap .handle {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-top: 35px;
  box-sizing: border-box;
  padding: 0 40px;
}
.confirm-wrap .handle .btn {
  font-size: 16px;
  cursor: pointer;
  color: #ff5252;
}
.confirm-wrap .handle .active {
  color: seagreen;
}
</style>