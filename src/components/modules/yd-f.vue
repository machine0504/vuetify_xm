<template>
		<!-- 房屋 -->
    <div class="modules-div">
		<v-card flat>
    	<div class="bit-title" v-if="title&&!notitle"><bit-title :title="title"></bit-title></div>
    	<!-- 地 -->
			<!-- <div class="modules-content" v-if="config.hdczqllb.indexOf('抵押权')==-1">
				<v-card outlined>
					<v-card-text class="pa-2 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="宗地面积" v-model="fData.zdmj" suffix="㎡"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="宗地用途" v-model="fData.tdyt"></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</div> -->
			<!-- 幢 -->
			<template v-for="(zh,index) in fData.zhlist">
				<div :key="'index_zh'+index">
					<!-- 房 -->
					<div class="modules-content" v-for="(f,index) in zh.hlist" :key="'index_f'+index">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="config.llywmc.indexOf('期房')!=-1">
										<span style="display: none !important;">{{canEditFn(f)}}</span>
										<bit-input :disabled="+f.sfyx!=1" :required="+f.sfyx==1" auto-grow label="不动产单元号" v-model="f.hdjdydm" :rules="formRules.length(28)"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-else>
										<bit-input disabled auto-grow label="不动产单元号" v-model="f.hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="不动产所有权证书" v-model="f.djywzmzshm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="config.hdczqllb.indexOf('抵押权')==-1">
										<bit-input disabled auto-grow label="房屋类型" v-model="f.fwlx"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="config.hdczqllb.indexOf('抵押权')==-1">
										<bit-input disabled auto-grow label="户型结构" v-model="f.hxjg"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="建筑面积" v-model="f.jzmj" suffix="㎡"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="套内建筑面积" v-model="f.tnjzmj" suffix="㎡"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="规划用途" v-model="f.ghyt"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="建筑结构" v-model="f.jzjg"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="坐落" v-model="f.zl"></bit-input>
									</v-col>
									
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			</v-card>
    </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name:'yd-f',
  props:{
		config:{
			type:Object,
			default:()=>{
				return {}
			}
		},
		data:{
			type:Object,
			default:()=>{
				return {}
			}
		},
		title:{
			type:String,
			default:''
		},
		notitle:{
			type:Boolean,
			default:false
		}
	},
	data(){
		return{
			tempSelectList:JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			formRules,
			fData:{}
		}
	},
	async created() {
		this.fData = this.data;
	},
	watch:{
		data(nVal,oVal){
			this.fData = nVal;
		}
	},
	methods:{	
		canEditFn(f){
			if(!f.hdjdydm||f.hdjdydm.length!=28){
				f.sfyx = '1'
			}
		}
	}
}
</script>
<style lang="scss" scoped>
    .modules-content {
    	margin: 8px auto;
			position: relative;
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
