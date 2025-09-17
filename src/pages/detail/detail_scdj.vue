<template>
	<div class="page-zjjg" ref="pageZjjg" v-if="!isLoad">
		<v-tabs v-model="tab" class="bit-tabs" :class="{ vertical: $bit.deviceType == 'PC' }" dark center-active
			:centered="false" :vertical="$bit.deviceType == 'PC' ? true : false"
			:grow="$bit.deviceType == 'PC' ? false : true" :prev-icon="undefined" :next-icon="undefined"
			v-if="!qianZiScan">
			<!-- 业务 -->
			<template>
				<v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
					<span>业务</span>
					<span class="bit-hidden">{{ initTabFn(`tab_hd_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_hd_1" key="index_hd_1">
					<div v-if="versionType.indexOf('铜陵') < 0" class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务名称"
													v-model="ywdy.hddy.sjywmc"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled
													auto-grow label="业务编号" v-model="ywData.hd.ywbh"></bit-input></v-col>
											<v-col v-if="ywdy.hddy.llywmc.indexOf('注销') != -1" class="pa-0 px-2"
												cols="12" sm="12" md="6" lg="4">
												<bit-input required :disabled="!canEditFn('zxyy')" auto-grow
													label="注销原因" v-model="ywData.hd.zxyy"
													:rules="formRules.NOEmpty"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
					<hd2 v-else notitle ref="form_hd_1" :data="ywData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData">
					</hd2>
				</v-tab-item>
			</template>
			<!-- 单位和个人 -->
			<template>
				<v-tab href="#tab_gr_1" key="tab_gr_1" title="权利人">
					<span>权利人</span>
					<span class="bit-hidden">{{ initTabFn(`tab_gr_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_gr_1" key="tab_gr_1">
					<div class="modules-div">
						<div class="bit-title" v-if="isStaff">
							<bit-title title="添加代理人">
								<template slot="btn">
									<v-btn title="添加" class="add-btn px-0" depressed text color="primary"
										@click="addGrFn">
										<v-icon size="36">mdi-plus-circle</v-icon>
									</v-btn>
								</template>
							</bit-title>
						</div>
						<v-form ref="tab_gr_1" lazy-validation>
							<template v-for="(gr, index) in ywData.jd_gr">
								<!-- 开发企业 -->
								<div v-if="gr.qllb === ywdy.hddy.hdczqllb" :key="index">
									<div class="bit-title"><bit-title title="权利人"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input disabled auto-grow label="名称"
															v-model="gr.dwqch"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input disabled label="证件号码" v-model="gr.zjhm"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input disabled auto-grow label="联系地址"
															v-model="gr.dz"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input disabled auto-grow label="联系电话"
															v-model="gr.lxdh"></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<!-- 法定代表人 -->
									<template v-for="(fd, index2) in gr.grxx">
										<div class="modules-content mt-2" :key="index2 + '3'"
											v-if="fd.grlb === '法定代表人' && $route.query.ywxh != '81055'">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input disabled auto-grow label="法定代表人全称"
																v-model="fd.grqch"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input disabled auto-grow label="法定代表人身份证号码"
																v-model="fd.zjhm"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input disabled auto-grow label="法定代表人电话"
																v-model="fd.lxdh"></bit-input>
														</v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
									<!-- 代理人 -->
									<template v-for="(dl, index1) in gr.grxx">
										<div class="modules-content mt-2" :key="index1" v-if="dl.grlb === '法定代理人'">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input disabled auto-grow label="代理人全称"
																v-model="dl.grqch"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input disabled auto-grow label="代理人身份证号码"
																v-model="dl.zjhm"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input disabled auto-grow label="代理人电话"
																v-model="dl.lxdh"></bit-input>
														</v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
								</div>
								<!-- 个人 -->
								<div v-else :key="index">
									<!-- <div class="bit-title"><bit-title title="权利人"></bit-title></div> -->
									<div class="modules-content">
										<!-- 个人 -->
										<template v-for="(fd, index2) in gr.grxx">
											<div class="modules-content mt-2" :key="index2 + '4'"
												v-if="fd.grlb === '出让方'">
												<v-card outlined>
													<v-card-text class="pa-1 pb-3 pt-1">
														<v-row class="pa-0 ma-0">
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input disabled auto-grow label="名称"
																	v-model="fd.grqch"></bit-input>
															</v-col>
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input disabled auto-grow label="证件号码"
																	v-model="fd.zjhm"></bit-input>
															</v-col>
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input disabled auto-grow label="联系电话"
																	v-model="fd.lxdh"></bit-input>
															</v-col>
															<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input disabled auto-grow label="联系地址"
																	v-model="fd.dz"></bit-input>
															</v-col>
														</v-row>
													</v-card-text>
												</v-card>
											</div>
										</template>
									</div>
								</div>
							</template>
							<template v-for="(gr, index) in ywData.zjr">
								<!-- 个人 -->
								<div :key="index + 'zjr'">
									<div class="bit-title"><bit-title title="代理人"></bit-title></div>
									<div class="modules-content">
										<!-- 个人 -->
										<div class="modules-content mt-2">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<div class="bit-title" v-if="isStaff">
														<bit-title title="签名">
															<template slot="btn">
																<v-btn title="签名" class="tool-btn" depressed
																	color="primary" @click="signature(gr)">签名</v-btn>
																<v-btn title="移除" style="margin-left: 5px;"
																	class="tool-btn" depressed color="error"
																	@click="delGrzjr(gr, index)">删除</v-btn>
															</template>
														</bit-title>
													</div>
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditFn('zjr')" required
																:rules="canEditFn() ? formRules.NOEmpty : []" auto-grow
																label="名称" v-model="gr.grqch"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditFn('zjr')" required
																:rules="canEditFn() ? formRules.NOEmpty : []" auto-grow
																label="证件号码" v-model="gr.zjhm"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditFn('zjr')" required
																:rules="canEditFn() ? formRules.NOEmpty : []" auto-grow
																label="联系电话" v-model="gr.lxdh"></bit-input>
														</v-col>
														<!-- <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditFn('zjr')" required :rules="canEditFn()?formRules.NOEmpty:[]" auto-grow label="联系地址" v-model="gr.dz"></bit-input>
														</v-col> -->
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</div>
								</div>
							</template>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 项目 -->
			<template>
				<v-tab href="#tab_xm_1" key="tab_xm_1" title="项目">
					<span>项目</span>
					<span class="bit-hidden">{{ initTabFn(`tab_xm_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_xm_1" key="tab_xm_1">
					<div class="modules-div">
						<v-form ref="form_xm_1" lazy-validation>
							<template v-if="this.ywdy.hddy.sjywmc == '国有建设用地使用权首次登记'">
								<!-- 项目数据 -->
								<div class="modules-content">
									<div class="bit-title"><bit-title title="基本信息"></bit-title></div>
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" :required="canEditFn()"
														auto-grow label="坐落" v-model="ywData.jd_f.zl"
														:rules="canEditFn() ? formRules.NOEmpty : []"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" :required="canEditFn()"
														auto-grow label="宗地代码" v-model="ywData.jd_f.zddm"
														:rules="canEditFn() ? formRules.NOEmpty : []"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" :required="canEditFn()"
														auto-grow label="幢登记单元代码" v-model="ywData.jd_f.zddjdydm"
														:rules="canEditFn() ? formRules.NOEmpty : []"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" :required="canEditFn()"
														auto-grow label="土地用途" v-model="ywData.jd_f.tdyt"
														:rules="canEditFn() ? formRules.NOEmpty : []"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" :required="canEditFn()"
														auto-grow label="权力类型" v-model="ywData.jd_f.qllx"
														:rules="canEditFn() ? formRules.NOEmpty : []"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" :required="canEditFn()"
														auto-grow label="土地面积" v-model="ywData.jd_f.zdmj"
														:rules="canEditFn() ? formRules.NOEmpty : []"
														suffix="㎡"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date :disabled="!canEditFn()" :required="canEditFn()" auto-grow
														date label="土地使用权利起始时间" v-model="ywData.jd_f.qsrq"
														:today="false" :rules="formRules.NOEmpty"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date :disabled="!canEditFn()" :required="canEditFn()" auto-grow
														date label="土地使用权利结束时间" v-model="ywData.jd_f.zzrq"
														:today="false" :rules="formRules.NOEmpty"></bit-date>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</template>
							<template v-else>
								<!-- 项目数据 -->
								<div class="modules-content">
									<div class="bit-title"><bit-title title="基本信息"></bit-title></div>
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<add-ress default :edit="canEditFn()"
												:area="{ sheng: ywData.jd_f.sheng, shi: ywData.jd_f.shi, qx: ywData.jd_f.qx }"
												@areaChange="areaChangeFn"></add-ress>
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" :required="canEditFn()"
														auto-grow label="项目名称" v-model="ywData.jd_f.xmmc"
														:rules="canEditFn() ? formRules.NOEmpty : []"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn()" :required="canEditFn()"
														auto-grow label="项目坐落" v-model="ywData.jd_f.xmzl"
														:rules="canEditFn() ? formRules.NOEmpty : []"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<!-- 幢数据 -->
								<div class="bit-title"><bit-title title="楼盘信息"></bit-title></div>
								<template v-for="(zh, index) in ywData.jd_f.zhlist">
									<div class="modules-content mt-2" :key="index">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input
															disabled auto-grow label="幢号"
															v-model="zh.lh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input
															disabled auto-grow label="幢坐落"
															v-model="zh.zl"></bit-input></v-col>
													<!-- 户数据 楼盘表 -->
													<template>
														<div class="modules-content ma-1">
															<div class="bit-title">
																<bit-title title="楼盘表:">
																	<template slot="btn">
																		<span v-if="!zh.lpbShow" class="lpb-show-span"
																			title="点击展开"
																			@click="zh.lpbShow = true">点击展开<v-icon
																				color="#f0ad4e">mdi-chevron-down</v-icon></span>
																		<span v-else class="lpb-show-span" title="点击收起"
																			@click="zh.lpbShow = false">点击收起<v-icon
																				color="#f0ad4e">mdi-chevron-up</v-icon></span>
																	</template>
																</bit-title>
															</div>
															<div
																:style="{ height: zh.lpbShow ? '' : '0 !important', overflow: zh.lpbShow ? '' : 'hidden', opacity: zh.lpbShow ? '1' : '0' }">
																<v-card v-if="zh.lpbShow" outlined>
																	<v-card-text class="pa-1 pb-3 pt-1">
																		<v-row class="pa-0 ma-0">
																			<lpb :multipleChoice="false" :zl="zh.zl"
																				:jgfs="ywData.hd.jgfs"
																				:data="$bit.housesGroupFn(zh.hlist)"
																				:hddy="ywdy.hddy" ref="lpb"></lpb>
																		</v-row>
																	</v-card-text>
																</v-card>
															</div>
														</div>
													</template>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</template>
							</template>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 土地出让金 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="ywdy.hddy.sjywmc.indexOf('国有建设用地使用权首次登记') != -1 && versionType.indexOf('铜陵') != -1">
					<template>
						<v-tab :href="`#tab_crj_0`" :key="'index_crj0'">
							<span>土地出让金</span>
							<span class="bit-hidden">{{ initTabFn(`tab_crj_0`) }}</span>
						</v-tab>
						<v-tab-item :value="`tab_crj_0`" :key="'tab_crj_0'">
							<crj notitle :ref="`tab_crj_0`" title="土地出让金" :data="ywData" :ywdy="ywdy" :ywbh="ywbh"
								:confirm="confirmData"></crj>
						</v-tab-item>
					</template>
				</template>
			</template>
			<!-- 合同维护 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template>
					<template v-for="(ht, index) in htwh">
						<v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
							<span>{{ ht.mc }}</span>
							<span class="bit-hidden">{{ initTabFn(`tab_htwh_${index}`) }}</span>
						</v-tab>
						<v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
						</v-tab-item>
					</template>
				</template>
			</template>

			<!-- 合同预览 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template>
					<template v-for="(ht, index) in htyl">
						<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
							<span>{{ ht.mc }}</span>
							<span class="bit-hidden">{{ initTabFn(`tab_htyl_${index}`) }}</span>
						</v-tab>
						<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htyl>
							</template>
						</v-tab-item>
					</template>
				</template>
			</template>

			<!-- 附件 -->
			<template>
				<v-tab href="#tab_fj_1" key="tab_fj_1" title="附件">
					<span>附件</span>
					<span class="bit-hidden">{{ initTabFn(`tab_fj_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
					<up-load :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh"
						:uploadAble="ywdy.hddy.hdwzh == '首活动' && ywData.hd.hdwzh == '首活动'"></up-load>
				</v-tab-item>
			</template>
		</v-tabs>

		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
		<scan :ywbh="$route.query.ywbh" :ywxh="$route.query.ywxh" v-if="qianZiScan" @closeSan="close" :grType="grType"
			:signType="signType" :confirm="confirmData"></scan>
	</div>
</template>

<script>
import addRess from '@/components/address/index.vue';
import lpb from '@/components/modules/lpb.vue';
import hd2 from '@/components/modules/hd2.vue';
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import scan from '@/components/modules/scan.vue';
import crj from '@/components/modules/crj.vue';
import FamilyMembersStaff from '@/components/modules/familyMembersStaff.vue';
import { updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	components: { btn, lpb, addRess, upLoad, hd2, htcol, htwh, htyl, scan, crj },
	data() {
		return {
			nameExit,
			formRules,
			isLoad: true,
			tabArr: [],
			tab: '',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			qianZiScan: false,
			btnType: {},
			isStaff: false,
			pageConfig: null,
			ywxh: '',
			hddy: {},
			ywbh: '',
			ywData: {
				hd: {},
				jd_gr: [],
				jd_f: {}
			},
			fr: {
				grlb: "法定代表人",
				lx: {}
			},
			dlr: {
				grlb: "法定代理人",
				lx: {}
			},
			htwh: [],
			htyl: [],
			zjlbData: [],
			type: null,
			dwinfoData: {},
			confirmDataResItems: [],
			confirmData: {},
			ht: [],
			grType: {},
			signType: null,
			externalDevices: null,
		};
	},
	async mounted() {
		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			if (this.grInfo.dwinfo.dwlb.indexOf('住建') >= 0 || this.grInfo.dwinfo.dwlb.indexOf('资规') >= 0) {
				this.isStaff = true
			}
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			if (this.$route.query.type) {
				this.type = this.$route.query.type;
			}
			this.initHT()
			await this.init();
		} else {
			await this.$confirm('参数错误!', [
				{
					text: '知道了'
				}
			]);
		}
	},
	methods: {
		close(data) {
			this.qianZiScan = data;
			this.init();
		},
		//初始化tab
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		initHT() {
			this.$loading.show()
			return new Promise((resolve, reject) => {
				this.$api.queryhtpage({ ywbh: `${this.ywbh}` }).then(res => {
					this.ht = res.htyl
					this.$loading.hide()
					resolve()
				})
			})

		},
		//初始化
		async init() {
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.isLoad = true;
			this.btnType = {}
			await this.getYwdyFn(async () => {
				await this.getDwInfo(async () => {
					await this.getDetailDataFn(async () => {
						if (this.ywdy.hddy.sjywmc == '国有建设用地使用权首次登记') {
							// await this.xzqhByBdcdyh(async () => {
							await this.getPageConfigFn(async () => {
								await this.getHtFn(async () => {
									await this.getZjlbFn(async () => {
										this.getRightHolderConfirmData(() => {
											if (this.grInfo.dqdwlb.indexOf('资规') != -1 || this.grInfo.dqdwlb.indexOf('住建') != -1) {
												this.btnTypeFn();
											} else {
												this.btnTypeFn();
												this.addGrFn()
											}
										})

									});
								});
							});
							// });
						} else {
							await this.xzqhByBdcdyh(async () => {
								await this.getPageConfigFn(async () => {
									await this.getHtFn(async () => {
										await this.getZjlbFn(async () => {
											this.getRightHolderConfirmData(() => {
												this.btnTypeFn();
											})

										});
									});
								});
							});
						}
					});

				});
			});
		},
		getRightHolderConfirmData(callback) {
			if (this.ywbh) {
				this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
					this.confirmDataResItems = res.items;
					this.confirmData = this.$bit.confirmDataFn(res, this.ywData, this.ywdy.hddy);
					if (callback) {
						callback();
					}
				}).catch(async err => {
					this.$loading.hide();
				});
			} else {
				this.$confirm('缺少业务编号', [
					{
						text: '知道了'
					}
				]);
			}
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

		//不动产单元号查询省/市/区县
		async xzqhByBdcdyh(callback) {
			if (this.ywData.jd_f.qx && this.ywData.jd_f.qx.length == 6) {
				this.ywData.jd_f.sheng = this.ywData.jd_f.qx.substring(0, 2) + '0000';
				this.ywData.jd_f.shi = this.ywData.jd_f.qx.substring(0, 4) + '00';
				this.ywData.jd_f.qx = this.ywData.jd_f.qx.substring(0, 6) + '';
			}
			await this.$api.xzqhByBdcdyh({ bdcdyh: this.ywData.jd_f.zhlist[0].hlist[0].hdjdydm }).then(res => {
				if (this.ywData.jd_f.qx && this.ywData.jd_f.qx.length == 6) {
					this.ywData.jd_f.sheng = this.ywData.jd_f.qx.substring(0, 2) + '0000';
					this.ywData.jd_f.shi = this.ywData.jd_f.qx.substring(0, 4) + '00';
					this.ywData.jd_f.qx = this.ywData.jd_f.qx.substring(0, 6) + '';
				} else {
					this.ywData.jd_f.sheng = res.sh1dm ? res.sh1dm : '';
					this.ywData.jd_f.shi = res.sh2dm ? res.sh2dm : '';
					this.ywData.jd_f.qx = res.qxdm ? res.qxdm : '';
				}
				if (callback) {
					callback();
				}
			}).catch(err => {
				if (callback) {
					callback();
				}
			});
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if (callback) {
					callback();
				}
			});
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback, ywxlxh) {
			if (!ywxlxh) {
				ywxlxh = this.ywdy.ywxl[0].ywdyxh;
			}
			await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, ywxlxh).then(async res => {
				if (res.sort.length > 0) {
					this.pageConfig = res;
					this.configName = this.$bit.returnConfigNameFn(this.pageConfig, this.ywdy.hddy);
					if (callback) {
						callback();
					}
				} else {
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [
						{
							text: '知道了'
						}
					]);
				}
			});
		},
		//获取业务详情
		async getDetailDataFn(callback) {
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res => {
				res.jd_f.zhlist.forEach(zh => {
					zh.lpbShow = false;
				})
				this.ywData = res;
				if (this.ywdy.hddy.sjywmc == '国有建设用地使用权首次登记') {
					await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res1 => {
						console.log(66666666666, res1)
						this.ywData = res1;
						this.qypx()
					})
				} else {
					this.qypx()
				}
			});
			if (callback) {
				callback();
			}
		},

		//根据ywbh获取合同
		async getHtFn(callback) {
			this.htwh = [];
			this.htyl = [];
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
			if (this.$bit.isYDFn(this.ywData, this.ywdy.hddy) == '是') {
				ydjd += '已登';
			}
			if (this.$bit.isJDFn(this.ywData, this.ywdy.hddy) == '是') {
				ydjd += '将登';
			}
			let sfkbj = this.canEditFn() ? 1 : 0;
			await this.$api
				.queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb, ydjd, sfkbj })
				.then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : [];
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : [];
					}
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		async saveHtcol() {
			try {
				if (this.$refs['tab_htwh_0']) {
					this.$refs['tab_htwh_0'][0].saveHtNolog();
				}
			} catch (err) { }
		},

		//获取资料上传列表
		async getZjlbFn(callback) {
			this.zjlbData = [];
			await this.$api
				.getZjList({ ywbh: `${this.ywbh}` })
				.then(async res => {
					this.zjlbData = res.total;
					if (callback) {
						callback();
					} else {
						await this.$loading.hide();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},

		//按钮判断
		btnTypeFn() {
			console.log('业务数据:', this.ywData);
			if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
				this.btnType = {
					tip: '请确认以上信息,如实无误!',
					btns: [
						{
							str: `保存`,
							color: '#FF9652',
							fn: async () => {
								this.$loading.show()
								this.saveDataFn(async () => {
									this.getDetailDataFn(() => {
										this.$loading.hide();
										this.$confirm('保存成功', [{ text: '知道了', onPress: async () => { } }])
									})

								});
							}
						},
						{
							str: `提交管理部门`,
							color: '#FF9652',
							fn: async () => {
								if (this.formValidateFn()) {
									this.$loading.show();
									if (this.isStaff) {
										await this.$api.saveData(this.ywData).then(async res1 => {
											//更新輸出
											await updateWdTb(this.ywbh);
											await this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res => {
												await this.$loading.hide();
												await this.$confirm('提交成功!', [
													{
														text: '知道了',
														onPress: async () => {
															await this.$bit.router.replace('/list_history');
														}
													}
												]);
											});
										});
										return false
									}
									if (this.$bit.deviceType == 'PC' && !this.isXingTai) {
										this.$loading.hide()
										this.qianZiScan = true
										this.signType = 1
									} else {
										await this.$api.saveData(this.ywData)
										//更新輸出
										await updateWdTb(this.ywbh);
										await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
											await this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res => {
												this.$loading.hide();
												this.$confirm('提交成功!', [
													{
														text: '知道了',
														onPress: async () => {
															await this.$bit.router.replace('/list_history');
														}
													}
												]);
											});
										})


									}
								}
							}
						}
					]
				};
			}
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(() => {
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
				this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight + 60}px)`;
				this.loadOnceFn();
			}, 0);
			this.$loading.hide();
		},
		//数据保存
		async saveDataFn(callback) {
			await this.$loading.show();
			//数据处理
			let saveDataObj = JSON.parse(JSON.stringify(this.ywData));
			console.log(saveDataObj);
			await this.$api.saveData(saveDataObj).then(async res => {
				if (callback) {
					callback();
				}
			});
		},
		//验证
		formValidateFn(validate) {
			if (!this.$refs.form_hd_1.validate()) {
				this.tab = 'tab_hd_1';
			}
			if (!this.$refs.form_xm_1.validate()) {
				this.tab = 'tab_xm_1';
			}
			if (!this.$refs.tab_gr_1.validate()) {
				this.tab = 'tab_gr_1';
			}
			return this.$refs.form_hd_1.validate() && this.$refs.form_xm_1.validate() && this.$refs.tab_gr_1.validate();
		},
		//是否可编辑
		canEditFn(zd) {
			if (zd == 'zjr') {
				if (this.isStaff) {
					return true
				} else {
					return false
				}
			}
			if (this.ywdy.hddy.llywmc.indexOf('注销') != -1) {
				if (zd && zd == 'zxyy') {
					if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
						console.log(111111)
						return true;
					} else {
						return false;
					}
				} else {
					return false;
				}

			} else if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
				return true;
			} else {
				return false;
			}

		},
		//初始化先加载一次
		async loadOnceFn() {
			if (this.tabArr.length > 0) {
				await this.$loading.show();
				let count = 1;
				this.hiddenLoadFn(true);
				let timer = setInterval(async () => {
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count - 1]}`;
					if (count == this.tabArr.length) {
						this.tab = `${this.tabArr[0]}`;
					}
					if (count > this.tabArr.length + 2) {
						clearInterval(timer);
						this.hiddenLoadFn(false);
						await this.$loading.hide();
					}
				}, 150);
			} else {
				this.hiddenLoadFn(false);
			}
		},
		//区域联动
		areaChangeFn(data) {
			this.ywData.jd_f.sheng = data.sheng;
			this.ywData.jd_f.shi = data.shi;
			this.ywData.jd_f.qx = data.qx;
		},


		//grxx去重
		qypx() {
			this.ywData.jd_gr.forEach(item => {
				let uniqueGrxx = [];
				let legalRepresentativeAdded = false;

				item.grxx.forEach(person => {
					if (person.grlb === '法定代表人') {
						if (!legalRepresentativeAdded) {
							uniqueGrxx.push(person);
							legalRepresentativeAdded = true;
						}
					} else {
						uniqueGrxx.push(person);
					}
				});

				item.grxx = uniqueGrxx;
			});
		},
		//已登 只能添加代理人
		addGrFn() {
			//代理人要放到zjr分组
			if (this.ywdy.hddy.sjywmc == '国有建设用地使用权首次登记') {
				//需要剔除重复数据
				if (this.ywData.zjr&&this.ywData.zjr.length > 0) {
					let isaddPush = true
					this.ywData.zjr.map(v => {
						if (v.zjhm == this.grInfo.zjhm) {
							isaddPush = false
							return
						}
					})
					if (isaddPush) {
						if (this.isStaff) {
							this.ywData.zjr.push({
								dwlb: '',
								dwqch: '',
								dwxh: '',
								grqch: '',
								grxh: '',
								zjhm: '',
								zjlb: '居民身份证',
								zjrlb: '将登代理人',
								qllb: this.ywdy.hddy.hdczqllb,
								grlb: '将登代理人',
								js: '将登代理人',
								lxdh: '',
								wxno: '',
								sfyx: '1'
							})
						} else {
							this.ywData.zjr.push({
								dwlb: '',
								dwqch: '',
								dwxh: '',
								grqch: this.grInfo.grqch,
								grxh: '',
								zjhm: this.grInfo.zjhm,
								zjlb: '居民身份证',
								zjrlb: '将登代理人',
								qllb: this.ywdy.hddy.hdczqllb,
								grlb: '将登代理人',
								js: '将登代理人',
								lxdh: this.grInfo.lxdh,
								wxno: '',
								sfyx: '1'
							})
						}
					}
				} else {
					if (this.isStaff) {
						this.ywData.zjr.push({
							dwlb: '',
							dwqch: '',
							dwxh: '',
							grqch: '',
							grxh: '',
							zjhm: '',
							zjlb: '居民身份证',
							zjrlb: '将登代理人',
							qllb: this.ywdy.hddy.hdczqllb,
							grlb: '将登代理人',
							js: '将登代理人',
							lxdh: '',
							wxno: '',
							sfyx: '1'
						})
					} else {
						this.ywData.zjr.push({
							dwlb: '',
							dwqch: '',
							dwxh: '',
							grqch: this.grInfo.grqch,
							grxh: '',
							zjhm: this.grInfo.zjhm,
							zjlb: '居民身份证',
							zjrlb: '将登代理人',
							qllb: this.ywdy.hddy.hdczqllb,
							grlb: '将登代理人',
							js: '将登代理人',
							lxdh: this.grInfo.lxdh,
							wxno: '',
							sfyx: '1'
						})
					}
				}
			} else {
				this.ywData.zjr.push({
					dwlb: '',
					dwqch: '',
					dwxh: '',
					grqch: '',
					grxh: '',
					zjhm: '',
					zjlb: '居民身份证',
					zjrlb: '将登代理人',
					qllb: this.ywdy.hddy.hdczqllb,
					grlb: '将登代理人',
					js: '将登代理人',
					lxdh: '',
					wxno: '',
					sfyx: '1'
				})
			}
		},

		delGrzjr(gr, index) {
			this.ywData.zjr.splice(index, 1);
		},

		//下面是签名方法
		//外设签名(先实名在签名)
		signature(gr) {
			if (this.ywData.ywbh) {
				//北海 延安线下不进行身份证固化
				//20210616 张老师指示铜陵线下不进行人证固化
				if (this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('铜陵') != -1) {
					let params = {
						gr: {
							grqch: gr.grqch,
							zjhm: gr.zjhm,
							zjlb: gr.zjlb,
						},
						name: "signbitKycFn", //signature 只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
						uuid: this.$bit.uuid(),
					};
					if (this.$root.$children[0].$refs.externalDevices) {
						this.externalDevices = this.$root.$children[0].$refs.externalDevices;
						this.externalDevices.signature(params).then(async (res1) => {
							this.$loading.show();
							let arr = [
								{
									zjmc: "电子签名",
									czzt: gr.grqch,
									czztdm: gr.zjhm,
									suffix: "png",
									imgdata: res1.value.img,
								},
							];
							if (params.name == "signbitKycFn") {
								arr.unshift({
									zjmc: "现场照",
									czzt: gr.grqch,
									czztdm: gr.zjhm,
									imgdata: res1.value.cameraImage,
								});
							}
							this.$bit.autoUpLoadFn(arr, this.ywData.ywbh).then(async (res) => {
								try {
									this.$parent.$parent.$children[
										this.$parent.$parent.$children.length - 1
									].$children[0].refresh();
									await this.$loading.hide();
								} catch (e) {
									await this.$loading.hide();
								}
							});
						}).catch(err => {
							console.log(err)
						});
					} else {
						this.$confirm('externalDevices获取失败', [{
							text: '知道了'
						}])
					}
				}
			} else {
				this.$confirm("未获取到业务编号!", [{ text: "知道了" }]);
			}
		},
	}
};
</script>
<style lang="scss" scoped>
@media screen and (min-width: 1264px) {
	.hanzhong {
		width: calc(100% - 256px) !important;
		position: fixed !important;
		left: 256px !important;
		top: 0px !important;
	}
}

.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}

.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
}

.del-btn {
	position: relative;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}

.lpb-show-span {
	cursor: pointer;
	line-height: 33px;
	color: #f0ad4e;
	display: flex;
	justify-content: center;
	align-items: center;
}

.autocomplete::v-deep .v-list-item__action {
	display: none !important;
}

.autocomplete::v-deep .v-label {
	transform: none !important;
	margin-top: 3px;
	color: #777778 !important;
	font-size: 16px;
	margin-left: 4px;

}

.autocomplete::v-deep .v-select__selections {
	margin-left: 105px;
}

.autocomplete::v-deep .v-messages__message {
	text-align: left !important;
	font-size: 12px;
}

.autocomplete::v-deep .v-chip {
	background: none !important;
}
</style>
