<template>
	<div class="bit-page-container" v-if="show">
		<!-- 内容区域 -->
		<div class="content-area pt-1 px-4 pb-3" ref="contentRef">
			<!-- 结果区域 -->
			<div class="result-area" ref="resultRef">
				<v-card outlined max-width="960" width="100%">
				  <v-card-text class="pa-1 pb-3 pt-5">
				    <v-row class="pa-0 ma-0">
				      <v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
				        <bit-input disabled label="业务编号" v-model="ywbh"></bit-input>
				      </v-col>
							<v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
							  <bit-select label="步骤" v-model="bz" :items="ywlc" itemText="hdmc" itemValue="ywxh"></bit-select>
							</v-col>
				    </v-row>
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12" style="display: flex;justify-content: space-between;align-items: center;flex-wrap: nowrap;">
								<div  style="display: flex;justify-content: flex-start;align-items: center;flex-wrap: nowrap;line-height: 80px;">
									<p style="font-size: 16px;margin: 0;white-space: nowrap;">满意度 : </p>
									<v-rating class="bit-rating" v-model="rating" length="4" color="orange lighten-1" background-color="grey lighten-1" large></v-rating>
								</div>
								<span style="font-size: 14px;margin: 0;white-space: nowrap;display: inline-block;margin-top: 4px;opacity: .7;">{{pjTransform(rating)}}</span>
							</v-col>
						</v-row>
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12">
								<p style="font-size: 16px;">评价描述 : </p>
								<v-textarea solo label="填写评价描述以便提供更好的服务" v-model="content" rows="10" auto-grow :disabled="disabled"></v-textarea>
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
			show:false,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			ywbh:'',
			ywxh:'',
			bz:'',
			pageSetData:{},
			content_rules: [(v) => {
			  if (v) {
			    if (v.length < 10) {
			      return '请填写不低于10个字的问题描述!'
			    } else {
			      return !!v
			    }
			  } else {
			    return '问题描述不能为空!'
			  }
			}],
			disabled: false,
			rating:4,
			content:'',
			ywlc:[],
			pjArr:[]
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
	watch:{
		bz(nVal,oVal){
			let index = this.pjArr.findIndex(v=>v.ywdyxh==nVal);
			if(index>-1){
				this.rating = this.pjTransform(this.pjArr[index].pj);
				this.content = this.pjArr[index].wt;
			}
			console.log(this.rating,this.content)
		}
	},
	methods: {
		//初始化
		async init(){
			await this.$loading.show();
			await this.pageSetAreaShowFn();
			await this.getYwdyFn(async ()=>{
				await this.getYwlcFn(async()=>{
					await this.getPjFn(async()=>{
						let timer = setTimeout(()=>{
							clearTimeout(timer);
							this.pageSetAreaHeightFn();
							this.$loading.hide();
						},0)
					})
				})	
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
								await this.submitPjFn();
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
		//根据ywbh获取业务流程
		async getYwlcFn(callback){
			await this.$api.getProcess({ ywbh: this.ywbh }).then(async res => {
				this.ywlc = [...res.ywlc];
				this.ywlc.forEach(val=>{
					this.pjArr.push({
						ywbh:this.ywbh,
						ywdyxh:val.ywxh,
						wt:'',
						pj:''
					})
				})
				if (callback) {
					callback();
				}
			});
		},
		//获取评价
		async getPjFn(callback){
			await this.$http.post('/wyd/findByParam',{ ywbh: this.ywbh },{ bitload: false }).then(async res => {
				res.forEach(val=>{
					let index = this.pjArr.findIndex(v=>v.ywdyxh==val.ywdyxh);
					if(index>-1){
						this.pjArr[index] = {...this.pjArr[index],...val,...{sfyx:'0'}};
					}
				})
				this.show = true;
				if (callback) {
					callback();
				}
			});
		},
		//评价转换
		pjTransform(pj){
			switch (pj){
				case 1:
					return '不满意'
					break;
				case 2:
					return '较满意'
					break;
				case 3:
					return '满意'
					break;
				case 4:
					return '很满意'
					break;
				case '不满意':
					return 1
					break;
				case '较满意':
					return 2
					break;
				case '满意':
					return 3
					break;
				case '很满意':
					return 4
					break;
				default:
					return 4
					break;
			}
		},
		//submitFn 保存评价
		async submitPjFn(){
			await this.$loading.show();
			let index = this.pjArr.findIndex(v=>v.ywdyxh==this.bz);
			let postData = {...this.pjArr[index],...{
				ywbh:this.ywbh,
				ywdyxh:this.bz,
				wt:this.content,
				pj:this.pjTransform(this.rating)
			}}
			console.log(postData)
			await this.$http.post('/wyd/saveEvaluation',{pjxx:[postData]},{ bitload: false }).then(async res => {
				await this.getPjFn();
				await this.$loading.hide();
				await this.$message.success('提交成功,感谢您的评价!');
			});
		}
				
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
	height: 100%;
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
	overflow-x: hidden;
	overflow-y: scroll;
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
