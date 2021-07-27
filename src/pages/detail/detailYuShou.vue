<template>
	<div class="page-apply-yuShou" v-if="ifShow" >
		<!-- 上一步、下一步 -->
		<div class="step-tools">
			<span class="tool" title="上一步" v-if="Step != 0" @click="stepBack"><v-icon>mdi-arrow-left</v-icon></span>
			<span class="tool_none" title="上一步" v-else></span>
			<span class="tool" title="下一步" v-if="(Step != 15)&&(this.ywbh == '') || (Step != 15)&&(!htwh&&(this.ywbh != '')) || (Step != 16)&&(htwh&&(this.ywbh != ''))" @click="stepNext"><v-icon>mdi-arrow-right</v-icon></span>
			<span class="tool_none" title="上一步" v-else></span>
		</div>
		<div class="step">
			<div>
				<v-tabs v-model="Step" center-active left>
					<v-tabs-slider color="#F6844A"></v-tabs-slider>
					<v-tab :value="0">1.业务</v-tab>
					<v-tab :value="1">2.开发企业</v-tab>
					<v-tab :value="2">6.销售方式</v-tab>
					<v-tab :value="3">7.抵押情况</v-tab>
					<v-tab :value="4">10.物业服务</v-tab>
					<v-tab :value="5">11.白蚁防治和质量责任承担</v-tab>
					<v-tab :value="6">12.预售节能环保</v-tab>
				</v-tabs>
			</div>
		</div>

		<div>
			<div class="pa-2" v-if="Step == 0">
				<v-form ref="form" lazy-validation>
					<!-- 活动 -->
					<template v-if="ywdy">
						<div class="modules-div">
							<v-card flat>
							<div class="modules-content" style="margin-top: 20px;">
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							</v-card>
						</div>
					</template>
				</v-form>
			</div>


			<div class="pa-2" v-if="Step == 1">
				<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
							<div class="modules-content">
								<div class="bit-title"><bit-title title="企业信息"></bit-title></div>
								<div style="margin-top: 20px;" v-for="(gr, index) in jdrDataz" :key="'index1_' + index">
										<v-card outlined>
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业全称" v-model="gr.grqch" disabled></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业统一信用代码" auto-grow v-model="gr.zjhm" disabled></bit-input></v-col>
													<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="企业资质等级" v-model="gr.zzzjhm" :items="[{dickey:'暂定二级',dicvalue:'暂定二级'},{dickey:'主建',dicvalue:'主建'},{dickey:'从建',dicvalue:'从建'}]" itemValue="dickey" itemText="dicvalue"></bit-select></v-col> -->
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业资质证书号码" auto-grow v-model="gr.zzzjhm" :disabled="!canEdit" ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业资质等级" auto-grow v-model="gr.zzzjqc" :disabled="!canEdit" ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效开始日期"  auto-grow v-model="gr.zzsx1rq" clearable :today="false" :disabled="!canEdit"></bit-date></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效结束日期"  auto-grow v-model="gr.zzsx2rq" clearable :today="false" :disabled="!canEdit"></bit-date></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业电话号码" auto-grow v-model="gr.lxdh" :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业地址" auto-grow v-model="gr.dz" :disabled="!canEdit"></bit-input></v-col>
													
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表全称" v-model="fr.grqch" :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表身份证号码" v-model="fr.zjhm" auto-grow :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表电话号码" v-model="fr.lxdh" auto-grow :disabled="!canEdit"></bit-input></v-col>
													
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人全称" v-model="dlr.grqch" :disabled="!canEdit" ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人身份证号码" v-model="dlr.zjhm" auto-grow :disabled="!canEdit" ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人电话号码" v-model="dlr.lxdh" auto-grow :disabled="!canEdit" ></bit-input></v-col>
													
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人全称" v-model="xmfzr.grqch" :disabled="!canEdit" ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人身份证号码" v-model="xmfzr.zjhm" auto-grow :disabled="!canEdit" ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人电话号码" v-model="xmfzr.lxdh" auto-grow :disabled="!canEdit" ></bit-input></v-col>
													
													
												</v-row>
											</v-card-text>
										</v-card>
										<!-- </v-card> -->
									</div>
								<!-- </template> -->
							</div>
						</v-card>
					</div>
				</v-form>	
			</div>
			<!-- 6.销售计划 -->
			<div class="pa-4" v-show="Step == 2">
				<xsfa :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :dwinfoData="dwinfoData"></xsfa>
			</div>
			
			<!-- 7.抵押 -->
			<div class="pa-2" v-show="Step == 3">
				<dyqk :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :dwinfoData="dwinfoData"></dyqk>
			</div>
			
		<!-- 11.预售物业管理 -->
		<div class="pa-2" v-if="Step == 4">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="业务"></bit-title></div>
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</v-card>
					</div>
					<div class="modules-div">
						<v-card flat>
							<div class="bit-title"><bit-title title="项目"></bit-title></div>
								<v-card outlined >
									<v-card-text class="pa-2 pb-3 pt-1">
										<add-ress :edit="true" :area="{sheng:jsxmData.sheng,shi:jsxmData.shi,qx:jsxmData.qx}" @areaChange="areaChangeFn"></add-ress>
										<v-row class="pa-0 ma-0">
											
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称"  v-model="jsxmData.xmmc" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
											
										</v-row>
									</v-card-text>
								</v-card>
						</v-card>
					</div>
					
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="物业服务企业"></bit-title></div>
							<div class="modules-content" >
								<v-card outlined>
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否实行前期物业管理" :disabled="!canEdit" v-model="qqwygl" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业全称"  :disabled="!canEdit" v-model="wyfwqy.dwqch" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业信用代码" :disabled="!canEdit"   v-model="wyfwqy.zjhm" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业选聘单位" :disabled="!canEdit"  v-model="wyxpqy.dwqch" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业备案部门" :disabled="!canEdit"  v-model="wybabm.dwqch" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业备案编号"  :disabled="!canEdit" v-model="wyfwqy.wyfwqybabh" @change="wybabmChangeFn($event,wyfwqy.wyfwqybabh)" auto-grow clearable></bit-input></v-col>
									</v-row>
								</v-card>
							</div>
						</v-card>
					</div>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="幢-物业用房坐落"></bit-title></div>
							<div class="modules-content" >
									<div style="margin-top: 10px;" v-for="(wyfw, index) in zhlist" :key="'wyfwIndex_' + index">
										<v-card outlined>
											<!-- <v-card-text class="pa-2 pb-3 pt-1"> -->
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="wyfw.lh" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="wyfw.zl" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房坐落" :disabled="!canEdit"  v-model="wyfw.wyyfzl" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房面积（平米）" :disabled="!canEdit" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"   v-model="wyfw.wyyfmj" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="临时物业服务用房坐落" :disabled="!canEdit" v-model="wyfw.lswyyfzl" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="临时物业服务用房面积（平米）" :disabled="!canEdit" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"   v-model="wyfw.lswyyfmj" auto-grow clearable></bit-input></v-col>
										</v-row>
										<!-- </v-card-text> -->
										</v-card>
									</div>
							</div>
						</v-card>
					</div>
			</v-form>
		</div>
		
		<!-- 14.预售质量担保 -->
		<div class="pa-2" v-if="Step == 5">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="业务"></bit-title></div>
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</v-card>
					</div>
					<div class="modules-div">
						<v-card flat>
							<div class="bit-title"><bit-title title="项目"></bit-title></div>
								<v-card outlined >
									<v-card-text class="pa-2 pb-3 pt-1">
										<add-ress :edit="true" :area="{sheng:jsxmData.sheng,shi:jsxmData.shi,qx:jsxmData.qx}" @areaChange="areaChangeFn"></add-ress>
										<v-row class="pa-0 ma-0">
										
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="jsxmData.xmmc" clearable auto-grow></bit-input></v-col>
											
										</v-row>
									</v-card-text>
								</v-card>
						</v-card>
					</div>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="项目-白蚁防治和质量担保情况说明"></bit-title></div>
							<div class="modules-content" >
								<div style="margin-top: 10px;" v-for="(byzl, index) in zhlist" :key="'byzlIndex_' + index">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="byzl.lh" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="byzl.zl" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="白蚁预防公共服务受理单号/合格证号" :disabled="!canEdit"  v-model="byzl.byyfggfwdh" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="房屋质量担保企业全称" :disabled="!canEdit"  v-model="byzl.zldbqyqc" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="房屋质量担保企业信用代码"  :disabled="!canEdit" v-model="byzl.zldbqyzjhm" auto-grow clearable></bit-input></v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</v-card>
					</div>
			</v-form>
		</div>
		<!-- 15.预售节能 -->
		<div class="pa-2" v-if="Step == 6">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="业务"></bit-title></div>
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</v-card>
					</div>
					<div class="modules-div">
						<v-card flat>
							<div class="bit-title"><bit-title title="项目"></bit-title></div>
							<!-- <div v-for="(jsxm, index) in jsxmData" :key="'index24_' + index"> -->
								<v-card outlined >
									<v-card-text class="pa-2 pb-3 pt-1">
										<add-ress :edit="true" :area="{sheng:jsxmData.sheng,shi:jsxmData.shi,qx:jsxmData.qx}" @areaChange="areaChangeFn"></add-ress>
										<v-row class="pa-0 ma-0">
											
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="jsxmData.xmmc" clearable auto-grow></bit-input></v-col>
											
										</v-row>
									</v-card-text>
								</v-card>
							<!-- </div> -->
						</v-card>
					</div>
					
					<div class="modules-div" >
						<v-card flat>
						<div class="bit-title"><bit-title title="建筑绿色设计"></bit-title></div>
						<div style="margin-top: 10px;" v-for="(ysjn, index) in zhlist" :key="'ysjnIndex_' + index">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="ysjn.lh" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="ysjn.zl" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿色星级目标" :disabled="!canEdit" v-model="ysjn.lsxjmb" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="节能水平" :disabled="!canEdit"  v-model="ysjn.jnsp" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地污染防治情况" :disabled="!canEdit" v-model="ysjn.tdwrfzqk" auto-grow clearable></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
					<div class="modules-content"></div>
			</v-form>
		</div>		
					
		
		<template v-if="canEdit">
			<!-- 按钮 -->
			<div class="classbts" v-if="(zjlbLoadSt == 'success')&&!htwh">
				<div class="btn-div">
					<v-row justify="center">
						<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
							<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap ></bit-tip>
							<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
								<v-btn class="px-3" x-large dark color="#FF9652" @click="submitFn">提交管理部门</v-btn>
								<v-btn class="px-3" x-large dark color="#FF9652" @click="saveFn">保存</v-btn>
							</div>
						</v-col>
					</v-row>
				</div>
			</div>
		</template>
		</div>

	</div>
