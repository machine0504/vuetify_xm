<template>
  <div class="page-loupanbiao" ref="loupanbiaoDiv" v-if="!isLoad">
		<!-- 提示信息 -->
		<div class="tip-div" ref="tipDiv">
		  <template v-if="isMiddleman&&zjrData.userinfo">
		    <span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
		    <span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
		  </template>
		</div>
		<!-- 楼盘表 -->
		<div class="lpb-div"  ref="resultRef">
			<template v-if="lpbShow">
				<lpb2 :data="listData" :hei="hei" :wid="wid" ref="lpb2"></lpb2>
			</template>
		</div>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
  </div>
</template>
<script>
import lpb2 from '@/components/modules/lpb2.vue';
import btn from '@/components/modules/btn';
import Vue from 'vue';
import { nameExit } from '@/pages/apply/name';
export default {
  components: {lpb2,btn },
  data() {
    return {
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      isLoad: true,
			lpbShow:false,
      ywxh: null,
			paramId:'',
			paramData:{},
			isMiddleman: false,
			zjrData: {},
			ywdy: {},
			btnType: {},
			hei:0,
			wid:0,
    };
  },
	async mounted() {
		if (this.$route.query.paramId) {
		  this.paramId = this.$route.query.paramId;
		  this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
		  this.queryData = this.paramData;
		} else {
		  this.ywxh = this.$route.query.ywxh;
		  this.queryData = this.$route.query;
		}
		//中介判断
		if (this.paramData) {
		  if (this.paramData.type == 'middleman') {
		    this.isMiddleman = true;
		  }
		}
		// this.paramData.tokenInfo='XSDGmz7vd9ozmJQ0V36AarZtWHrR2EBGl1jtNW50kGHD17ijfYJ-YtlQszljupUw';
		// this.isMiddleman = true;
		if (this.isMiddleman) {
		  await this.getZJRDataFn(async() => {
		    await this.getYwdy();
		  })
		} else {
		  await this.getYwdy();
		}
	},
  methods: {
		//获取业务定义
		async getYwdy() {
			await this.$loading.show();
		  await this.$http.get("/ywdy/getYwdy?ywmcxh=" + this.queryData.ywxh, { bitload: false }).then(async res => {
		    this.ywdy = res;
				if (this.ywdy.hddy.hdczqllb == '限制权') {
				  if (this.grInfo.dwinfo.dwlb.indexOf('法院') != -1) {
				    this.ywdy.ywxl = this.ywdy.ywxl.filter(val => val.hdmc === '司法限制');
				  } else if (this.grInfo.dwinfo.dwlb.indexOf('住建') != -1 || this.grInfo.dwinfo.dwlb.indexOf('资规') != -1) {
				    this.ywdy.ywxl = this.ywdy.ywxl.filter(val => val.hdmc === '行政限制');
				  }
				}
		    await this.getlpb();
		  });
		},
		//获取数据
    async getlpb() {
      console.log(this.queryData)
      await this.$http.post("/businesslpb/getlpb", {...this.queryData,grqch:this.queryData.grqch?this.queryData.grqch:this.queryData.dwqch}, { bitload: false }).then(async res => {
        this.listData = this.$bit.housesGroupFn(res.lpb);
				this.isLoad = false;
				this.btnTypeFn();
        await this.$loading.hide();
      });
    },
		//按钮判断
		btnTypeFn() {
			if (this.isMiddleman){
				this.btnType = {
				  backFn: '否',
				  tip: '',
					btns:[{
						str:'申请',
						fn:async()=>{
							console.log(this.listData)
						}
					}]
				}
			}
		  
		  //动态设置高度
		  let timer = setTimeout(() => {
		    clearTimeout(timer);
		    this.hei = this.$refs.loupanbiaoDiv.offsetHeight- this.$refs.tipDiv.offsetHeight- ((this.$refs.btn&&this.$refs.btn.$el&&this.$refs.btn.$el.offsetHeight)?this.$refs.btn.$el.offsetHeight:0) -21;
				this.wid = this.$refs.resultRef.offsetWidth;
				this.$refs.resultRef.style.height = this.hei+'px';
				this.lpbShow = true;
		    console.log(this.hei,this.wid,this.$refs.btn)
		  }, 0)
		
		},
		//获取经纪人信息
		async getZJRDataFn(callback) {
		  if (this.isMiddleman) {
				await this.$loading.show();
		    await this.$http.post('/v2/business/getInfoByToken', { tokenInfo: this.paramData.tokenInfo }, { bitload: false }).then(async res => {
		      this.zjrData = res;
		      if (callback) {
		        callback();
		      }
		    })
		  } else {
		    if (callback) {
		      callback();
		    }
		  }
		},
  }
};
</script>
<style lang="scss"  scoped>
	.page-loupanbiao{
		padding: 0 16px;
		width: 100%;
		height: 100%;
		box-sizing: border-box;
		overflow: hidden;
	}
	.tip-div {
		padding: 0 16px;
		padding-bottom: 12px;
		text-align: center;
		line-height: 20px;
		span {
			display: block;
		}
	}
	.lpb-div{
		width: 100%;
	}
</style>
 