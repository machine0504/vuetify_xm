<template>
	<v-form ref="form_dyqk" lazy-validation v-if="show">
		<!-- 业务 -->
		<div class="modules-div">
			<v-card flat>
				<div class="bit-title"><bit-title title="业务"></bit-title></div>
				<v-card outlined>
					<v-card-text class="pa-2 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" :value="ywbh"></bit-input></v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input></v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</v-card>
		</div>
		<!-- 资金监管 -->
		<template v-if="data.hd.hdmc=='申请'">
			<div class="modules-div">
				<div class="bit-title">
					<bit-title title="资金监管">
						<template slot="btn">
							<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="zjjgAddFn()"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
						</template>
					</bit-title>
				</div>
				<div v-for="(jg, index) in zjjgxxData" :key="'indexzjjg_' + index">
					<v-card outlined>
						<div class="del-btn-div">
							<v-btn title="移除" class="del-btn" depressed text color="error" @click="zjjgDelFn(jg)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
						</div>
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="监管协议编号" returnItem :items="zjjgxxList" item-text="jgxybh" item-value="jgxybh" v-model="jg.jgxybh" @change="jgxybhChangeFn(arguments,jg)"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="监管银行名称" auto-grow v-model="jg.jgyhdwqch"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="监管银行帐号" auto-grow v-model="jg.jgzjzh"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="监管协议项目" auto-grow v-model="jg.xyxm"></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<template v-else>
			<div class="modules-div">
				<div class="bit-title">
					<bit-title title="资金监管">
					</bit-title>
				</div>
				<div v-for="(jg, index) in zjjgxxData" :key="'indexzjjg_' + index">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="监管协议编号" auto-grow v-model="jg.jgxybh"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="监管银行名称" auto-grow v-model="jg.jgyhdwqch"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="监管银行帐号" auto-grow v-model="jg.jgzjzh"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="监管协议项目" auto-grow :value="jg.xmmc + jg.xmzl + jg.lhStr"></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
	</v-form>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
//import addRess from '@/components/address/index.vue';

export default {
	name: 'zjjg',
	props: {
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		dwinfoData: {
			type: Object,
			default: () => {
				return {};
			}
		},
		ywbh: {
			type: [String, Number],
			default: ''
		},
		ywdy: {
			type: Object,
			default: () => {
				return {};
			}
		}
	},
	components: {},
	data() {
		return {
			formRules,
			nameExit,
			show:false,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			zjjgxxData:[],
			zjjgxxList:[],
		};
	},
	watch: {},
	async created() {
		if(this.data.jd_f.qx){
			this.data.jd_f.sheng = (this.data.jd_f.qx+'').substring(0,2)+'0000';
			this.data.jd_f.shi = (this.data.jd_f.qx+'').substring(0,4)+'00';
		}
		console.log('组件获取的数据:',this.data)
		await this.getZjjgxxListByDwqchFn(async ()=>{
			await this.getYsxkdyxxFn(async ()=>{
				this.show = true;
			});
		})
	},
	methods: {
		reset() {
			this.$refs.form_dyqk.reset();
		},
		validate() {
			return this.$refs.form_dyqk.validate();
		},
		canEdit() {
			return true;
		},
		//获取当前单位资金监管业务下拉列表
		async getZjjgxxListByDwqchFn(callback){
			if(this.data.hd.hdmc=='申请'){
				let kfqy = this.data.jd_gr.filter(val=>{return val.dwlb=='开发企业'})
				await this.$http.post('/getZjjgxxListByDwqch',{kfqydwqch:kfqy[0].dwqch},{bitload:false}).then(async res=>{
					this.zjjgxxList = res;
					if(callback){
						callback();
					}
				}).catch(async err=>{
					await this.$loading.show();
				})
			}else{
				if(callback){
					callback();
				}
			}		
		},
		//获取预售许可的资金监管
		async getYsxkdyxxFn(callback){
			await this.$http.post('/v2/business/ysxk/queryYsxkdyxx',{ywbh:this.ywbh},{bitload:false}).then(async res=>{
				this.zjjgxxData = res.ysxkzjjgxx;
				if(callback){
					callback();
				}
			}).catch(async err=>{
				await this.$loading.show();
			})
		},
		//保存预售许可的资金监管
		async saveYsxkzjjgFn(){
			return new Promise((resolve, reject)=>{
				this.$http.post('/v2/business/ysxk/saveYsxkdyxx',{ywbh:this.ywbh,ysxkzjjgxx:this.zjjgxxData},{bitload:false}).then(async res=>{
					resolve(res)
				}).catch(async err=>{
					await this.$loading.hide();
					reject(err)
				})
			})
		},
		saveYsxkzjjgHttp(){
			return this.$http.post('/v2/business/ysxk/saveYsxkdyxx',{ywbh:this.ywbh,ysxkzjjgxx:this.zjjgxxData},{bitload:false});
		},
		//资金监管添加
		zjjgAddFn(){
			this.zjjgxxData.push({
				jgxybh: "",
				jgyhdwqch: "",
				jgyhzjhm: "",
				jgyhzjlb: "",
				jgzjzh: "",
				lhStr: "",
				xmmc: "",
				xmzl: ""
			})
			this.$forceUpdate()
		},
		//资金监管删除
		zjjgDelFn(jg){
			jg.sfyx = '0';
			let delIndex = this.zjjgxxData.findIndex(val => val.sfyx && val.sfyx == '0');
			this.zjjgxxData.splice(delIndex, delIndex>-1?1:0);
			this.$forceUpdate()
		},
		//jgxybhChangeFn
		jgxybhChangeFn(arg,jg){
			jg.jgxybh = arg[0];
			jg.jgyhdwqch = arg[1].jgyhdwqch;
			jg.jgyhzjhm = arg[1].jgyhzjhm;
			jg.jgyhzjlb = arg[1].jgyhzjlb;
			jg.jgzjzh = arg[1].jgzjzh;
			jg.lhStr = arg[1].lhStr;
			jg.lhStr = arg[1].lhStr;
			jg.xmmc = arg[1].xmmc;
			jg.xmzl = arg[1].xmzl;
			jg.xyxm = arg[1].xmmc + arg[1].xmzl + arg[1].lhStr;
			this.$forceUpdate();
		}
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -16px;
}
.del-btn {
	position: relative;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