</template>
<script>
import Vue from 'vue'
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import addRess from '@/components/address/index.vue';
import xsfa from '@/components/yushou/xsfa.vue';
import dyqk from '@/components/yushou/dyqk.vue';
import axios from 'axios';
export default {
	components: {addRess,xsfa,dyqk},
	data() {
		return {
			nameExit,
			versionType: window.baseConfig.versionType,
	

			Step:0,
			ifShow:false,
			qllxData: [],
			qlxzData: [],
			zhlist: [],
			jdgrNum:0,
			jdrData:[],
			jdrDataz:[],
			//自销，代销判断
			jsxmData:{},
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			dwinfoData:{},
			formRules,
			ywData:{},
			//校验规则
			validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
			ywdy: null,
			ywxh: '',
			ywbh: '',
			zjlbLoadSt: '',
			zjlbData: [],
			gyqkOpts:[{text:'单独所有',value:'单独所有'}],
			htwh:null,
			canEdit:false,
			fr:{
				grlb:"法定代表人",
				lx:{}
			},
			dlr:{
				grlb:"法定代理人",
				lx:{}
			},
			xmfzr:{
				grlb:"项目负责人",
			},
			sfsxjgba:'是',
			qqwygl:'是',
			wybabm:{
				dwlb:"住建/房管",
				grlb:"住建/房管",
				zjlb:"统一社会信用代码",
				js:"住建/房管"
			},
			wyxpqy:{
				dwlb:"业主委员会",
				grlb:"业主委员会",
				zjlb:"统一社会信用代码",
				js:"住建/房管"
			},
			wyfwqy:{
				dwlb:"物管企业",
				grlb:"物管企业",
				zjlb:"统一社会信用代码",
				js:"住建/房管"
			}
		};
	},
	async activated() {
		await this.init();
		if(JSON.parse(window.localStorage.getItem('tempSelectList'))){
			this.qllxData = JSON.parse(window.localStorage.getItem('tempSelectList')).qllx;
			this.qlxzData = JSON.parse(window.localStorage.getItem('tempSelectList')).qlxz;
		}
	},
	methods: {
		//获取单位详细信息
		async getDwInfo(callback) {
			await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
				this.dwinfoData = res ? res : {};
			});
			if (callback) {
				callback();
			}
		},
		stepBack(){
			// window.scrollTo(0, 0);
			this.$getTop()
			this.Step --;
		},
		async stepNext(){
			if(this.canEdit == true){
				if (this.$refs.form.validate()) {
					this.$getTop()
					this.Step ++;
				} else {
					await this.$scrollToError();
				}
			}else{
				this.$getTop()
				this.Step ++;
			}
			
		},
		//是否可编辑
		canEditFn(){
			if(this.ywdy.hddy.hdwzh==='首活动'&& this.ywdy.hddy.xtmc == '一体化' ){
				return true;
			}else{
				return false;
			}
		},
		//区域联动
		areaChangeFn(data){
			
				this.jsxmData.sheng = data.sheng;
				this.jsxmData.shi = data.shi;
				this.jsxmData.qx = data.qx;
		
		},
		//不动产单元号查询省/市/区县
		async xzqhByBdcdyh(bdcdjdydm){
			await this.$api.xzqhByBdcdyh({bdcdyh:bdcdjdydm}).then(res=>{
					if(this.jsxmData.qx&&this.jsxmData.qx.length==6&&typeof +this.jsxmData.qx == 'number'){
						this.jsxmData.sheng = this.jsxmData.qx.substring(0,2)+'0000';
						this.jsxmData.shi = this.jsxmData.qx.substring(0,4)+'00';
						this.jsxmData.qx = this.jsxmData.qx.substring(0,6)+'';
					}else{
						this.jsxmData.sheng = res.sh1dm?res.sh1dm:'';
						this.jsxmData.shi = res.sh2dm?res.sh2dm:'';
						this.jsxmData.qx = res.qxdm?res.qxdm:'';
					}
			}).catch(err=>{
				
			})
		},

		//初始化参数
		async in_Param() {
			this.lh=null; 
			this.zl=null;
		},
		//初始化
		async init() {
			this.Step = 0;
			this.htwh = null;
			this.ywbh = '';
			this.jdrData = [];
			this.zjlbData = [];
			this.in_Param();
		
			//必须得登录
			if(!this.$bit.storage.getItem('isToken')){
				this.$confirm('你还没有登录,请先登录。015HZJ',[{text:'知道了'}])
				return false;
			}else{
				if(this.$route.query.ywbh&&this.$route.query.ywxh){
					//下一步
				}else{
					this.$confirm('参数错误。015HZJ',[{text:'知道了'}])
					return false;
				}
			}
			
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			this.htwh = null;
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.ywdy);
					}
					if(this.ywdy.hddy.hdwzh=='首活动' && this.ywdy.hddy.xtmc == '一体化' ){
						this.canEdit = true;
					}else{
						this.canEdit = false;
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
			await this.getDwInfo();
			await this.query_detail(this.ywbh);
			await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				}).catch(async err => {
					await this.$loading.hide();
				});
		
		},
		async wybabmChangeFn(e, param){
			if(param){
				this.qqwygl='是';
			}else{
				this.qqwygl='否';
			}
		},
		async jgbawhChangeFn(e, param){
			console.log(param)
			if(param){
				this.sfsxjgba='是';
			}else{
				this.sfsxjgba='否';
			}
		},
		
		async query_detail(ywbh){
			await this.$api.queryDetailData({ywbh:ywbh}).then(async res1=>{
				console.log("queryDetailData");
				console.log(res1);
					this.ywxh = res1.ywxh;
					this.ywbh = res1.ywbh;
					this.jsxmData = res1.jd_f;
					this.jdrDataz = []
					let s = res1.jd_gr[0]
					console.log(s)
					this.wyfwqy = {}
					this.wybabm = {}
					this.wyxpqy = {}
					for (var i = 0; i < res1.jd_gr.length; i++) {
						if(res1.jd_gr[i].grlb == '物管企业'){
							this.wyfwqy = res1.jd_gr[i]
						}else if(res1.jd_gr[i].grlb == '住建/房管'){
							this.wybabm = res1.jd_gr[i]
						}else if(res1.jd_gr[i].grlb == '业主委员会'){
							this.wyxpqy = res1.jd_gr[i]
						}
						
					}
					this.jdrDataz.push(res1.jd_gr[0])
					console.log(this.jdrDataz)
					for(let i = 0; s.grxx.length > i; i++){
						if(s.grxx[i].grlb.indexOf('法定代表人') > -1){
							this.fr = s.grxx[i]
						}else if(s.grxx[i].grlb.indexOf('项目负责人') > -1){
							this.xmfzr = s.grxx[i]
						}else if(s.grxx[i].grlb.indexOf('法定代理人') > -1){
							this.dlr = s.grxx[i]
						}
					}
					this.ywData  =  res1;
					this.jdrData = res1.jd_gr;
					console.log("将登人信息",this.jdrData);
					
					let adwxx = {};
					this.jdgrNum = 0;
					for(let i = 0; this.jdrData.length > i; i++){
						if(this.jdrData[i].qllb == "所有权"){
							this.jdgrNum++;
							adwxx.grqch=this.jdrData[i].grqch;
							adwxx.zjlb=this.jdrData[i].zjlb;
							adwxx.zjhm=this.jdrData[i].zjhm;
						}
					}
					
					this.zhlist = res1.jd_f.zhlist;
					console.log('kk',this.zhlist)
					
					let hxx = {};
					hxx.hdjdydm=res1.jd_f.zhlist[0].hlist[0].hdjdydm;
					console.log("查询方法登记单元代码=========",hxx.hdjdydm);
					
					this.jsxmData=res1.jd_f;
					this.xzqhByBdcdyh(hxx.hdjdydm);
					this.$loading.hide();
					this.ifShow = true;
				}).catch(async err => {
					console.log("err");
					await this.$loading.hide();
				});
		},
		//保存业务
		async saveFn(callback) {
			await this.$loading.show();
			console.log(this.ywData)
			let aaa = JSON.parse(JSON.stringify(this.jdrDataz))
			let r = 0;
			console.log(aaa)
			console.log(this.jdrDataz)
			for (let i = 0; i < aaa[0].grxx.length; i++) {
				// aaa[0].grxx[i].grxh=null;
				// aaa[0].grxx[i].dwxh= null;
				if(aaa[0].grxx[i].grlb == '项目负责人'){
					r++;
				}
			}
			this.xmfzr.grxh = null;
			this.xmfzr.dwxh = null;
			this.xmfzr.grlb = '项目负责人'
			for (var o = 0; o < this.ywData.jd_gr.length; o++) {
				console.log(this.ywData.jd_gr[o])
				console.log(this.ywData.jd_gr[o])
				if(this.ywData.jd_gr[o].js && this.ywData.jd_gr[o].js == '出让方'){
					if(r == 0){
						this.xmfzr.grqch ? this.ywData.jd_gr[o].grxx.push(this.xmfzr) : '';
						console.log("tianjia",this.ywData.jd_gr)
					}else{
						if(this.xmfzr.grqch == ''){
							this.xmfzr = {}
							this.ywData.jd_gr[o].grxx.pop()
							console.log("pop",this.ywData.jd_gr)
						}else{
							this.ywData.jd_gr[o].grxx[2] = this.xmfzr
							console.log("youcuanzai shuax ",this.ywData.jd_gr)
						}
					}
				}
			}
			
			
			aaa[0].dwxh = null
			let wy = 0;
			let xp = 0;
			let ba = 0;
			for (var i = 0; i < this.ywData.jd_gr.length; i++) {
				if(this.ywData.jd_gr[i].dwlb == '物管企业'){
					wy++
				}else if(this.ywData.jd_gr[i].dwlb == '业主委员会'){
					xp++
				}else if(this.ywData.jd_gr[i].dwlb == '住建/房管'){
					ba++
				}
			}
			let aa = []
			if(this.wyfwqy.dwqch && this.wyfwqy.dwqch != null && wy==0){
				this.wyfwqy.grlb = '物管企业'
				this.wyfwqy.dwlb = '物管企业'
				this.wyfwqy.zjlb = '统一社会信用代码'
				aa.push(this.wyfwqy)
				console.log("添加服务企业",aa)
			} 
			if(this.wybabm.dwqch && this.wybabm.dwqch != null && ba==0){
				this.wybabm.grlb = '住建/房管'
				this.wybabm.dwlb = '住建/房管'
				this.wybabm.zjlb = '统一社会信用代码'
				aa.push(this.wybabm)
				console.log("添加备案部门",aa)
			} 
			if(this.wyxpqy.dwqch && this.wyxpqy.dwqch != null && xp==0){
				this.wyxpqy.grlb = '业主委员会'
				this.wyxpqy.dwlb = '业主委员会'
				this.wyxpqy.zjlb = '统一社会信用代码'
				aa.push(this.wyxpqy)
				console.log("添加选聘",aa)
			} 
			for (var j = 0; j < aa.length; j++) {
				this.ywData.jd_gr.push(aa[j])
			}
			
			
			this.ywData.jd_f = this.jsxmData;
			
			
			
			
			this.ywData.jd_f.zhlist = this.zhlist
			
			// this.ywData.jd_gr.shift()
			await this.$api.saveData(this.ywData).then(async res => {
				await this.query_detail(res)
			}).catch(async err => {
				for(let i = 0; this.ywData.jd_f.zhlist.length > i; i++){
					var a = this.$bit.housesGroupFn(this.ywData.jd_f.zhlist[i].hlist).dy;
					this.ywData.jd_f.zhlist[i].hlist = a
				}
				await this.$loading.hide();
			});
			//this.baocunInfo(callback,1) 
		},
		
		//提交
		async submitFn(){
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
				    await this.$loading.hide();
					await this.$bit.signature(this.ywbh).then(async res1=>{
						await this.$loading.show();
						this.tiTiaoData();
					})
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		},

		async tiTiaoData(){
			if(window.baseConfig.versionType.indexOf("盐城") !== -1){
				await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh},{bitload:false}).then(async res1=>{
					await this.$http.post('/jgdzqz/tlbcdzqzflowid',{
						ywbh:this.ywbh,
						flowId:res1.flowId
					},{bitload:false}).then(async res2=>{
						//电子签章文件下载
						await this.$http.post('/jgdzqz/tldzqzxz',{
							ywbh:this.ywbh,
						},{bitload:false}).then(async res3=>{
							await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res4 => {
								await this.$loading.hide();
								await this.$message.success('提交成功!');
								this.$bit.router.replace('/index');
							}).catch(err=>{this.$loading.hide();});
						})
					})
				}) 
			}else{
				await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res4 => {
					await this.$loading.hide();
					await this.$message.success('提交成功!');
					this.$bit.router.replace('/index');
				}).catch(err=>{this.$loading.hide();});
			}
		},
	}
};
</script>
<style lang="scss">

