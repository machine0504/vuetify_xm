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
		<!-- 项目 -->
		<div class="modules-div" v-if='false'>
			<v-card flat>
				<div class="bit-title"><bit-title title="项目"></bit-title></div>
				<div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<add-ress :edit="false" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"></add-ress>
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled clearable auto-grow v-model="data.jd_f.xmmc"></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</v-card>
		</div>
		<!-- 幢 -->
		<div class="modules-div">
			<div v-for="(zh, index) in data.jd_f.zhlist" :key="'indexzh_' + index">
				<v-card flat>
					<div class="bit-title"><bit-title :title="`项目-幢`"></bit-title></div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<!-- <v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled auto-grow clearable v-model="zh.lh"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled auto-grow clearable v-model="zh.zl"></bit-input></v-col>
							</v-row> -->
							<!-- 抵押情况 -->
							<div class="modules-div">
								<div class="bit-title">
									<bit-title title="抵押情况">
										<template slot="btn" v-if='canEdit'>
											<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="dyqkAddFn(zh,index)"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
										</template>
									</bit-title>
								</div>
								<div v-for="(ql, index) in dyxxData" :key="'indexdyq_' + index">
									<v-card outlined v-if="ql.bdcdjdydm==zh.zhdjdydm">
										<div class="del-btn-div" v-if='canEdit'>
											<v-btn title="移除" class="del-btn" depressed text color="error" @click="dyqkDelFn(ql)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
										</div>
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="抵押权人是否同意办理预售许可证" :items="[{dickey:'是',dicvalue:'是'},{dickey:'否',dicvalue:'否'}]" item-text="dickey" item-value="dickey" v-model="ql.dyqrsftyblysxkz"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date  label="抵押权人同意办理预售许可证的日期" date :today="false" auto-grow placeholder="请选择日期" v-model="ql.dyqrtyrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="抵押权人是否同意上市销售" :items="[{dickey:'是',dicvalue:'是'},{dickey:'否',dicvalue:'否'}]" item-text="dickey" item-value="dickey" v-model="ql.dyqrsftyssxs"></bit-select>
												</v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input label="抵押物分类" disabled :items="$selectList.dywfl" item-text="dickey" :rules="formRules.NOEmpty" item-value="dicvalue" v-model="ql.dywfl"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="!canEdit" :rules="formRules.NOEmpty" label="不动产登记证明号" auto-grow clearable v-model="ql.bdcdjzmh"></bit-input></v-col>
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-if='false' disabled label="不动产登记单元代码" auto-grow clearable v-model="ql.bdcdjdydm"></bit-input></v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="!canEdit" :rules="formRules.NOEmpty" label="抵押面积" auto-grow clearable v-model="ql.dymj" suffix="平米"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="!canEdit" :rules="formRules.NOEmpty" label="抵押金额" auto-grow clearable v-model="ql.dyje" suffix="元"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="!canEdit" :rules="formRules.NOEmpty" label="抵押人全称" auto-grow clearable v-model="ql.dyrqc"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="!canEdit" :rules="formRules.NOEmpty" label="抵押权人全称" auto-grow clearable v-model="ql.dyqr"></bit-input></v-col>
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押登记机构全称" auto-grow clearable v-model="ql.dydjjgqc"></bit-input></v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="!canEdit" :rules="formRules.NOEmpty"  label="抵押登记日期" date :today="false" auto-grow placeholder="请选择日期" v-model="ql.dydjrq"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="!canEdit" :rules="formRules.NOEmpty"  label="债务履行起始日期" date :today="false" auto-grow placeholder="请选择日期" v-model="ql.zwlxqzrq"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="!canEdit" :rules="formRules.NOEmpty"  label="债务履行终止日期" date :today="false" auto-grow placeholder="请选择日期" v-model="ql.zwlxzzrq"></bit-date></v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</v-card-text>
					</v-card>
				</v-card>
			</div>
		</div>
	</v-form>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import addRess from '@/components/address/index.vue';

export default {
	name: 'cqdyqk',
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
		},
		canEdit:{
            type:Boolean,
            default:()=>{
                return false
            }
        },
	},
	components: {addRess},
	data() {
		return {
			formRules,
			nameExit,
			show:false,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			dyxxData:[]
		};
	},
	watch: {},
	async created() {
		if(this.data.jd_f.qx){
			this.data.jd_f.sheng = (this.data.jd_f.qx+'').substring(0,2)+'0000';
			this.data.jd_f.shi = (this.data.jd_f.qx+'').substring(0,4)+'00';
		}
		console.log('组件获取的数据:',this.data)
		await this.getYsxkdyxxFn(async =>{
			this.show = true;
		});
	},
	methods: {
		reset() {
			this.$refs.form_dyqk.reset();
		},
		validate() {
			return this.$refs.form_dyqk.validate();
		},
		
		//获取预售许可的抵押情况
		async getYsxkdyxxFn(callback){
			await this.$http.post('/v2/business/ysxk/queryYsxkdyxx',{ywbh:this.ywbh},{bitload:false}).then(async res=>{
				this.dyxxData = res.ysxkdyxx;
				if(callback){
					callback();
				}
			}).catch(async err=>{
				await this.$loading.show();
			})
		},
		//保存预售许可的抵押情况
		async saveYsxkdyxxFn(){
			return new Promise((resolve, reject)=>{
				this.$http.post('/v2/business/ysxk/saveYsxkdyxx',{ywbh:this.ywbh,ysxkdyxx:this.dyxxData},{bitload:false}).then(async res=>{
					resolve(res)
				}).catch(async err=>{
					await this.$loading.hide();
					reject(err)
				})
			})
		},
		saveYsxkdyxxHttp(){
			return this.$http.post('/v2/business/ysxk/saveYsxkdyxx',{ywbh:this.ywbh,ysxkdyxx:this.dyxxData},{bitload:false});
		},
		//抵押情况添加
		dyqkAddFn(zh,index){
			this.dyxxData.push({
				dywfl:'土地',
				dyrqc:this.grInfo.dwinfo.dwqch,
				bdcdjdydm:zh.zhdjdydm
			})
			this.$forceUpdate()
		},
		//抵押情况删除
		dyqkDelFn(ql){
			ql.sfyx = '0';
			let delIndex = this.dyxxData.findIndex(val => val.sfyx && val.sfyx == '0');
			this.dyxxData.splice(delIndex, delIndex>-1?1:0);
			this.$forceUpdate()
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
