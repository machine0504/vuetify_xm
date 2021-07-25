<template>
	<v-form ref="form_xsfa" lazy-validation>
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
		<div class="modules-div">
			<v-card flat>
				<div class="bit-title"><bit-title title="项目"></bit-title></div>
				<div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<add-ress :edit="true"></add-ress>
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" clearable auto-grow></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</v-card>
		</div>
		<!-- 幢 -->
		<div class="modules-div">
			<div class="bit-title"><bit-title :title="`项目-幢-销售计划`"></bit-title></div>
			<div v-for="(zh,index) in data.jd_f.zhlist" :key="'indexzh_' + index" :style="{marginTop:index>0?'12px':''}">
				<v-card flat>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled auto-grow clearable v-model="zh.lh"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled auto-grow clearable v-model="zh.zl"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date  label="开盘日期" date auto-grow placeholder="请选择日期" v-model="zh.kprq"></bit-date></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘地点" clearable v-model="zh.kpdd"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="选房方式" :items="$selectList.xffs" item-text="dickey" item-value="dickey"></bit-select>
								</v-col>
							</v-row>
							<div class="modules-div">
								<div class="bit-title">
									<bit-title title="销售企业">
										<template slot="btn">
											<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="xsqyAddFn(zh)"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
										</template>
									</bit-title>
								</div>
								<div v-for="(xsqy,index1) in zh.xsqy" :key="'indexxsqy_' + index1" :style="{marginTop:index1>0?'12px':''}">
									<v-card outlined>
										<div class="del-btn-div">
											<v-btn title="移除" class="del-btn" depressed text color="error" @click="xsqyAddFn(xsqy,zh)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
										</div>
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="销售方式" :items="$selectList.xsfs" item-text="dickey" item-value="dickey" v-model="xsqy.xsfs" @change="xsfsChangeFn($event,xsqy)"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业全称" disabled auto-grow clearable v-model="xsqy.dwqch"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业信用代码" disabled auto-grow clearable v-model="xsqy.zjhm"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业地址" clearable  v-model="xsqy.dz"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业电话号码" clearable v-model="xsqy.lxdh"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="法人代表全称" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="法人代表身份证号码" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="法人代表电话号码" clearable></bit-input></v-col>
											</v-row>
											<div class="modules-div">
												<div class="bit-title">
													<bit-title title="销售负责人">
														<template slot="btn">
															<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="xsfzrAddFn(xsqy)"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
														</template>
													</bit-title>
												</div>
												<div v-for="(xsfzr,index2) in xsqy.xsfzr" :key="'indexxsfzr_' + index2" :style="{marginTop:index2>0?'12px':''}">
													<v-card outlined>
														<div class="del-btn-div">
															<v-btn title="移除" class="del-btn" depressed text color="error" @click="xsfzrDelFn(xsfzr,xsqy)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
														</div>
														<v-card-text class="pa-2 pb-3 pt-1">
															<v-row class="pa-0 ma-0">
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="负责人全称" clearable v-model="xsfzr.grqch"></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="负责人身份证号码" clearable v-model="xsfzr.zjhm"></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="负责人电话号码" clearable v-model="xsfzr.lxdh"></bit-input></v-col>
															</v-row>
														</v-card-text>
													</v-card>
												</div>	
											</div>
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
	name: 'xsfa',
	props: {
		data: {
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
	components: {addRess},
	data() {
		return {
			formRules,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			dwinfoData:{}
		};
	},
	watch: {},
	mounted() {
		this.data.jd_f.zhlist.forEach(val=>{
			val.xsqy = [{
				xsfs:'自销',
				dwqch:this.grInfo.dwinfo.dwqch,
				zjlb:this.grInfo.dwinfo.zjlb,
				zjhm:this.grInfo.dwinfo.zjhm,
				lxdh:this.grInfo.dwinfo.lxdh,
				dwlb:'销售企业',
				xsfzr:[{
					grlb:'销售负责人',
					grqch:this.grInfo.grqch,
					zjlb:this.grInfo.zjlb,
					zjhm:this.grInfo.zjhm,
					lxdh:this.grInfo.lxdh,
				}]
			},{
				xsfs:'代销',
				dwqch:'',
				zjlb:'',
				zjhm:'',
				dwlb:'销售企业',
				xsfzr:[{
					grlb:'销售负责人',
					grqch:'',
					zjlb:'',
					zjhm:''
				}]
			}];
		})
		console.log('组件获取的数据:',this.data)
		
	},
	methods: {
		reset() {
			this.$refs.form_xsfa.reset();
		},
		validate() {
			return this.$refs.form_xsfa.validate();
		},
		canEdit() {
			return true;
		},
		//获取单位详细信息
		async getDwInfo(callback) {
			await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
				this.dwinfoData = res ? res : {};
			});
			if (callback) {
				callback();
			}
		},
		//销售方式xsfsChangeFn
		xsfsChangeFn(e,xsqy){
			console.log('销售方式:',e,xsqy);
		},
		//销售企业添加
		xsqyAddFn(zh){
			zh.xsqy.unshift({
				xsfs:'自销',
				dwqch:this.grInfo.dwinfo.dwqch,
				zjlb:this.grInfo.dwinfo.zjlb,
				zjhm:this.grInfo.dwinfo.zjhm,
				lxdh:this.grInfo.dwinfo.lxdh,
				dwlb:'销售企业',
				xsfzr:[{
					grlb:'销售负责人',
					grqch:this.grInfo.grqch,
					zjlb:this.grInfo.zjlb,
					zjhm:this.grInfo.zjhm,
					lxdh:this.grInfo.lxdh,
				}]
			})
			this.$forceUpdate();
		},
		//销售企业删除
		xsqyDelddFn(xsqy,zh){
			xsqy.sfyx = '0';
			let delIndex = zh.xsqy.findIndex(val => val.sfyx && val.sfyx == '0');
			zh.xsqy.splice(delIndex, delIndex>-1?1:0);
			this.$forceUpdate();
		},
		//销售负责人添加
		xsfzrAddFn(xsqy){
			xsqy.xsfzr.unshift({
				grlb:'销售负责人',
				grqch:this.grInfo.grqch,
				zjlb:this.grInfo.zjlb,
				zjhm:this.grInfo.zjhm,
				lxdh:this.grInfo.lxdh,
			})
			this.$forceUpdate();
		},
		//销售负责人删除
		xsfzrDelFn(xsfzr,xsqy){
			xsfzr.sfyx = '0';
			let delIndex = xsqy.xsfzr.findIndex(val => val.sfyx && val.sfyx == '0');
			xsqy.xsfzr.splice(delIndex, delIndex>-1?1:0);
			this.$forceUpdate();
		},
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
