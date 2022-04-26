<template>
  <div class="bit-input-dialog">
    <v-row justify="center">
        <v-dialog v-model="show" persistent max-width="600px" >
          <v-card>
            <v-card-title>
              <span class="text-h5">User Profile</span>
            </v-card-title>
            <v-card-text>
              <v-container>
                <v-row>
                  111
                </v-row>
              </v-container>
            </v-card-text>
            <v-card-actions style="display: flex;justify-content: center;align-items: center;">
              <v-btn color="primary" style="margin: 0 10px;" @click="okFn">确定</v-btn>
              <v-btn color="error" style="margin: 0 10px;" @click="closeFn($event,{})">关闭</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-row>
  </div>
</template>
<script>
export default {
  name: "inputDialog",
  data() {
    return {
			show:false,
      data:[]
    };
  },
  async mounted() {
    console.log(this.data)
  },
  methods: {
		
		
		//确定
		okFn(){
			this.closeFn(null,{aaa:'123321'})
		},
    //返回
    closeFn(e, res) {
      // 创建自定义事件
      var event = document.createEvent("HTMLEvents");
			this.show = false;
      // 初始化testEvent事件
      event.initEvent("InputDialogBack", false, true);
      event.data = res;
      document.querySelector(".bit-input-dialog").remove();
      // 触发自定义事件
      window.dispatchEvent(event);
    },
  },
};
</script>
<style scoped>
.bit-input-dialog{
	position: fixed;
	top: 60px;
	left: 0;
	right: 0;
	bottom: 0;
	background: transparent;
	z-index: 4;
	padding: 24px 12px;
}
</style>
