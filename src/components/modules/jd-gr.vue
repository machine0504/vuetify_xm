<template>
	<!-- 人 -->
	<div class="modules-div">
		<v-card flat>
		<div v-if="!notitle" class="bit-title">
			<bit-title :title="title">
				<template slot="btn" v-if="config.hdwzh=='首活动'&&editAble&&canAddQlr">
					<id-card-read-tl btnType=1 @read="idCardReadTlFn"></id-card-read-tl>
					<v-btn title="添加" class="add-btn" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
				</template>
			</bit-title>
		</div>
		<template v-if="grData.length == 0">
			<div class="modules-content"></div>
		</template>
		<template v-if="grData.length > 0">
			<div class="modules-content" v-for="(gr, index) in grData" :key="'index2_' + index">
				<v-card outlined v-if="gr.qllb == config.qllb">
					<v-btn title="移除" class="del-btn" depressed text color="error" v-if="config.hdwzh=='首活动'&&editAble&&canAddQlr" @click="delGrFn(gr)">
						<v-icon size="36">mdi-minus-circle</v-icon>
					</v-btn>
					<v-card-text class="pa-2 pb-3 pt-1" :style="{paddingTop:(config.hdwzh=='首活动'&&editAble&&canDelQlr && gr.grlb != '出让方' && gr.grlb != '抵押人' && gr.grlb != '出租方' && gr.grlb != '被限制方')?'40px !important':'8px'}">
						<v-row class="pa-0 ma-0">
							<!-- 权利人 -->
							<template  v-if="gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方'">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="config.hdczqllb.indexOf('抵押权')==-1">
									<template v-if="config.hdwzh=='首活动'&&editAble&&canDelQlr">
										<bit-select required auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" @change="grlbChangeFn($event, gr)" itemValue="dicKey" itemText="dicValue"></bit-select>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="角色" v-model="gr.grlb"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble&&canDelQlr">
										<bit-input required auto-grow label="全称" v-model="gr.grqch" :rules="formRules.NOEmpty"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble&&canDelQlr">
										<bit-select required auto-grow label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dicvalue" itemText="dickey" :rules="formRules.NOEmpty"></bit-select>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble&&canDelQlr">
										<bit-input required auto-grow label="证件号码" v-model="gr.zjhm" :rules="formRules.NOEmpty"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled required auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-input auto-grow label="微信号" v-model="gr.wxno"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled auto-grow label="微信号" v-model="gr.wxno"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-input auto-grow label="联系地址" v-model="gr.dz"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled auto-grow label="联系地址" v-model="gr.dz"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="gr.zjlb=='居民身份证'">
									<bit-select
										:disabled="!(config.hdwzh=='首活动'&&editAble)"
										auto-grow 
										label="交易者性质" 
										v-model="gr.jyzxz" 
										:items="tempSelectList.grxz" 
										itemValue="dickey" 
										itemText="dickey"
									></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="config.hdczqllb.indexOf('所有权')!=-1&&versionType.indexOf('延安')==-1">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-select auto-grow label="是否持证" v-model="gr.sfcz" :items="[{dickey:'是',dicvalue:'是'},{dickey:'否',dicvalue:'否'}]" itemValue="dickey" itemText="dicvalue"></bit-select>
									</template>
									<template v-else>
										<bit-input disabled auto-grow label="是否持证" v-model="gr.sfcz"></bit-input>
									</template>
								</v-col>
								<v-col v-if="isLYG.indexOf('连云港')!=-1&&config.hdczqllb.indexOf('所有权')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<span style="color:red;font-size:16px;">家庭住房套次：</span>
												<v-radio-group v-model="gr.jtzfts" row  :rules="formRules.NOEmpty" required>
													<v-radio label="一套" value="1"></v-radio>
													<v-radio label="两套" value="2"></v-radio>
													<v-radio label="三套及以上" value="3"></v-radio>
												</v-radio-group>
									</template>
									<template v-else>
										<bit-input required disabled auto-grow label="家庭住房套次" v-model="gr.jtzfts"></bit-input>
									</template>
								</v-col>
							</template>
							<!-- 代理人 -->
							<template v-if="gr.grlb.indexOf('代理')!=-1">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="config.hdczqllb.indexOf('抵押权')==-1">
									<template v-if="config.hdwzh=='首活动'&&editAble&&canDelQlr">
										<bit-select required auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" @change="grlbChangeFn($event, gr)" itemValue="dicKey" itemText="dicValue"></bit-select>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="角色" v-model="gr.grlb"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled required auto-grow label="代理人全称" v-model="gr.grqch"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled required auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-input auto-grow label="微信号" v-model="gr.wxno"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled auto-grow label="微信号" v-model="gr.wxno"></bit-input>
									</template>
								</v-col>
							</template>
						</v-row>
					</v-card-text>
				</v-card>
			</div>
		</template>
		</v-card>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'jd-gr',
	props: {
		config: {
			type: Object,
			default: () => {
				return {};
			}
		},
		data: {
			type: Array,
			default: () => {
				return [];
			}
		},
		title: {
			type: String,
			default: ''
		},
		jtinfo: {
			type: Number,
			default: 1
		},
		editAble:{
			type:Boolean,
			default:true
		},
		canAddQlr:{
			type:Boolean,
			default:true
		},
		canDelQlr:{
			type:Boolean,
			default:true
		},
		notitle:{
			type:Boolean,
			default:false
		}
	},
	components: {
		idCardReadTl:()=>import('@/components/idCardReadTl/idCardReadTl')
	},
	data() {
		return {
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			formRules,
			grData: [],
			grlbOpts: [],
			isshow: true,
			editable:true,
			isLYG:null,
		};
	},
	async created() {
		this.isLYG=window.baseConfig.versionType;
		this.grData = this.data;
		await this.getGrlbDicFn(this.config);
		if(this.config.hdwzh!='首活动'){
			this.editable = false;
		}
	},
	watch: {
		data(nVal, oVal) {
			this.grData = nVal;
		}
	},
	methods: {
		//读卡器
		async idCardReadTlFn(res){
			await this.$loading.show();
			let rObj = {
				qllb: this.config.qllb,
				grlb: '',
				grqch: res.partyName,
				zjlb: '居民身份证',
				zjhm: res.certNumber,
				lxdh: '',
				hj: '',
				wxno: '',
				dz: res.certAddress,
				mz: res.nation,
				gj: '',
				sshy: '',
				fzjg: res.certOrg,
				sfyx: '1'
			};
			this.grData.unshift(rObj);
			await this.$loading.hide();
		},
		//获取getGrlbDic
		async getGrlbDicFn(data) {
			data.sfyd = '将登';
			await this.$api.getGrlbDic(data).then(res => {
				this.grlbOpts = res;
			});
		},
		//添加人
		async addGrFn() {
			await this.$loading.show();
			let rObj = {
				qllb: this.config.qllb,
				grlb: '',
				grqch: '',
				zjlb: '居民身份证',
				zjhm: '',
				lxdh: '',
				hj: '',
				wxno: '',
				dz: '',
				mz: '',
				gj: '',
				sshy: '',
				fzjg: '',
				sfyx: '1'
			};
			this.grData.unshift(rObj);
			await this.$loading.hide();
		},
		//删除人
		async delGrFn(gr) {
			await this.$loading.show();
			gr.sfyx = '0';
			this.grData.splice(this.grData.findIndex(val => val.sfyx && val.sfyx === '0'), 1);
			await this.$loading.hide();
		},
		//权力改变
		async grlbChangeFn(e, gr) {
			gr.qllb = this.config.qllb;
			gr.grlb = e;
		}
	}
};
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
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn {
	position: absolute;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
