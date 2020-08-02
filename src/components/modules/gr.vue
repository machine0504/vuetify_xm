<template>
		<!-- 人 -->
    <div class="modules-div">
    	<div class="bit-title">
				<bit-title :title="title">
					<template slot="btn">
						<v-btn class="add-btn" depressed text color="primary" @click="addGrFn">
							<v-icon size="36">mdi-plus-circle</v-icon>
						</v-btn>
					</template>
				</bit-title>
			</div>
			<template v-if="grData.length==0">
				<div class="modules-content"></div>
			</template>
			<template v-if="grData.length>0">
				<div class="modules-content" v-for="(gr, index) in grData" :key="'index2_' + index">
					<v-card class="pt-6" outlined>
						<v-btn class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" @change="grlbChangeFn($event,gr)" itemValue="dicKey" itemText="dicValue"></bit-select>
									<!-- <bit-input v-else disabled auto-grow label="角色" v-model="gr.grlb"></bit-input> -->
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="全称" v-model="gr.grqch"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="联系电话" v-model="gr.lxdh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="户籍" v-model="gr.hj"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="QQ号"  v-model="gr.qqh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="微信号"  v-model="gr.wxno"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="地址" v-model="gr.dz"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="民族" v-model="gr.mz"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="国籍" v-model="gr.gj"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="所属行业" v-model="gr.sshy"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="发证机关" v-model="gr.fzjg"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</template>
    </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name:'gr',
  props:{
		data:{
			type:Array,
			default:()=>{
				return []
			}
		},
		title:{
			type:String,
			default:''
		},
		ywdy:{
			type:Object,
			default:()=>{
				return {}
			}
		},
		addData:{
			type:Object,
			default:()=>{
				return {}
			}
		}
	},
	data(){
		return{
			formRules,
			grData:{},
			grlbOpts:[],
			grlbArr:["出让方","受让方","抵押人","抵押权人","出租方","承租方","被限制方","限制方"]
		}
	},
	async created() {
		this.grData = this.data;
		await this.getGrlbDicFn(this.addData);
	},
	watch:{
		data(nVal,oVal){
			this.grData = nVal;
		}
	},
	methods:{
		//获取getGrlbDic
		async getGrlbDicFn(data){
			await this.$api.getGrlbDic(data).then(res=>{
				//this.grlbOpts = res.filter(val=>{return val.dicKey!='出让方'});
				this.grlbOpts = res;
			})
		},
		//添加人
		async addGrFn(){
			await this.$loading.show();
			let rObj = {
				qllb:this.addData.qllb=='所有权抵押权'?'所有权':this.addData.qllb,
				grlb:'',
				grqch:'',
				zjlb:'',
				zjhm:'',
				lxdh:'',
				hj:'',
				wxno:'',
				dz:'',
				mz:'',
				gj:'',
				sshy:'',
				fzjg:'',
				sfyx:'1'
			}
			this.grData.unshift(rObj);
			await this.$loading.hide();
		},
		//删除人
		async delGrFn(gr){
			await this.$loading.show();
			gr.sfyx = '0';
			this.grData.splice(this.grData.findIndex(val => val.sfyx&&val.sfyx==='0'), 1);
			await this.$loading.hide();
		},
		//权力改变
		async grlbChangeFn(e,gr){
			if(this.addData.qllb=='所有权抵押权'){
				if(e.indexOf('抵押权人')!=-1){
					gr.qllb = '抵押权';
				}else if(e.indexOf('受让方')!=-1){
					gr.qllb = '所有权';
				}else{
					gr.qllb = this.addData.qllb;
				}
			}else{
				gr.qllb = this.addData.qllb;
			}
			gr.grlb = e;
		}
	}
}
</script>
<style lang="scss" scoped>
    .modules-content {
    	margin: 8px auto;
    }
    .zj-title {
    	padding: 0 10px;
    	color: #999;
    }
    .add-btn{
    	min-width: initial !important;
    	padding: 0 !important;
    }
    .del-btn{
    	position: absolute;
    	right: 5px;
    	top: 2px;
    	z-index: 1;
    	min-width: initial !important;
    	padding: 0 !important;
    }
</style>