.page-apply-yuShou{
	.classbts {
		position: fixed;
		margin-left: auto;
		margin-right: auto;
		width: 100%;
		bottom: 0px;
	}
	overflow-y: scroll;
	margin-top: 30px;
	margin-bottom: 100px;
	background-color: white;
	font-size: 14px;
	.modules-content.pt-3{
		margin-bottom: 20px;
	}
	.modules-content {
		width: 100%;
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
		margin-bottom: -12px;
	}
	.del-btn {
		position: relative;
		right: 9px;
		top: 2px;
		z-index: 1;
		min-width: initial !important;
		padding: 0 !important;
	}
	.step-tools{
		position: fixed;
		right:10px;
		bottom: 150px;
		z-index: 4;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		.tool{
			display: flex;
			justify-content: center;
			align-items: center;
			background-image: linear-gradient(to left, #FFC35E, #FFA15B, #FB8633);
			color: #fff;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool_none{
			display: flex;
			justify-content: center;
			align-items: center;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool:hover{
			background-image: linear-gradient(to left, #FB8633, #FB8633, #FB8633);
		}
		.tool>i{
			color: #fff;
			font-size: 22px;
		}
	}
	.info-box{
	   
	    width: 100%;
	    .info-box-item{
	        height: 172px;
	        width: 100%;
	        padding-left: 20px;
	        box-sizing: border-box;
	        .info-title{
	            width: 100%;
	            height: 24px;
	            span{
	                  display: inline-block;
	                  width: 6px;
	                  
	                  height: 13px;
	                  background-color: #FFB25A;
	                  margin-right: 8px;
	            }
	        }
	        .info-file{
	            padding: 12px;
	            margin:  0 40px;
	           
	            height: 126px;
	            box-sizing: border-box;
	            position: relative;
	            .input{
	                position: absolute;
	                z-index: 10;
	                left: 12px;
	                top: 12px;
	                width: 102px;
	                height: 102px;
	                background: none;
	                cursor: pointer;
	                input{
	                    display: none;
	                }
	                label{
	                    display: inline-block;
	                    width: 100%;
	                    height: 100%;
	                   cursor: pointer;
	                }
	            }
	            .upload-file {
	                width: 102px ;
	                height: 102px ;
	                border: 1px dashed #8a8a8a;
	                padding-top: 0px ;
	                box-sizing: border-box;
	                margin-top: 0px ;
	                border-radius: 10px;
	                position: relative;
	               img{
	                    width: 100px ;
	                    height: 100px ;
	               }
	               .file-title{
	                   position: absolute;
	                   bottom: -30px;
	                   left: 50%;
	                   height: 30px;
	                   text-align: center;
	                   font-size: 16px;
	                   line-height: 30px;
	                   width: 200px;
	                   overflow:hidden;
	                   text-overflow:ellipsis;
	                    white-space:nowrap;
	                   transform: translate(-50%,0);
	               }
	               .delete-img{
	                    position: absolute;
	                    top:-15px;
	                    right: -15px;
	                    width: 30px;
	                    height: 30px;
	                    cursor: pointer;
	               }
	              
	              }
	        }
	    }
	}
	.a-upload {
		width:150px;
	    padding: 4px 10px;
	    height: 30px;
	    line-height: 20px;
	    position: relative;
	    cursor: pointer;
	    color: #888;
	    background: rgb(241, 242, 243);
	    border: 1px solid #ddd;
	    border-radius: 4px;
	    overflow: hidden;
	    display: inline-block;
		text-align: center;
	    *display: inline;
	    *zoom: 1
	}
	
	.a-upload  input {
	    position: absolute;
	    font-size: 100px;
	    right: 0;
	    top: 0;
	    opacity: 0;
	    filter: alpha(opacity=0);
	    cursor: pointer
	}
	
	.a-upload:hover {
	    color: #444;
	    background: #eee;
	    border-color: #ccc;
	    text-decoration: none
	}

	.step{
		position: fixed;
		right:0px;
		top: 60px;
		z-index: 4;
		width: 100%;
		// height: 60px;
		background-color: #ffffff;
		// padding-top: 9px;
		// padding-left: 8px;
		.title1{
			color: #545454;
			float: left;
			margin-right: 20px;
			margin-top: 5px;
		}
		.step_1{
			float: left;
			width: 80px;
			margin-left: -40px;
		}
		.value{
			margin-left: auto;
			margin-right: auto;
			width: 30px;
			height: 30px;
			border-radius: 30px;
			border: solid 1px #BEBEBE;
			text-align: center;
			padding-top: 3px;
			color: #BEBEBE;
		}
		.valuePre{
			margin-left: auto;
			margin-right: auto;
			width: 30px;
			height: 30px;
			border-radius: 30px;
			text-align: center;
			padding-top: 1px;
			background-color: #FFA95B;
			font-size: 18px;
			color: #ffffff;
		}
		.title_1{
			color: #FFA95B;
			text-align: center;
			margin-top: 4px;
		}
		.v-slide-group__prev{
			display: none!important;
		}
		.v-tab--active{
			background-color: #FFF2E8!important;
			color:#F6844A!important;
		}
	}
}
//楼盘表的-----
		.stepper1{
			.error--text{
				color: rgb(85, 85, 85)!important;
			}
		}
		.stepperA{
			.v-carousel__item{
				height: auto!important;
				min-height:80px;
				// max-height:calc(100% - 100px); 
				max-height: calc(100vh - 100px); 
				// max-height: 400x;
			}
		}
		
		.ps__rail-x {
		  display: block;
		  z-index: 99; /*大于fixed table 的z-index*/
		}
		.aaa{
		  color:#3b8347;
		  border: solid 1px #d1d4d6;
		  text-align: center;
		  background-color: #f56839;
		  overflow-x: hidden;
		}
		.chaoChu{
		  white-space: nowrap;
		  overflow-x: scroll;
		}
		.chaoChu_col{
		  display:inline-block;
		  width: 100px;
		  margin-right: 10px;
		  margin-top: 12px;
		}
		
		.neibu_col{
		  position: relative;
		  top: 0;
		  height:100%;
		  overflow-x: scroll;
		  white-space: nowrap;
		  padding: 0;
		}
		.classCard{
		  /* background-color: #007ae1!important;
		  color: #000; */
		  width: 100px;
		  height: 30px;
		}
		.classCardWu{
		  width: 100px;
		  height: 26px;
		  background-color: #EAE9E8!important;
		  border: dashed 1px #ABF1CA;
		}
		.classCardWu2{
		  width: 100px;
		  height: 26px;
		}
		.spanZi{
		  position: absolute;
		  top:10%;
		  bottom: 0%;
		  left: 0;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		.spanZi_jg{
		  position: absolute;
		  bottom: 10%;
		  left: 5%;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		
		.spanIcon{
		  position: absolute;
		  left: 0%;
		  z-index: 5
		}
		#bbb{
		  padding: 0;
		//   margin-top: 15.9px;
		  margin-left: 10px;
		  /*  */
		  height: 50px;
		}
		.checkBox{
		  display: inline;
		}
		//楼盘表的-----
</style>