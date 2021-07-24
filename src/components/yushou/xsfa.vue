<template>
	<v-form ref="form_xsfa" lazy-validation>
		<!-- 业务 -->
		<div class="modules-div">
			<v-card flat>
				<div class="bit-title"><bit-title title="业务"></bit-title></div>
				<v-card outlined>
					<v-card-text class="pa-2 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号1" :value="ywbh"></bit-input></v-col>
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
				<div v-for="(jsxm, index) in jsxmData" :key="'index11_' + index">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<add-ress :edit="true" :area="{ sheng: jsxm.sheng, shi: jsxm.shi, qx: jsxm.qx }" @areaChange="areaChangeFn"></add-ress>
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</v-card>
		</div>

		<div class="modules-div">
			<div v-for="(xsjh, index) in zhlist" :key="'indexXsjg_' + index">
				<v-card flat>
					<div class="bit-title"><bit-title :title="`项目-幢-销售计划` + (+index + 1)"></bit-title></div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled v-model="xsjh.lh" auto-grow clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled v-model="xsjh.zl" auto-grow clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘地点" v-model="xsjh.kpdd" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="取得预售许可后几天内（不大于10天）" v-model="xsjh.kprq" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="选房方式" v-model="xsjh.xffs" :items="$selectList.xffs" item-text="dickey" item-value="dickey"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select
										label="销售方式"
										v-model="xsjh.xsfs"
										@change="xsfsChangeFn($event, xsjh.xsfs, index)"
										:items="$selectList.xsfs"
										item-text="dickey"
										item-value="dickey"
									></bit-select>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
					<div v-if="xsjh.xsfs == '自销'">
						<v-card outlined v-for="(zx_dw, indexzxdw) in xszhlist[index].zxdw" :key="'indexzx_dw' + indexzxdw">
							<bit-title title="自销企业"></bit-title>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业全称" v-model="zx_dw.dwqch" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业信用代码" v-model="zx_dw.zjhm" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业地址" v-model="zx_dw.lx.lxxxdz" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业电话号码" v-model="zx_dw.lx.yddhhm" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表全称" v-model="zx_dw.zxfr_gr.grqch" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表身份证号码" v-model="zx_dw.zxfr_gr.zjhm" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表电话号码" v-model="zx_dw.zxfr_gr.lx.yddhhm" clearable></bit-input></v-col>
								</v-row>
								<div v-for="(xs_fzr, indexzxfzr) in zx_dw.zxfzr_gr" :key="'indexX_' + indexzxfzr">
									<bit-title :title="`自销企业负责人` + (+indexzxfzr + 1)"></bit-title>
									<v-card-actions>
										<v-spacer></v-spacer>
										<v-btn class="add-btn" depressed text color="primary" @click="addNew(1, index, indexzxdw, indexzxfzr)"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
										<v-btn class="del-btn" v-if="indexzxfzr > 0" depressed text color="error" @click="delFn(1, index, indexzxdw, indexzxfzr)">
											<v-icon size="36">mdi-minus-circle</v-icon>
										</v-btn>
									</v-card-actions>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业销售负责人全称" v-model="xs_fzr.grqch" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业销售负责人身份证号码" v-model="xs_fzr.zjhm" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业销售负责人电话号码" v-model="xs_fzr.lx.yddhhm" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="xs_fzr.grxh"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</div>
							</v-card-text>
						</v-card>
					</div>
					<div style="margin-top: 10px;" v-if="xsjh.xsfs == '代销'">
						<v-card outlined v-for="(dx_dw, indexdxdw) in xszhlist[index].dxdw" :key="'indexdx_dw' + indexdxdw" style="margin-top: 20px;">
							<bit-title :title="`代销企业` + (+indexdxdw + 1)"></bit-title>
							<v-card-actions>
								<v-spacer></v-spacer>
								<v-btn class="add-btn" depressed text color="primary" @click="addNew(2, index, indexdxdw, 0)"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
								<v-btn class="del-btn" v-if="indexdxdw > 0" depressed text color="error" @click="delFn(2, index, indexdxdw, 0)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							</v-card-actions>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销企业全称" v-model="dx_dw.dwqch" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销企业信用代码" v-model="dx_dw.zjhm" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销企业地址" v-model="dx_dw.lx.lxxxdz" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销企业电话号码" v-model="dx_dw.lx.yddhhm" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销企业法人代表全称" v-model="dx_dw.dxfr_gr.grqch" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销企业法人代表身份证号码" v-model="dx_dw.dxfr_gr.zjhm" clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="代销企业法人代表电话号码" v-model="dx_dw.dxfr_gr.lx.yddhhm" clearable></bit-input>
									</v-col>
								</v-row>
								<div v-for="(dx_fzr, indexdxfzr) in dx_dw.dxfzr_gr" :key="'indexG_' + indexdxfzr">
									<bit-title :title="`代销企业负责人` + (+indexdxfzr + 1)"></bit-title>
									<v-card-actions>
										<v-spacer></v-spacer>
										<v-btn class="add-btn" depressed text color="primary" @click="addNew(3, index, indexdxdw, indexdxfzr)"><v-icon size="28">mdi-plus-circle</v-icon></v-btn>
										<v-btn class="del-btn" v-if="indexdxfzr > 0" depressed text color="error" @click="delFn(3, index, indexdxdw, indexdxfzr)">
											<v-icon size="28">mdi-minus-circle</v-icon>
										</v-btn>
									</v-card-actions>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销负责人全称" v-model="dx_fzr.grqch" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销负责人身份证号码" v-model="dx_fzr.zjhm" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销负责人电话号码" v-model="dx_fzr.lx.yddhhm" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="dx_fzr.grxh"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</div>
							</v-card-text>
						</v-card>
					</div>
				</v-card>
			</div>
		</div>
	</v-form>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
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
	components: {},
	data() {
		return {
			formRules,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo'))
		};
	},
	watch: {},
	mounted() {},
	methods: {
		reset() {
			this.$refs.form_xsfa.reset();
		},
		validate() {
			return this.$refs.form_xsfa.validate();
		},
		canEdit() {
			return true;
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
