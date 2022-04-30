<template>
	<div class="bit-page-container">
		<!-- 内容区域 -->
		<div class="content-area pt-1 px-4 pb-3" ref="contentRef">
			<!-- 结果区域 -->
			<div class="result-area" ref="resultRef">
				<v-card outlined max-width="980">
				  <v-card-text class="pa-1 pb-3 pt-1">
				    <v-row class="pa-0 ma-0">
				      <v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
				        <bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
				      </v-col>
							<v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
							  <bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
							</v-col>
				    </v-row>
				  </v-card-text>
				</v-card>
			</div>
			<!-- 按钮区域 -->
			<div class="btn-area" ref="btnRef">
				<div class="btn-tip" v-if="pageSetData.btnArea.show">
					<span>{{pageSetData.btnArea.tip}}</span>
				</div>
				<div class="btn-div" v-if="pageSetData.btnArea.show">
					<v-btn class="mb-1 mx-1 mt-1 font-size-16" large :color="btn.color?btn.color:'primary'" v-for="(btn,index) in pageSetData.btnArea.btns" :key="index" @click="btn.fn">
						<v-icon v-if="btn.icon" size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">{{btn.icon}}</v-icon>
						{{btn.text}}
					</v-btn>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: 'yw_reviews',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {},
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			pageSetData:{},
		};
	},
	async mounted() {
		if(this.$route.query.ywxh&&this.$route.query.ywbh){
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			await this.init();
		}else{
			await this.$confirm('参数错误!', [
				{
					text: '知道了'
				}
			]);
		}
		
	},
	methods: {
		//初始化
		async init(){
			await this.$loading.show();
			
			await this.pageSetAreaShowFn();
			await this.getYwdyFn(async ()=>{
				let timer = setTimeout(()=>{
					clearTimeout(timer);
					this.pageSetAreaHeightFn();
					this.$loading.hide();
				},0)
				
			})	
		},
		//页面区域显示设置
		pageSetAreaShowFn(){
			this.pageSetData = {
				btnArea:{
					show:true,
					tip:'',
					btns:[
						{
							text:'提交评价',
							fn:async ()=>{
								await this.applyFn();
							}
						}
					]
				}
			}
		},
		//页面区域高度设置
		pageSetAreaHeightFn(){
			let btnRef = this.$refs.btnRef?this.$refs.btnRef.offsetHeight:0;
			this.$refs.contentRef.style.height = `100%`;
			this.$refs.resultRef.style.height = `calc(100% - ${btnRef}px)`;
			this.resultRefH = this.$refs.resultRef.offsetHeight;
			this.resultRefW = this.$refs.resultRef.offsetWidth;
		},
		//根据ywxh获取业务定义
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if ((this.ywdy.ywxl&&this.ywdy.ywxl.length == 0)||!this.ywdy.ywxl) {
					this.ywdy.ywxl = [];
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if (callback) {
					callback();
				}
			});
		}, 
		
				
	}
};
</script>

<style lang="scss" scoped>
.bit-page-container {
	position: fixed;
	top: 60px;
	padding: 0 !important;
	height: calc(100% - 60px) !important;
	width: 100%;
	height: 100%;
	box-sizing: border-box;
	overflow: hidden;
	z-index: 1;
}
.content-area {
	width: 100%;
	border: 1px solid red;
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	align-items: flex-start;
	overflow: hidden;
}

.result-area {
	width: 100%;
	flex: 1;
	box-sizing: border-box;
	display: flex;
	justify-content: center;
}
.btn-area {
	width: 100%;
	.btn-tip {
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 14px;
		color: #f0ad4e;
		span {
			margin-top: 3px;
		}
	}
	.btn-div {
		display: flex;
		justify-content: center;
		align-items: center;
		.font-size-16{
			font-size: 16px;
		}
	}
}


</style>
