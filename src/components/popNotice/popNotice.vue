<template>
  <div class="mask bit-popNotice" v-if="isShow">
		<v-card outlined width="90%" height="88%" max-width="650" >
			<v-card-title style="border-bottom:1px solid rgba(0,0,0,0.15);font-size: 20px;padding: 10px 0;">
				<span style="margin: 0 auto;font-weight: 600;">{{config.title}}</span>
			</v-card-title>
			<v-card-text style="height: calc(100% - 110px); overflow: hidden;overflow-y: scroll;padding-top: 10px;">
				<template v-if="config.type&&config.type.toUpperCase()==='XTQFMM'">
					<XTQFMM></XTQFMM>
				</template>
			</v-card-text>
			<v-card-actions style="display: flex;justify-content: center;align-items: center;padding: 11px 10px 10px;border-top:1px solid rgba(0,0,0,0.1);">
				<v-btn :disabled="disabled" style="margin: 0 10px;color:#fff !important;background-color:#4caf50 !important;" color="success" @click="okFn">已阅读并同意</v-btn>
			</v-card-actions>
		</v-card>
  </div>
</template>
<script>
import XTQFMM from './xt_qfmm.vue';
/*eslint-disable*/
export default {
  name: "popNotice",
  data() {
    return {
      config: {
				title:'',
				type:'',
				time:3000
			},
      callBack: () => {},
      isShow: false,
			disabled:false
    };
  },
  components: { XTQFMM },
  created() {

	},
  methods: {
    //确定
		okFn(){
			this.isShow = false;
			this.callBack();
		},
		//返回
		closeFn(res) {
			this.isShow = false;
			this.colseBack();
		},
		//延迟
		delayFn(){
			
		}
  }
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
}
.bit-popNotice{
	display: flex;
	justify-content: center;
	align-items: center;
	overflow: hidden;
}
</style>
