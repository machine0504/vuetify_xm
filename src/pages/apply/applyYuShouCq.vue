<template>
	<div class="page-apply-yuShou">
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
					<v-tab :value="2">3.项目</v-tab>
					<v-tab :value="3">4.商品房</v-tab>
					<v-tab :value="4">5.进度</v-tab>
					<v-tab :value="5">6.销售方式</v-tab>
					<v-tab :value="6">7.抵押情况</v-tab>
					<v-tab :value="7">8.价格备案情况</v-tab>
					<v-tab :value="8">9.预售资金监管</v-tab>
					<v-tab :value="9">10.物业服务</v-tab>
					<v-tab :value="10">11.白蚁防治和质量责任承担</v-tab>
					<v-tab :value="11">12.预售节能环保</v-tab>
					<v-tab :value="12">13.信息公开</v-tab>
					<v-tab :value="13">14.预售行为承诺</v-tab>
					<v-tab :value="14" v-if="this.ywbh != ''">15.附件上传</v-tab>
					<v-tab :value="15" v-if="htwh&&(this.ywbh != '')">16.合同</v-tab>
					</v-tabs>
			</div>
		</div>
		<div >
			<div class="pa-2" v-if="Step == 0">
				<v-form ref="form" lazy-validation>
					<!-- 活动 -->
					<template v-if="ywdy">
						<div class="modules-div">
							<v-card flat>
							<!-- <div class="bit-title"><bit-title title="活动"></bit-title></div> -->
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
								<template >
									<div class="bit-title"><bit-title title="企业信息"></bit-title></div>
									<div style="margin-top: 20px;" v-for="(gr, index) in jdrDataz" :key="'index1_' + index">
										<!-- <v-card outlined v-if="gr.qllb == '所有权'"> -->
										<v-card outlined>
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设类别" disabled ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="所占比例" disabled ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业全称" disabled v-model="gr.grqch"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业统一信用代码" auto-grow disabled v-model="gr.zjhm"></bit-input></v-col>
													<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="企业资质等级" v-model="gr.zzzjhm" :items="[{dickey:'暂定二级',dicvalue:'暂定二级'},{dickey:'主建',dicvalue:'主建'},{dickey:'从建',dicvalue:'从建'}]" itemValue="dickey" itemText="dicvalue"></bit-select></v-col> -->
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业资质证书号码" auto-grow v-model="gr.zzzjhm" disabled ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业资质等级" auto-grow v-model="gr.zzzjqc" ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效开始日期"  auto-grow v-model="gr.zzsx1rq" clearable :today="false" ></bit-date></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效结束日期"  auto-grow v-model="gr.zzsx2rq" clearable :today="false" ></bit-date></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业电话号码" auto-grow v-model="gr.qydhhm"  disabled></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业地址" auto-grow v-model="gr.qydz" disabled ></bit-input></v-col>
													
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表全称" v-model="fr.grqch" disabled></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表身份证号码" v-model="fr.zjhm" auto-grow disabled></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表电话号码" v-model="fr.lx.yddhhm" auto-grow disabled></bit-input></v-col>
													
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人全称" v-model="dlr.grqch"  ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人身份证号码" v-model="dlr.zjhm" auto-grow  ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人电话号码" v-model="dlr.lx.yddhhm" auto-grow  ></bit-input></v-col>
													
												</v-row>
											</v-card-text>
										</v-card>
										<!-- </v-card> -->
									</div>
								</template>
							</div>
						</v-card>
					</div>
				</v-form>	
			</div>
		
			<div class="pa-2" v-if="Step == 2">
				<v-form ref="form" lazy-validation>
						<div class="modules-div">
							<v-card flat>
								<div class="modules-content">
									<div >
										<div class="bit-title"><bit-title title="业务"></bit-title></div>
										<v-card outlined >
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
									<div class="bit-title"><bit-title title="项目"></bit-title></div>
									<div v-for="(jsxm, index) in jsxmData" :key="'index2_' + index">
										<v-card outlined >
											<v-card-text class="pa-2 pb-3 pt-1">
												<add-ress :edit="false" :area="{sheng:jsxm.sheng,shi:jsxm.shi,qx:jsxm.qx}" ></add-ress>
												<v-row class="pa-0 ma-0">
													
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目编号" disabled  clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled  v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目推广名" disabled  clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="项目坐落编制单位"   v-model="jsxm.xmzlbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目坐落"  disabled v-model="jsxm.xmzl" clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="街道办" disabled  clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷" disabled  clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区" disabled  clearable auto-grow></bit-input></v-col>
													
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<div class="bit-title"><bit-title title="项目-土地计划"></bit-title></div>
									<div >
										<v-card outlined >
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设用地规划许可证号码"  v-model="gytd.tdsyqqdfs" clearable auto-grow></bit-input></v-col>
												</v-row>
											</v-card-text>
										
										</v-card>
									</div>
									<div class="bit-title"><bit-title title="项目-土地执行"></bit-title></div>
									<div v-for="(gytd, index) in jsxmData" :key="'index3_' + index">
										<v-card outlined >
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="国有土地使用证号码"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目地块数"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地不动产单元号码/宗地代码/宗地编号"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地坐落"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="街道办"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="东至"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="西至"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="南至"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="北至"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权取得方式"  v-model="gytd.tdsyqqdfs" clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地出让合同编号"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地划拨文件编号"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="占地面积（平米）"  v-model="gytd.zdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地单价（万元/平米）"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="取得价格（万元）"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地用途"  v-model="gytd.tdyt" clearable :rules="formRules.NOEmpty" auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权起始日期"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权结束日期"   clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地挂牌设计要点文件编号"   clearable auto-grow></bit-input></v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<div class="bit-title"><bit-title title="项目-幢汇总计划"></bit-title></div>
									<div v-for="(jsxm, index) in jsxmData" :key="'indexJh_' + index">
										<v-card outlined >
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号码"  clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划总幢数"  v-model="jsxm.zzs" clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总建筑面积（平米）"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="jsxm.jzmj"  clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="容积率"  clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="计容总建筑面积"  clearable auto-grow></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（平米）" v-model="jsxm.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（套数）"  v-model="jsxm.zzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（平米）"  v-model="jsxm.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）"  v-model="jsxm.syts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（平米）"  v-model="jsxm.bgmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）"  v-model="jsxm.bgts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（平米）"  v-model="jsxm.tcwmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（个）"  v-model="jsxm.tcwts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（平米）"  v-model="jsxm.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）"  v-model="jsxm.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>	
												</v-row>
											</v-card-text>
										</v-card>
									</div>	
									<div class="bit-title"><bit-title title="幢计划（配套）"></bit-title></div>
									<div v-for="(jsxm, index) in jsxmData" :key="'indexPt_' + index">
										<v-card outlined>
											<v-card-text class="pa-2 pb-3 pt-1" >
												<v-row class="pa-0 ma-0">
													
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房（平米）" v-model="jsxm.wyfwyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区用房（平米）" v-model="jsxm.sqyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他配套用房（平米）" v-model="jsxm.qtptmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<div class="bit-title"><bit-title title="幢计划（环境）"></bit-title></div>
									<div v-for="(jsxm, index) in jsxmData" :key="'indexHj_' + index">
										<v-card outlined>
											<v-card-text class="pa-2 pb-3 pt-1" >
												<v-row class="pa-0 ma-0">
													
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="片区"   clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="商圈"  clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海景"    clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="江景"    clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="轨道交通"    clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公园"    clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="CBD"    clearable></bit-input></v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<div class="bit-title"><bit-title title="幢计划（绿色）"></bit-title></div>
									<div v-for="(jsxm, index) in jsxmData" :key="'indexHj_' + index">
										<v-card outlined>
											<v-card-text class="pa-2 pb-3 pt-1" >
												<v-row class="pa-0 ma-0">
													
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿地率（%）"   clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化率（%）"  clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海绵城市规划条件"    clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿色节能等级"    clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="智慧小区等级"    clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装配式建筑比例"    clearable></bit-input></v-col>
													
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</div>
							</v-card>
						</div>
				</v-form>
			</div>
			
			<div class="pa-2" v-if="Step == 3">
				<v-form ref="form" lazy-validation>
					
						<div class="modules-div">
							<v-card flat>
							<div class="modules-content">
								<div >
									<div class="bit-title"><bit-title title="业务"></bit-title></div>
									<v-card outlined >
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
								<div class="bit-title"><bit-title title="项目"></bit-title></div>
								<div v-for="(jsxm, index) in jsxmData" :key="'index6_' + index">
									<v-card outlined >
										<v-card-text class="pa-2 pb-3 pt-1">
											<add-ress :edit="false" :area="{sheng:jsxm.sheng,shi:jsxm.shi,qx:jsxm.qx}" ></add-ress>
											<v-row class="pa-0 ma-0">
												
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled  v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
											
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<!-- <div v-for="(gcgh,index) in gcghData" :key="'indexZH_' + index">
									<div class="bit-title"><bit-title title="幢计划（本体）-本次申请汇总"></bit-title></div>
									<v-card outlined >
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次申请预售商品房幢数"  v-model="gcgh.symj" clearable auto-grow ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="可售建筑面积（平米）"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="gcgh.symj"  clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（平米）"  v-model="gcgh.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（套数）"  v-model="gcgh.zzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（平米）"  v-model="gcgh.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）"  v-model="gcgh.bgmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（平米）"  v-model="gcgh.cwts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）"  v-model="gcgh.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（平米）"  v-model="gcgh.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（个）"  v-model="gcgh.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（平米）"  v-model="gcgh.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）"  v-model="gcgh.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" v-model="gcgh.xh"></bit-input></v-col>
											
											</v-row>
										</v-card-text>
									</v-card>
								</div> -->
								<div class="bit-title"><bit-title title="项目-幢计划"></bit-title></div>
								<div style="margin-top: 10px;" v-for="(zmx, index) in zhlist" :key="'indexBcmx_' + index">
									<v-card outlined >
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢号编制单位"  v-model="zmx.zhbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="zmx.lh" auto-grow clearable></bit-input></v-col>
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落编制单位"   v-model="zmx.zzlbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select></v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="zmx.zl" auto-grow clearable></bit-input></v-col>
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次申请预售的楼盘名称"  v-model="zmx.jzwmc"   clearable></bit-input></v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划许可证号"  v-model="zmx.ghxkzh" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="施工许可证号"  v-model="zmx.sgxkzh"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="不动产测量报告编号"  v-model="zmx.bdcclbgbh"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="测绘公司全称"  v-model="zmx.chdwmc" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否为成品住房交付"  v-model="zmx.sfcpzfjf" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="交付样板房坐落"  v-model="zmx.jfybfzl"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否列入交房即发证范围"  v-model="zmx.sfjfjfz" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑结构"  v-model="zmx.jzjg1" clearable auto-grow ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地上层数"  v-model="zmx.dscs" clearable auto-grow ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地下层数"  v-model="zmx.dxcs" clearable auto-grow ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本幢总建筑面积（㎡）"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="zmx.jzmj"  clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="当前工程形象进度"  v-model="zmx.dqgcxxjd" clearable></bit-input></v-col>
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本幢总套-间-个数"  v-model="zmx.bzztjgs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
												
												
												
												<!-- 
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（平米）"  v-model="zmx.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（套数）"  v-model="zmx.zzts" :rules="validateRules.mjRulesCanNull"  maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（平米）"  v-model="zmx.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）"  v-model="zmx.syts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（平米）"  v-model="zmx.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）"  v-model="zmx.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（汽车）（平米）"  v-model="zmx.qctcwmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（汽车）（个）"  v-model="zmx.qctcwgs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（自行车）（平米）"  v-model="zmx.zxctcwmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（自行车）（个）"  v-model="zmx.zxctcwgs" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（平米）"  v-model="zmx.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）"  v-model="zmx.qtts"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="≤60（平米）住宅套数"  v-model="zmx.szzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="60-90（平米）住宅套数"  v-model="zmx.mzzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="90-120（平米）住宅套数"  v-model="zmx.lzzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="120-144（平米）住宅套数"  v-model="zmx.xlzzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="≥144（平米）住宅套数"  v-model="zmx.xxlzzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												 -->
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<div class="modules-content" >
									<v-card-text class="pa-2 pb-3 pt-1">
										<span style="color: forestgreen;">
											<p>*本公司承诺：</p>
											<p>1.住房为成品交付的，交付样板房装修标准及设备清单在售楼处和交付样板房处同步公示，同时在商品房买卖合同中约定和交付标准一致，如发生纠纷，由我公司按合同约定承担法律责任。</p>
											<p>2.列入“交房即发证”范围的商品屋，在交房前，该商品房符合办理不动产转移登记条件，即我公司已履行完毕该商品房不动产转移登记应当由我公司履行的义务，买受人可在接收房屋的同时办理申请不动产登记。如我公司在具备不动产登记条件前交付房屋的，买受人可以拒绝接受。</p>
											<p>我公司已认真阅读并理解，并且严格按上述承诺办事，如有违反承诺，自愿承担相应的法律、经济责任。</p>
										</span>
									</v-card-text>
								</div>
							</div>
							</v-card>
						</div>
				</v-form>
			</div>
			
		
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
							<div class="bit-title"><bit-title title="项目"></bit-title></div>
							<div v-for="(jsxm, index) in jsxmData" :key="'index8_' + index">
								<v-card outlined >
									<v-card-text class="pa-2 pb-3 pt-1">
										<add-ress :edit="false" :area="{sheng:jsxm.sheng,shi:jsxm.shi,qx:jsxm.qx}" ></add-ress>
										<v-row class="pa-0 ma-0">
										
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled  v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
											
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							<div class="bit-title"><bit-title title="项目-进度"></bit-title></div>
							<div v-for="(jsxm, index) in jsxmData" :key="'indexxmjd_' + index">
								<v-card outlined >
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开工日期"   v-model="jsxm.kgrq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目总期数"   v-model="jsxm.xmkfzq" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="目前在建期数"   v-model="jsxm.mqzjqs" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工日期"   v-model="jsxm.jgrq" :today="false"></bit-date></v-col>
										
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</div>
						<div class="modules-div">
							<div class="bit-title"><bit-title title="幢-进度"></bit-title></div>
							<div style="margin-top: 10px;" v-for="(jd, index) in zhlist" :key="'indexjd_' + index">
								<v-card outlined >
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="jd.lh" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="jd.zl" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="所属项目期数"   v-model="jd.ssxmqs" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工时间"   v-model="jd.jgrq" :today="false"></bit-date></v-col>
											
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</div>
						<div class="modules-content" >
							<v-card-text class="pa-2 pb-3 pt-1">
						
							</v-card-text>
						</div>
				</v-form>
			</div>
			
			<!-- 6.销售计划 -->
			<div class="pa-2" v-if="Step == 5">
				<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
							<div class="bit-title">
								<bit-title title="业务"></bit-title>
							</div>
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
										</v-col>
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
							<div class="bit-title">
								<bit-title title="项目"></bit-title>
							</div>
							<div v-for="(jsxm, index) in jsxmData" :key="'index11_' + index">
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<add-ress :edit="false" :area="{sheng:jsxm.sheng,shi:jsxm.shi,qx:jsxm.qx}" ></add-ress>
										<v-row class="pa-0 ma-0">
											
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="项目名称" disabled v-model="jsxm.xmmc" clearable auto-grow></bit-input>
											</v-col>

										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-card>
					</div>
					
					<div class="modules-div">
						<div v-for="(xsjh, index) in zhlist" :key="'indexXsjg_' + index">
						<v-card flat>
							<div class="bit-title">
								<bit-title :title="`项目-幢-销售计划`+(+index+1)" ></bit-title>
							</div>
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input label="幢号" disabled v-model="xsjh.lh" auto-grow clearable></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input label="幢坐落" disabled v-model="xsjh.zl" auto-grow clearable></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input label="开盘地点"  v-model="xsjh.kpdd" clearable></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="取得预售许可后几天内（不大于10天）"  v-model="xsjh.kprq" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select label="选房方式"  v-model="xsjh.xffs" :items="$selectList.xffs" item-text="dickey"
											 item-value="dickey"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select label="销售方式"  v-model="xsjh.xsfs" @change="xsfsChangeFn($event,xsjh.xsfs,index)"
											 :items="$selectList.xsfs" item-text="dickey" item-value="dickey"></bit-select>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
							<div v-if="xsjh.xsfs == '自销'">
								<v-card outlined v-for="(zx_dw, indexzxdw) in xszhlist[index].zxdw" :key="'indexzx_dw' + indexzxdw" >
									<bit-title title="自销企业"></bit-title>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="企业全称"   v-model="zx_dw.dwqch" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="企业信用代码"   v-model="zx_dw.zjhm" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="企业地址"   v-model="zx_dw.lx.lxxxdz" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="企业电话号码"   v-model="zx_dw.lx.yddhhm" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="企业法人代表全称"   v-model="zx_dw.zxfr_gr.grqch" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="企业法人代表身份证号码"   v-model="zx_dw.zxfr_gr.zjhm" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="企业法人代表电话号码"   v-model="zx_dw.zxfr_gr.lx.yddhhm" clearable></bit-input>
											</v-col>
										</v-row>
										<div v-for="(xs_fzr, indexzxfzr) in zx_dw.zxfzr_gr" :key="'indexX_' + indexzxfzr">
											<bit-title :title="`自销企业负责人`+(+indexzxfzr+1)" ></bit-title>
											<v-card-actions >
												<v-spacer></v-spacer>
												<v-btn class="add-btn" depressed text color="primary" @click="addNew(1,index,indexzxdw,indexzxfzr)">
													<v-icon size="36">mdi-plus-circle</v-icon>
												</v-btn>
												<v-btn class="del-btn" v-if="indexzxfzr>0" depressed text color="error" @click="delFn(1,index,indexzxdw,indexzxfzr)">
													<v-icon size="36">mdi-minus-circle</v-icon>
												</v-btn>
											</v-card-actions>
											<v-card-text class="pa-2 pb-3 pt-1" >
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input label="企业销售负责人全称"   v-model="xs_fzr.grqch" clearable></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input label="企业销售负责人身份证号码"   v-model="xs_fzr.zjhm" clearable></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input label="企业销售负责人电话号码"   v-model="xs_fzr.lx.yddhhm" clearable></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input label="序号" style="display:none" disabled v-model="xs_fzr.grxh"></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</div>
									</v-card-text>
								</v-card>
							</div>
							<div  style="margin-top: 10px;" v-if="xsjh.xsfs == '代销'">
								<v-card outlined v-for="(dx_dw, indexdxdw) in xszhlist[index].dxdw" :key="'indexdx_dw' + indexdxdw" style="margin-top: 20px;" >
									<bit-title :title="`代销企业`+(+indexdxdw+1)" ></bit-title>
									<v-card-actions >
										<v-spacer></v-spacer>
										<v-btn class="add-btn" depressed text color="primary" @click="addNew(2,index,indexdxdw,0)">
											<v-icon size="36">mdi-plus-circle</v-icon>
										</v-btn>
										<v-btn class="del-btn" v-if="indexdxdw>0" depressed text color="error" @click="delFn(2,index,indexdxdw,0)">
											<v-icon size="36">mdi-minus-circle</v-icon>
										</v-btn>
									</v-card-actions>
									<v-card-text class="pa-2 pb-3 pt-1" >
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="代销企业全称"   v-model="dx_dw.dwqch" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="代销企业信用代码"   v-model="dx_dw.zjhm" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="代销企业地址"   v-model="dx_dw.lx.lxxxdz" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="代销企业电话号码"   v-model="dx_dw.lx.yddhhm" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="代销企业法人代表全称"   v-model="dx_dw.dxfr_gr.grqch" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="代销企业法人代表身份证号码"   v-model="dx_dw.dxfr_gr.zjhm" clearable></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input label="代销企业法人代表电话号码"   v-model="dx_dw.dxfr_gr.lx.yddhhm" clearable></bit-input>
											</v-col>
										</v-row>
										<div v-for="(dx_fzr, indexdxfzr) in dx_dw.dxfzr_gr" :key="'indexG_' + indexdxfzr">
											<bit-title :title="`代销企业负责人`+(+indexdxfzr+1)" ></bit-title>
											<v-card-actions >
												<v-spacer></v-spacer>
												<v-btn class="add-btn" depressed text color="primary" @click="addNew(3, index,indexdxdw,indexdxfzr)">
													<v-icon size="28">mdi-plus-circle</v-icon>
												</v-btn>
												<v-btn class="del-btn" v-if="indexdxfzr>0" depressed text color="error" @click="delFn(3,index,indexdxdw,indexdxfzr)">
													<v-icon size="28">mdi-minus-circle</v-icon>
												</v-btn>
											</v-card-actions>
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input label="代销负责人全称"   v-model="dx_fzr.grqch" clearable></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input label="代销负责人身份证号码"   v-model="dx_fzr.zjhm" clearable></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input label="代销负责人电话号码"   v-model="dx_fzr.lx.yddhhm" clearable></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input label="序号" style="display:none" disabled v-model="dx_fzr.grxh"></bit-input>
													</v-col>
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
			</div>
			
			<!-- 7.预售建设规划证 -->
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
								<div v-for="(jsxm, index) in jsxmData" :key="'index14_' + index">
									<v-card outlined >
										<v-card-text class="pa-2 pb-3 pt-1">
											<add-ress :edit="false" :area="{sheng:jsxm.sheng,shi:jsxm.shi,qx:jsxm.qx}" ></add-ress>
											<v-row class="pa-0 ma-0">
												
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled  v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
												
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</v-card>
						</div>
						<div class="modules-div">
							<v-card flat>
							<div class="bit-title"><bit-title title="项目-幢"></bit-title></div>
							<div v-for="(gytd, index) in zhlist" :key="'indexGytd_' + index">
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="gytd.lh" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="gytd.zl" auto-grow clearable></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							</v-card>
						</div>
						<div class="modules-div">
							<v-card flat>
							
							<!-- <div class="modules-content">
								<div class="bit-title"><bit-title title="抵押情况"></bit-title></div>
								<div style="margin-top: 10px;" v-for="(ysjbqkdy, index) in ysjbqkData" :key="'index15_' + index">
									<v-card outlined >
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="抵押物分类"   v-model="ysjbqkdy.dywfl" :items="$selectList.dywfl"  item-text="dickey" item-value="dicvalue"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押人"   v-model="ysjbqkdy.dyrqc" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押权人"   v-model="ysjbqkdy.dyqr" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押登记机构"   v-model="ysjbqkdy.dydjjgqc" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="抵押登记日期"   v-model="ysjbqkdy.dydjrq" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="债务履行起始日期"   v-model="ysjbqkdy.zwlxqzrq" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="债务履行终止日期"   v-model="ysjbqkdy.zwlxzzrq" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="同意办理预售许可证的日期"   v-model="ysjbqkdy.dyqrtyrq" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" v-model="ysjbqkdy.xh"></bit-input></v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div> -->
							<div class="modules-content">
								<div class="bit-title"><bit-title title="抵押情况"></bit-title></div>
								<div style="margin-top: 20px;" v-for="(syq, index) in jdrData" :key="'index15_' + index">
									<v-card outlined v-if="syq.grlb == '受让方'">
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="抵押物分类"   v-model="syq.qllx" :items="$selectList.dywfl"  item-text="dickey" item-value="dicvalue"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="不动产登记证明号"  v-model="syq.djywzmzshm" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押面积"   v-model="syq.pgjg" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押金额"  v-model="syq.cjjg" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押人全称"   v-model="syq.wqqk" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押权人全称"  v-model="syq.sm" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押登记机构全称"   v-model="syq.fkfs" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="抵押登记日期"  v-model="syq.htsxrq" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="债务履行起始日期" v-model="syq.qlqsrq" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="债务履行终止日期"   v-model="syq.qljsrq" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="同意办理预售许可证的日期"  v-model="syq.htzzrq" :today="true"></bit-date></v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
							</v-card>
						</div>
				</v-form>
			</div>
		
			<div class="pa-2" v-if="Step == 7">
				<v-form ref="form" lazy-validation>
					<template v-if="zhlist && zhlist.length > 0">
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
								<div v-for="(jsxm, index) in jsxmData" :key="'index16_' + index">
									<v-card outlined >
										<v-card-text class="pa-2 pb-3 pt-1">
											<add-ress :edit="false" :area="{sheng:jsxm.sheng,shi:jsxm.shi,qx:jsxm.qx}" ></add-ress>
											<v-row class="pa-0 ma-0">
												
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled  v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
												
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</v-card>
						</div>
						<div class="modules-div"    v-for="(item,i) in zhlist" :key="i">
							<v-card flat>
							<div class="bit-title"><bit-title title="价格备案"></bit-title></div>
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="item.lh" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="item.zl" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否实行价格备案" v-model="sfsxjgba" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="价格备案文件号"   v-model="item.jgbawh" @change="jgbawhChangeFn($event,item.jgbawh)" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="价格备案批准部门"   v-model="item.jgpzbm" clearable></bit-input></v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="价格备案特别说明"   v-model="item.tbsm" clearable></bit-input></v-col> -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="批准的住宅均价"   v-model="item.pzzzjj" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="批准的商业均价"   v-model="item.pzsyjj" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="批准的办公均价"   v-model="item.pzbgjj" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="批准的车库均价"   v-model="item.shm" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="批准的车位均价"   v-model="item.pzcwjj" clearable></bit-input></v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="批准的其他"   v-model="ysjbqk.$bit" clearable></bit-input></v-col> -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="批准的其他均价"   v-model="item.pzqtjj" clearable></bit-input></v-col>
											</v-row>
									</v-card-text>
								</v-card>
							</v-card>
						
							<v-card flat>
							<!-- <div class="bit-title"><bit-title title="不动产"></bit-title></div> -->
							<div class="modules-content" style="margin-top: 20px;">
								<v-row class="pa-0 ma-0">
									<v-expansion-panels popout >
										<v-expansion-panel  style="max-width: calc(100% - 5px);margin-top: 10px;">
										
										<v-expansion-panel-header style="margin-left: -24px;"  @click="removeChoosed">
											<template v-slot:default="{ open }">
											    <v-row no-gutters>
													<div class="bit-title"><bit-title title="一房一价"></bit-title></div>
													<v-col v-if="open" dense float class="float-right">
														<v-col  class="">
															<v-btn  top float small right max-width="100" class="mr-2 blue lighten-1 float-right"
															 rounded dark @click.stop="openQuick(i)">拟售单价</v-btn>
														</v-col>
													</v-col>
											    </v-row>
											</template>
										</v-expansion-panel-header>
										<v-expansion-panel-content class="panel-content" style="margin-left: -20px;margin-right: -20px;">
											<!-- 颜色表 -->
											<div  class="color-div" ref="colorDiv" >
												<v-row style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
												  <v-row align="center" justify="center" cols="4" >
													  <div class='a-upload'>
														  <v-btn style="height:0px;color:#888;margin-left: -5px;" @click.stop="exportExcel(item.zxh)"><span style="margin-bottom: 3px;">导出拟售单价表</span></v-btn>
													  </div>
												  </v-row>
												  <v-row align="center" justify="center" cols="4">
												      <div class='a-upload'>
												          <label for='shuju'></label>
												          <input  type="file" id="shuju" @change="uploadFile1($event,listData)"
												             accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" 
												              />拟售单价表单上传
												      </div>
												  </v-row>
												</v-row>
											</div>
											<v-container fluid>
											<v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
												<v-col @click="chooseFangBt(i,'all')" class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
														楼层
														<v-icon v-if="allChoose[i] && hasChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
														<v-icon v-if="!allChoose[i] && hasChoose" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
												</v-col>
													<v-col>
														<v-icon v-if="item.hlist.length > 1" @click="reduce(i)" color="#77b5e9">mdi-chevron-double-left</v-icon>
														<v-icon @click="moveLeft(i)" color="#77b5e9">mdi-chevron-left</v-icon>
													</v-col>
													<v-col @click="chooseFangBt(i,'danyuan')" class="pa-3" cols="4">
														{{item.hlist[danyuanIndex[i]].dy}}
														单元
														<v-icon v-if="item.hlist[danyuanIndex[i]].chooseDanYuan && hasChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
														<v-icon v-if="!item.hlist[danyuanIndex[i]].chooseDanYuan && hasChoose " color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
													</v-col>
													<v-col>
														<v-icon @click="moveRight(i)" color="#77b5e9">mdi-chevron-right</v-icon>
														<v-icon v-if="item.hlist.length > 1" @click="add(i)" color="#77b5e9">mdi-chevron-double-right</v-icon>
													</v-col>
											</v-row>
											</v-container>
											
											<v-carousel style="height:auto!important;min-height:80px;max-height:100%;" v-model="carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false">
											<v-carousel-item v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1">
												<v-container  no-gutters style="height:100%;overflow-y: hidden;max-width:100%;">
																	
												<v-row id="waibu_row" class="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
													<v-col cols="3" style="border: solid 1px #d1d4d6;">
													<v-col @click="chooseFangBt(i,'ceng',index1)" style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1">{{items1.qsc}}层</v-col>
													</v-col>
													<v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" cols="9" style="">
													<v-col id="bbb" v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1" style="border: solid 1px #fff;">
														<div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
															<v-card class="classCardWu2" v-if="!items2.choose" justify="center"  align="center">
															</v-card>
															<v-card class="classCardWu" v-if="items2.choose && (items2.syq == 'false')" justify="center"  align="center" @click="chooseWu()">
																<span class="spanZi">{{items2.fh}}</span>
															</v-card>
															<v-card color="#66CDAA" class="classCard" style="position: relative;" v-if="items2.choose" justify="center"  align="center" @click="chooseFangHao2(i,items2.hdjdydm,index1,index2)">
																<span v-if="items2.nsdj == null" class="spanZi">{{items2.fh}}</span>
																<span v-if="items2.nsdj != null"  class="spanZi" style="position: absolute;top: 3%;font-size: 14px;line-height: 14px;">{{items2.fh}}</span>
																<span v-if="items2.nsdj != null" class="spanZi_jg" style="position: absolute;bottom: 2%;color: #FE9501;font-size: 10px;line-height: 14px;">{{items2.nsdj}}元/㎡</span>
																<span v-if="items2.chooseFang == true " class="spanIcon"><v-icon dark >mdi-checkbox-marked-circle</v-icon></span>
																<span  @click.stop="clickFWXX(2,item.lh,items2)"  style="position: absolute;right: 0%;z-index: 5"><v-icon dark >mdi-gesture-tap-button</v-icon></span>
															</v-card>
														</div>
													</v-col>
													</v-col>
												</v-row>
												</v-container>
											</v-carousel-item>
											</v-carousel>
											<v-row justify="center">
											  <v-dialog v-model="dialogFWXX" scrollable max-width="90%">
											    <v-card>
											      <v-card-title style="background-color: aliceblue;">房屋信息</v-card-title>
											      <v-divider></v-divider>
											      <v-card-text style="height: 300px;">
											        <v-radio-group v-model="dialogm1" column>
											          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
											              <v-col cols="5" class="text-left">
											              所在起始层：
											              </v-col>
											              <v-col cols="7" class="text-right">
											              {{itemsFWXX.qsc}}
											              </v-col>
											          </v-row>
											          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
											              <v-col cols="5" class="text-left">
											              所在终止层：
											              </v-col>
											              <v-col cols="7" class="text-right">
											              {{itemsFWXX.zhzhc}}
											              </v-col>
											          </v-row>
											          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
											              <v-col cols="5" class="text-left">
											              房号：
											              </v-col>
											              <v-col cols="7" class="text-right">
											              {{itemsFWXX.fh}}
											              </v-col>
											          </v-row>
											          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
											              <v-col cols="5" class="text-left">
											              户型居室：
											              </v-col>
											              <v-col cols="7" class="text-right">
											              {{itemsFWXX.hx}}
											              </v-col>
											          </v-row>
											          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
											              <v-col cols="5" class="text-left">
											              建筑面积（㎡）：
											              </v-col>
											              <v-col cols="7" class="text-right">
											              {{itemsFWXX.jzmj}}
											              </v-col>
											          </v-row>
											          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
											              <v-col cols="6" class="text-left">
											              套内建筑面积（㎡）：
											              </v-col>
											              <v-col cols="6" class="text-right">
											              {{itemsFWXX.tnjzmj}}㎡
											              </v-col>
											          </v-row>
											          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
											              <v-col cols="6" class="text-left">
											              分摊建筑面积（㎡）：
											              </v-col>
											              <v-col cols="6" class="text-right">
											              {{itemsFWXX.ftjzmj}}㎡
											              </v-col>
											          </v-row>
													  <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
													      <v-col cols="6" class="text-left">
													      建面价格(元/㎡)：
													      </v-col>
													      <v-col cols="6" class="text-right">
													      {{itemsFWXX.nsdj}}元/㎡
													      </v-col>
													  </v-row>
													  <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
													      <v-col cols="6" class="text-left">
													      套面价格(元/㎡)：
													      </v-col>
													      <v-col cols="6" class="text-right">
													      {{itemsFWXX.tmdj}}元/㎡
													      </v-col>
													  </v-row>
											        </v-radio-group>
											      </v-card-text>
											      <v-divider></v-divider>
											      <v-card-actions>
											        <v-btn color="blue darken-1" style="background-color: aliceblue;" text @click="dialogFWXX = false">取消</v-btn>
											      </v-card-actions>
											    </v-card>
											  </v-dialog>
											</v-row>
										</v-expansion-panel-content>
										</v-expansion-panel>
									</v-expansion-panels>
								</v-row>
							</div>
							</v-card>
						</div>
					</template>	
				</v-form>
				<template>
					<v-row justify="center">
						<v-dialog v-model="dialog" max-width="600px">
							<v-card>
								<v-form ref="form_piliang" v-model="valid_piliang">
									<v-card-text class="pb-0">
										<v-row>
											<v-col cols="12" class="py-0">
												<bit-input required auto-grow label="建面价格(元/㎡)" v-model="nsdj" :rules="formRules.float2Rules"
												 clearable></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
									<v-card-actions>
										<v-col class="pt-0 d-flex justify-space-around" cols="12">
											<v-btn color="primary" @click="quickCreate(2)">保存</v-btn>
										</v-col>
									</v-card-actions>
								</v-form>
							</v-card>
						</v-dialog>
					</v-row>
				</template>
			</div>
		
			<!-- 13.资金监管情况 -->
			<div class="pa-2" v-if="Step == 8">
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
							<div v-for="(jsxm, index) in jsxmData" :key="'index18_' + index">
								<v-card outlined >
									<v-card-text class="pa-2 pb-3 pt-1">
										<add-ress :edit="false" :area="{sheng:jsxm.sheng,shi:jsxm.shi,qx:jsxm.qx}" ></add-ress>
										<v-row class="pa-0 ma-0">
											
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled  v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
											
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-card>
					</div>
					<!-- <div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="项目-幢"></bit-title></div>
						<div v-for="(gytd, index) in zhlist" :key="'index30_' + index">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="gytd.lh" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="gytd.zl" auto-grow clearable></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div> -->
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="资金监管"></bit-title></div>
						<div class="modules-content" style="margin-bottom: 10px;">
						    <div v-for="(zjjg, index) in jsxmData" :key="'indexzjjg_' + index">
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行名称" v-model="zjjg.zjjgyhqch" auto-grow clearable disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行账号" v-model="zjjg.jgzjzh" auto-grow clearable disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管协议编号" v-model="zjjg.jgxybh" auto-grow clearable disabled></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							<v-card-text class="pa-2 pb-3 pt-1">
								<span style="color: forestgreen;">
									<p>*我公司承诺：与公积金中心、商业银行等机构合作按揭贷款业务时，购房人的按揭款由金融机构直接划到预售款缴款账户（托管账户）；承诺将购房人交纳的转为房款的定金、首付款、首期款、分期付款等各阶段购房款全部存入缴款账户（托管账户）；
									承诺严格执行商品房预售资金监管各项规定，在本项目相应楼栋撤销预售资金监管前，依法依规使用预售资金。</p>
								</span>
							</v-card-text>
						</div>
						</v-card>
					</div>
				</v-form>
			</div>
			
		<!-- 11.预售物业管理 -->
		<div class="pa-2" v-if="Step == 9">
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
							<div v-for="(jsxm, index) in jsxmData" :key="'inde20_' + index">
								<v-card outlined >
									<v-card-text class="pa-2 pb-3 pt-1">
										<add-ress :edit="false" :area="{sheng:jsxm.sheng,shi:jsxm.shi,qx:jsxm.qx}" ></add-ress>
										<v-row class="pa-0 ma-0">
											
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled  v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
											
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-card>
					</div>
					
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="物业服务情况说明"></bit-title></div>
							<div class="modules-content" >
								<v-card outlined>
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否实行前期物业管理" v-model="qqwygl" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业全称"   v-model="wyfwqy.dwqch" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业信用代码"    v-model="wyfwqy.zjhm" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业选聘单位"   v-model="wyxpqy.dwqch" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业备案部门"   v-model="wybabm.dwqch" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业备案编号"   v-model="wybabm.zzzjhm" @change="wybabmChangeFn($event,wybabm.zzzjhm)" auto-grow clearable></bit-input></v-col>
									</v-row>
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房坐落"   v-model="zhlist[0].wyyfzl" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房面积（平米）" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"   v-model="zhlist[0].wyyfmj" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="临时物业服务用房坐落"   v-model="zhlist[0].lswyyfzl" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="临时物业服务用房面积（平米）" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"   v-model="zhlist[0].lswyyfmj" auto-grow clearable></bit-input></v-col>
									</v-row>
								</v-card>
							</div>
						</v-card>
					</div>
			</v-form>
		</div>
		
		<!-- 14.预售质量担保 -->
		<div class="pa-2" v-if="Step == 10">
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
							<div v-for="(jsxm, index) in jsxmData" :key="'index22_' + index">
								<v-card outlined >
									<v-card-text class="pa-2 pb-3 pt-1">
										<add-ress :edit="false" :area="{sheng:jsxm.sheng,shi:jsxm.shi,qx:jsxm.qx}" ></add-ress>
										<v-row class="pa-0 ma-0">
										
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled  v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
											
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-card>
					</div>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="项目-白蚁防治和质量担保情况说明"></bit-title></div>
							<div class="modules-content" >
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="白蚁预防公共服务受理单号"   v-model="zhlist[0].byyfggfwdh" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="房屋质量担保企业全称"   v-model="zhlist[0].zldbqyqc" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="房屋质量担保企业信用代码"   v-model="zhlist[0].zldbqyzjhm" auto-grow clearable></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-card>
					</div>
					<div class="modules-div"></div>
			</v-form>
		</div>
		<!-- 15.预售节能 -->
		<div class="pa-2" v-if="Step == 11">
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
							<div v-for="(jsxm, index) in jsxmData" :key="'index24_' + index">
								<v-card outlined >
									<v-card-text class="pa-2 pb-3 pt-1">
										<add-ress :edit="false" :area="{sheng:jsxm.sheng,shi:jsxm.shi,qx:jsxm.qx}" ></add-ress>
										<v-row class="pa-0 ma-0">
											
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled  v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
											
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-card>
					</div>
					
					<div class="modules-div" >
						<v-card flat>
						<div class="bit-title"><bit-title title="建筑绿色设计"></bit-title></div>
							<div class="modules-content">
								<div style="margin-top: 10px;" v-for="(ysjn, index) in zhlist" :key="'ysjnIndex_' + index">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="ysjn.lh" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="ysjn.zl" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿色星级目标"  v-model="ysjn.lsxjmb" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="节能水平"  v-model="ysjn.jnsp" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地污染防治情况"  v-model="ysjn.tdwrfzqk" auto-grow clearable></bit-input></v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</v-card>
					</div>
			</v-form>
		</div>
			
		<div class="pa-2" v-if="Step == 12">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="信息公开"></bit-title></div>
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<span style="color: forestgreen;">
										<p>*按照规范要求做好预售现场相关信息对外公示，具体包括：</p>
										<p>1.企业信息：开发企业营业执照、开发企业资质证书、代理销售的房地产经纪机构营业执照、物业服务企业营业执照等；</p>
										<p>2.项目信息：土地使用权的不动产权证（国有土地使用权证）、项目规划总平图、公共配套设施情况；</p>
										<p>3.批建批售信息：建设工程规划许可证、建筑工程施工许可证、商品房预售许可证或商品房现售备案证、商品房预售方案、预售资金监管协议；</p>
										<p>4.物业管理信息：前期物业服务合同、临时管理规约、物业服务收费标准；</p>
										<p>5.房源信息：房屋坐落（楼栋号、房号），建筑面积（套内、公摊），规划用途，发改委批复的“一房一价”表（如有），挂牌销售价格、优惠政策，房源动态销售情况（待售、订购、已备案、查封/抵押）；</p>
										<p>6.装修信息：材料及设备的品牌、型号、等级等；</p>
										<p>7.其他：商品房买卖合同文本、商品房销售管理办法、城市商品房预售管理办法、项目不利因素、代收代付项目（标准及收费依据）以及其他应公示的信息等。</p>
										</span>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
			</v-form>
		</div>
		
		<!-- 16.预售环保 -->
		<div class="pa-2" v-if="Step == 13">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="预售行为承诺"></bit-title></div>
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<span style="color: forestgreen;">
										<p>1.承诺严格按照本方案预售商品房。预售方案中主要内容发生变更时，及时报主管部门备案并公示。</p>
										<p>2.承诺商品房销售手续合法。不通过任何方式销售或变相销售未取得预售许可证或现售备案证明的商品房，未取得预售许可证或现售备案证明前不收取任何形式或名目的款项。</p>
										<p>3.承诺销售场所公示合规。按照规定在销售场所醒目位置公示各种证件、预售方案、合同文本、房源信息等相关信息。</p>
										<p>4.承诺销售信息真实透明。取得预售许可证或经现售备案后10日内，一次性公开销预售全部准售房源，不捂盘惜售。</p>
										<p>5.承诺合同条款公平合法。采用统一标准的示范文本签订商品房买卖合同，与消费者平等、自愿协商合同条款，不拖延备案。</p>
										<p>6.承诺按约定履行义务。不损害购房者的合法权益，确保交付的商品房符合工程质量标准和合同约定，并已依法竣工验收备案；出现质量问题，在保修期内及时修复，造成损失的依法赔偿。</p>
										<p>7.承诺允许购房人可以选择使用住房公积金贷款或公积金加商业组合贷款。</p>
										<p>如违反以上承诺，本公司负全部责任。</p>
										<v-row justify="center" align="center">
										  <v-checkbox v-model="checkbox" :rules="[v => !!v || '请同意预售承诺相关协议']" required color="green">
										    <template v-slot:label>
										      <div @click.stop>
										        是否同意该预售行为承诺?
										      </div>
										    </template>
										  </v-checkbox>
										</v-row>
									</span>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
			</v-form>
		</div>
		
		<!-- 17.pdf预览 -->
		<div class="pa-2" v-if="Step == 14&&this.ywbh != '' && htyl && htyl.length > 0">
			<v-form ref="form" lazy-validation>
				<!-- <div class="modules-div">
					<div class="bit-title"><bit-title title="预售方案"></bit-title></div>
					<div class="modules-content pa-2" style="margin-bottom: 0px;">
						<v-btn class="px-0 pr-3" v-for="(ht, index) in htyl" :key="index" depressed text color="primary" @click="goContractFn(ht)">
							<span style="line-height: 20px;font-size: 16px;">{{ ht.mc }}</span>
						</v-btn>
					</div>
				</div> -->
				<!-- 上传资料 拉取-->
				<div class="modules-div">
					<template v-if="zjlbData && zjlbData.length>0" >
						<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
					</template>
				</div>
			</v-form>	
		</div>
		
		<!-- 18.合同维护 -->
		<div class="pa-2" v-if="(Step == 14)&&htwh&&(this.ywbh != '')">
			<v-form ref="form" lazy-validation>
				<!-- 从填写合同后返回 -->
				<template v-if="this.ywbh != ''">
					<!-- 维护合同 -->
					<div class="modules-div" v-if="htwh">
						<div class="bit-title">
							<bit-title title="填写合同"></bit-title>
							<div class="modules-content">
								<v-btn class="px-0 pr-3" v-for="(ht,index) in htwh" :key="index"  depressed text dark color="#FF9652" @click="goContractFn(ht)"><span style="line-height: 20px;">{{ht.mc}}</span></v-btn>
							</div>
						</div>
					</div>
		
		
					<!-- 按钮 -->
					<div class="modules-div" v-if="(zjlbLoadSt == 'success')&&!htwh">
						<div class="btn-div">
							<v-row justify="center">
								<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
									<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
									<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
										<v-btn class="px-3" x-large dark color="#FF9652" @click="submitFn">提交管理部门</v-btn>
										<v-btn class="px-3" x-large dark color="#FF9652" @click="saveFn">保存</v-btn>
									</div>
								</v-col>
							</v-row>
						</div>
					</div>
				</template>
			</v-form>
		</div>			
					
		<!-- <template v-if="this.ywbh == '' || zjlbLoadSt != 'success'">
			<div class="classbts">
				<div class="btn-div">
					<v-row justify="center">
						<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
							<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
							<div class="mt-2" style="display: flex;justify-content: center;align-items: center;width: 100%;">
							<v-btn class="px-3" x-large block dark color="#FF9652" @click="goNextFn">下一步</v-btn>
							</div>
						</v-col>
					</v-row>
				</div>
			</div>
		</template> -->
		
		<template v-if="this.ywbh != ''">
			<!-- 按钮 -->
			<div class="classbts" v-if="(zjlbLoadSt == 'success')&&!htwh">
				<div class="btn-div">
					<v-row justify="center">
						<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
							<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
							<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
								<v-btn class="px-3" x-large dark color="#FF9652" @click="submitFn">提交管理部门</v-btn>
								<v-btn class="px-3" x-large dark color="#FF9652" @click="saveFn">保存</v-btn>
							</div>
						</v-col>
					</v-row>
				</div>
			</div>
			<v-dialog  v-model="dialog_xiazai" max-width="290">
			  <v-card>
			    <v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开下载</v-card-title>
			  
			    <v-card-text>
			      <!-- {{allurl}} -->
			      <v-textarea
			        solo
			        name="input-7-4"
			        label="Solo textarea"
			        :value="allurl"
			        id="form_tone"
			      ></v-textarea>
				      <!-- <input style="display: none;" type="text" value="form_tone" id="form_tone"> -->
			    </v-card-text>
			
			    <v-card-actions>
			      <v-spacer></v-spacer>
			
			      <v-btn
			        color="green darken-1"
			        text
			        @click="copy"
			      >
			        复制
			      </v-btn>
			
			      <v-btn
			        color="green darken-1"
			        text
			        @click="dialog_xiazai = false"
			      >
			        取消
			      </v-btn>
			    </v-card-actions>
			  </v-card>
			</v-dialog>
		</template>
		</div>

		<!-- 未获取到或匹配到数据 start -->
		<!-- <template v-else>
			<bit-empty tip="未获取到数据">
				<template v-slot:btn>
					<v-btn depressed small @click="init1" dark color="#FF9652">
						<v-icon size="18">mdi-refresh</v-icon>
						<span style="line-height: 20px;">刷新</span>
					</v-btn>
				</template>
			</bit-empty>
		</template> -->
		<!-- 未获取到或匹配到数据 end -->
	</div>
</template>
<script>
import Vue from 'vue'
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import {nameExit} from './name';
import upLoad from '@/components/uploads/zjdata';
import addRess from '@/components/address/index.vue';
export default {
	components: { upLoad ,addRess},
	data() {
		return {
			nameExit,
			dialogm1: '',
			checkbox: false,
			dialogFWXX: false,
			itemsFWXX:{
			  ywxl:"",
			},
			allurl:'',
			lh:"", 
			dialog_xiazai:false,
			fileFirstName:'',
			versionType: window.baseConfig.versionType,
			zh1Ix:null,
			bcysmj:0,
			bcysts:0,
			//自销，代销判断
			isZXappear: false,
			isDXappear: false,
			zxhItems: [],
			zl:null,
			ghbmxmmc:null,
			ghbmlh:null,
			zxh:'',
			nsdj:null,//拟售单价
			bkslb:null,//本次不可售类别
			htyl:null,
			dialog: false,
			dialog2: false,
			valid_piliang: true,
			isappear:true,
			isappear_zx:true,
			isappear_dx:true,
			Step:0,
			grlbOpts:[],
			jslbOpts:[
				{ text:'独建',value:'独建' },
				{ text:'主建',value:'主建' },
				{ text:'从建',value:'从建' },
			],
			ifShow:false,
			selectYwxl:null,
			qllxData: [],
			qlxzData: [],
			zhlist: JSON.parse(this.$bit.storage.getItem('_choosedArr')),
			qllxValue:"",
			qlxzValue:"",
			jdqlData:[],
			jdrData:[],
			jdrDataz:[],
			jdrDatax:[],
			jsxmData:[{}],
			gytdData:[{}],
			ysjbqkData:[{}],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			xmData:{},
			formRules,
			//校验规则
			validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
			//showData:null,
			ywdy: null,
			ywxh: '',
			ywbh: '',
			zjlbLoadSt: '',
			zjlbData: [],
			gyqkOpts:[{text:'单独所有',value:'单独所有'}],
			ldgh:{
				shh:'',
				dhh:'',
				qhh:'',
				yxdshh:''
			},
			htwh:null,
			isgetList:true,
			zd:{},
			//楼盘表
			carouselModel: 0,
			danyuanIndex:[],
			danYuanHao:0,
			listLpbData:[
				{
				c:[
					{
						"qsc": 0,
						"h":[
						],
					},
				],
				dy: "0"
				}
			],
			allChoose:[],
			hasChoose:true, 
			queryData:{},
			choosedArr:[
				{
					hlist:[]
				}
			],
			choosedArrIndex:0,
			grList:[],
			fr:{
				grlb:"法定代表人",
				lx:{}
			},
			fzr:{
				grlb:"项目负责人",
				lx:{}
			},
			dlr:{
				grlb:"委托代理人",
				lx:{}
			},
			xszhlist:[{
				//自销单位
				zxdw: [{
					dwlb: "自销单位",
					lx: {},
					zxfr_gr:{
						grlb: "自销法人",
						lx:{
							yddhhm:''
						}
					},
					zxfzr_gr:[{
						grxh:'',
						grlb: "自销负责人",
						lx:{
							yddhhm:''
						}
					}]
				}],
				//代销单位
				dxdw:[{
					dwlb: "代销单位",
					lx: {
						lxxxdz:'',
						yddhhm:''
					},
					dxfr_gr: {
						grlb: "代销法人",
						lx: {
							yddhhm:''
						}
					},
					dxfzr_gr: [{
						grxh:'',
						grlb: "代销负责人",
						lx: {
							yddhhm:''
						}
					}]
				}],
			}],
			zxdw: [{
				dwlb: "自销单位",
				lx: {},
				zxfr_gr:{
					grlb: "自销法人",
					lx:{
						yddhhm:''
					}
				},
				zxfzr_gr:[{
					grxh:'',
					grlb: "自销负责人",
					lx:{
						yddhhm:''
					}
				}]
			}],
			sfsxjgba:'是',
			qqwygl:'是',
			dwList:[],
			wybabm:{
				dwlb:"物业备案部门"
			},
			wyxpqy:{
				dwlb:"物业选聘单位"
			},
			wyfwqy:{
				dwlb:"物业服务企业"
			}
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		
		let apply = await this.$bit.session.getItem('apply');
		if ((apply != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			this.xmData=this.$route.query.xmData;
			console.log("初始化建设项目信息=====",this.xmData)
			await this.init1();
		}else if(this.ywbh){
			this.queryhtpageFn();
			this.getZjlbFn();
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('apply','NoRefresh');
		}else{
			this.bcysmj = 0;
			this.bcysts = 0;
			this.nsdj = null;
			this.bkslb = null;
			await this.$bit.session.removeItem('apply');
			if(this.$refs.form){
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		roundFun(value, n){
			return Math.round(value*Math.pow(10,n))/Math.pow(10,n)
		},
		removeChoosed(){
			for(let i = 0; this.zhlist.length > i; i++){
				for(let l = 0; this.zhlist[i].hlist.length > l; l++){
					for(let j = 0; this.zhlist[i].hlist[l].c.length > j; j++){
						for(let k = 0; this.zhlist[i].hlist[l].c[j].h.length > k; k++){
							Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"chooseFang",false);
							// Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"choose",false);
						}
					}
				}
			}
		},
		test() {
		  // console.log(`scroll bar update`);
		},
		stepBack(){
			// window.scrollTo(0, 0);
			this.$getTop()
			this.Step --;
		},
		async stepNext(){
			if (this.$refs.form.validate()) {
				// window.scrollTo(0, 0);
				this.$getTop()
				this.Step ++;
			} else {
				// await this.$bit.scrollToErr();
				await this.$scrollToError();
			}
		},
		clickFWXX(value,lh,items2){
		    console.log('房屋信息',items2)
		    this.itemsFWXX = items2;
		    this.itemsFWXX.lh=lh;
		    this.itemsFWXX.tmdj =this.roundFun((items2.nsdj*items2.jzmj)/items2.tnjzmj,2);
		    this.dialogFWXX = true;
		},
		async wybabmChangeFn(e, param){
			if(param){
				this.qqwygl='是';
			}else{
				this.qqwygl='否';
			}
		},
		async jgbawhChangeFn(e, param){
			if(param){
				this.sfsxjgba='是';
			}else{
				this.sfsxjgba='否';
			}
		},
		//销售方式改变
		async xsfsChangeFn(e, param,i) {
			console.log("销售方式", param);
			if (param == "自销") {
				console.log('切换',this.zxdw[0]);
				if(!this.xszhlist[i].zxdw[0].zxfzr_gr[0]){
					this.xszhlist[i].zxdw[0].zxfzr_gr=[{
						grxh:'',
						grlb: "自销负责人",
						lx:{
							yddhhm:''
						}
					}]
				}
			} else if (param == "代销") {
				if(!this.xszhlist[i].dxdw[0]){
					this.xszhlist[i].dxdw=[{
						dwlb: "代销单位",
						lx: {
							lxxxdz:'',
							yddhhm:''
						},
						dxfr_gr: {
							grlb: "代销法人",
							lx: {
								yddhhm:''
							}
						},
						dxfzr_gr: [{
							grxh:'',
							grlb: "代销负责人",
							lx: {
								yddhhm:''
							}
						}]
					}]
				}
				if(this.xszhlist[i].dxdw[0].dxfzr_gr.length==0){
					this.xszhlist[i].dxdw[0].dxfzr_gr=[{
						grxh:'',
						grlb: "代销负责人",
						lx: {
							yddhhm:''
						}
					}]
				}
				
			} 
		},
			//添加人
		addNew(value,zindex,zzindex,zzzindex) {
			if (value == 1) {
				this.xszhlist[zindex].zxdw[0].zxfzr_gr.push({
					grxh:'',
					grlb: "自销负责人",
					lx:{
						yddhhm:''
					}
				})
			}else if(value == 2){
				this.xszhlist[zindex].dxdw.push(
					{
						dwlb: "代销单位",
						lx: {
							lxxxdz:'',
							yddhhm:''
						},
						dxfr_gr: {
							grlb: "代销法人",
							lx: {
								yddhhm:''
							}
						},
						dxfzr_gr: [{
							grxh:'',
							grlb: "代销负责人",
							lx: {
								yddhhm:''
							}
						}]
					},
				)
			}else if(value == 3){
				this.xszhlist[zindex].dxdw[zzindex].dxfzr_gr.push(
					{
						grxh:'',
						grlb: "代销负责人",
						lx: {
							yddhhm:''
						}
					}
					
				)
			}
		},
		//删除
		async delFn(value,i,dwIndex,grxh) {
			let dfn = {};
			let zjmc;
			if (value == 1) {
				dfn = this.xszhlist[i].zxdw[dwIndex].zxfzr_gr;
				if (dfn.length > 1) {
					dfn.splice(grxh, 1);
					console.log(dfn);
				} else {
					this.$confirm("不能再少了!", [{
						text: "知道了",
					}, ]);
				}
			}
			if (value == 2) {
				dfn = this.xszhlist[i].dxdw;
				if (dfn.length > 1) {
					dfn.splice(i, 1);
					console.log(dfn);
				} else {
					this.$confirm("不能再少了!", [{
						text: "知道了",
					}, ]);
				}
			}
			if (value == 3) {
				dfn = this.xszhlist[i].dxdw[dwIndex].dxfzr_gr;
				if (dfn.length > 1) {
					dfn.splice(grxh, 1);
					console.log(dfn);
				} else {
					this.$confirm("不能再少了!", [{
						text: "知道了",
					}, ]);
				}
			}
			
		},
		async xzqhByBdcdyh(){
			for(let l = 0;this.jsxmData.length > l; l++){
				console.log('行政区划1',this.jsxmData[l].qx);
				if(this.jsxmData[l].qx&&this.jsxmData[l].qx.length==6&&typeof +this.jsxmData[l].qx == 'number'){
					this.jsxmData[l].sheng = this.jsxmData[l].qx.substring(0,2)+'0000';
					this.jsxmData[l].shi = this.jsxmData[l].qx.substring(0,4)+'00';
					this.jsxmData[l].qx = this.jsxmData[l].qx.substring(0,6)+'';
				}
			}
		},

		async getBusinessData(dwlb,dwqch,zjlb,zjhm){
			this.jdrDataz=[];
			await this.$http.post("getBusinessData", {"dwlb":dwlb,"dwqch":dwqch,"zjlb":zjlb,"zjhm": zjhm}).then(async res => {
				console.log(res);
				let resq = res.qyxx[0]
				let gr = {};
				gr.grqch = resq.dwqch;
				gr.zjhm = resq.zjhm;
				//gr.kfqyzzdjzshm = resq.zzzjhm;
				gr.zzzjhm = resq.zzzjhm;
				gr.zzzjqc=resq.zzzjqc;
				gr.zzsx1rq = resq.zzsx1rq;
				gr.zzsx2rq = resq.zzsx2rq;
				gr.qydhhm = resq.dh;
				gr.qydz = resq.lxxxdz;
				this.jdrDataz.push(gr);
				this.fr.grqch = resq.frqch;
				this.fr.zjhm = resq.frzjhm;
				this.fr.lx.yddhhm = resq.frlxdh;
				this.fr.lx.yx = resq.fryx;
				
				
				this.dlr.grqch =this.grInfo.grqch;
				this.dlr.zjhm =this.grInfo.zjhm;
				this.dlr.lx.yddhhm =this.grInfo.lxdh;
				
				console.log("this.zxdw",this.zxdw);
				
				this.zxdw[0].dwqch =this.grInfo.dwinfo.dwqch;
				this.zxdw[0].zjhm =this.grInfo.dwinfo.zjhm;
				this.zxdw[0].lx.lxxxdz =resq.lxxxdz;
				this.zxdw[0].lx.yddhhm =resq.dh;
				this.zxdw[0].zxfr_gr.grqch =resq.frqch;
				this.zxdw[0].zxfr_gr.zjhm = resq.frzjhm;
				this.zxdw[0].zxfr_gr.lx.yddhhm =resq.frlxdh;

				await this.$loading.hide();
			}).catch(async err => {
				await this.$loading.hide();
			});
		},
		//初始化
		async init1() {
			this.Step = 0;
			this.ywxh = this.$route.query.ywxh;
			this.zjlbLoadSt= '';
			this.htwh = null;
			this.ywbh = '';
			this.jdrData = [];
			this.zjlbData = [];
			this.jdqlData = [];
			this.jsxmData = [{}];
			this.gytdData = [{}];
			this.ysjbqkData=[{}];
			

			if(JSON.parse(window.localStorage.getItem('tempSelectList'))){
				this.qllxData = JSON.parse(window.localStorage.getItem('tempSelectList')).qllx;
				this.qlxzData = JSON.parse(window.localStorage.getItem('tempSelectList')).qlxz;
			}

			this.zhlist = JSON.parse(this.$bit.storage.getItem('_choosedArr'));
			if(this.xmData){
				let s = this.xmData; 
				s.xh = null;
				this.jsxmData = [s];
				console.log("建设项目信息=====",this.jsxmData)
				console.log("幢信息====",this.zhlist)
			}
			var a;
			for(let i = 0; this.zhlist.length > i; i++){
				
				this.ghbmxmmc=this.zhlist[0].xmmc;
				this.ghbmlh=this.zhlist[0].lh;
				
				a = this.$bit.housesGroupFn(this.zhlist[i].hlist).dy;
				this.zhlist[i].hlist = a
				
				for(let l = 0; this.zhlist[i].hlist.length > l; l++){
					for(let j = 0; this.zhlist[i].hlist[l].c.length > j; j++){
						for(let k = 0; this.zhlist[i].hlist[l].c[j].h.length > k; k++){
							Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"chooseFang",false);
							this.bcysts++;
							this.bcysmj += this.zhlist[i].hlist[l].c[j].h[k].jzmj;
						}
					}
					this.danyuanIndex[i]=0
					this.allChoose[i]=false
				}
			}
			this.bcysmj = this.roundFun(this.bcysmj,2)
			
			
			
			console.log("this.zhlist",this.zhlist)
			
			
			//必须得登录
			if(!this.$bit.storage.getItem('isToken')){
				this.$confirm('你还没有登陆,请先登录。015HZJ',[{text:'知道了'}])
				return false;
			}

			//获取将登人从getSession
			if(this.jdrData.length == 0){
				await this.$http.get("/v1/user/getSession").then(res => {
					console.log("res");
					console.log(res);
					let aaa = {};
					if(res.dwinfo){
						aaa.grlb = "受让方";
						aaa.grqch = res.dwinfo.dwqch;
						aaa.zjhm = res.dwinfo.zjhm;
						aaa.zjlb = res.dwinfo.zjlb;
						aaa.lxdh = res.dwinfo.lxdh;
						aaa.wxno = res.userinfo.wxno;
					}else{
						aaa.grlb = "受让方";
						aaa.grqch = res.userinfo.grqch;
						aaa.zjhm = res.userinfo.zjhm;
						aaa.zjlb = res.userinfo.zjlb;
						aaa.lxdh = res.userinfo.lxdh;
						aaa.wxno = res.userinfo.wxno;
					}
					this.jdrData.push(aaa);
					this.jdrDatax = this.jdrData;
					this.getBusinessData('开发企业',aaa.grqch,aaa.zjlb,aaa.zjhm);
					this.baseInfo();
				}).catch(err=>{
					console.log(err);
				});
			}
			//根据将登人来添加物权(物权放到将登人里面)
			// this.jdqlData = [];
			for(let i = 0; this.jdrData.length > i; i++){
				this.jdrData[i].gyqkArr = ["单独所有"];
				this.jdrData[i].gyqk = "单独所有";
				this.jdrData[i].qlqsrq = null;
				this.jdrData[i].qljsrq = null;
				this.jdrData[i].qllx = '';
				this.jdrData[i].qlxz = '';
				
				//抵押信息
				this.jdrData[i].djywzmzshm='';
				this.jdrData[i].pgjg=null;
				this.jdrData[i].cjjg=null;
				this.jdrData[i].wqqk='';
				this.jdrData[i].sm='';
				this.jdrData[i].fkfs='';
				this.jdrData[i].htsxrq=null;
				this.jdrData[i].htzzrq=null;
				
			}
			await this.init();
			await this.goNextFn();
		},
	
		//初始化
		async init() {
			this.ywxh = this.$route.query.ywxh;
			console.log('this.ywxh',this.ywxh)
			this.htwh = null;
			this.ywbh = '';
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					console.log(125423,this.ywdy)
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.ywdy);
						this.ifShow = true;
						await this.$loading.hide();
					}
					this.selectYwxl = this.ywdy.ywdy.ywdyxh;
				}).catch(async err => {
					await this.$loading.hide();
				});

			//获取角色数据
			let data = {};
			data.qllb = '所有权';
			await this.$api.getGrlbDic(data).then(res=>{
				this.grlbOpts = res;
			})
		},
	
		//生成业务
		/* async saveCreatYwFn(callback) {
			this.baocunFunc(callback,1) 
		}, */
		//保存业务
		async saveFn(callback) {
			this.baocunFunc(callback,2) 
		},
		//提交业务
		async savesubmitFn(callback) {
			this.baocunFunc(callback,3) 
		},
		
		//保存方法
		async baocunFunc(callback,bacunvalue) {
			await document.activeElement.blur();
			console.log("====bacunvalue",bacunvalue)
			/* if (this.$refs.form.validate()) { */
				await this.$loading.show();
				
				if (callback == void 0) {
					callback = () => {};
				}
				//组装数据
				let data = {};
				data.ywbh = this.ywbh;
				data.ywxh = this.ywxh;
					//活动
				data.hd = {};
				data.hd.ywxlxh = this.selectYwxl;  //业务序号细类
				data.businessinfo = {};
			
				data.businessinfo.ysfainfo = {};
				data.businessinfo.ysfainfo.jsxm=this.jsxmData;
				data.businessinfo.ysfainfo.ystdz=this.gytdData;
				//data.businessinfo.ysfainfo.ystdz=[this.zd];
				//data.businessinfo.ysfainfo.ysjbqk=this.ysjbqkData;
			
					//将登人
				data.jd_gr = [];
				for(let i = 0;this.jdrData.length > i; i++){
					let aaa = {};
					// data.jd_gr.qllb = this.ywdy.hddy.hdczqllb;//"所有权"
					aaa.qllb = "所有权";//"所有权"
					aaa.grlb = this.jdrData[i].grlb;//单位类别
					aaa.grqch = this.jdrData[i].grqch;//单位全称
					aaa.zjlb = this.jdrData[i].zjlb;//证件类别
					aaa.zjhm = this.jdrData[i].zjhm;//证件号码
					aaa.lxdh = this.jdrData[i].lxdh;//联系电话
					aaa.wxno = this.jdrData[i].wxno;
					aaa.dwxh = this.jdrData[i].dwxh;
					data.jd_gr.push(aaa);
				}
				
				
				let grlist = [];
				this.fr.grqch ? grlist.push(this.fr) : '';
				this.dlr.grqch ? grlist.push(this.dlr) : '';
				
				
				data.businessinfo.ysfainfo.grList = grlist;
			
				
				let dwlist = [];
				//物业企业涉及信息处理
				if(this.wyfwqy.dwqch && this.wyfwqy.zjhm){
					this.wyfwqy.ywbh=this.ywbh;
					dwlist.push(this.wyfwqy) 
				}
				if(this.wybabm.dwqch){
					this.wybabm.ywbh=this.ywbh;
					dwlist.push(this.wybabm) 
				}
				if(this.wyxpqy.dwqch){
					this.wyxpqy.ywbh=this.ywbh;
					dwlist.push(this.wyxpqy) 
				}
			
				
				//开发企业信息保存
				let aaa={}
				for(let i = 0; this.jdrDataz.length > i; i++){
					aaa.dwlb='开发企业';
					aaa.ywbh=this.ywbh;
					aaa.dwqch= this.jdrDataz[i].grqch;
					aaa.dwxh=this.jdrDataz[i].dwxh;
					aaa.zjhm=this.jdrDataz[i].zjhm;
					aaa.zzzjhm=this.jdrDataz[i].zzzjhm;
					aaa.zzzjqc=this.jdrDataz[i].zzzjqc;
					aaa.zzsx1rq=this.jdrDataz[i].zzsx1rq;
					aaa.zzsx2rq=this.jdrDataz[i].zzsx2rq;
					let lxxx={}
					lxxx.yddhhm=this.jdrDataz[i].qydhhm;
					lxxx.lxxxdz=this.jdrDataz[i].qydz;
					aaa.lx=lxxx;
				}
				dwlist.push(aaa);
				
				for (var i = 0; i < this.xszhlist.length; i++) {
						
					if(this.xszhlist[i].zxdw){
						for(let j = 0; this.xszhlist[i].zxdw.length > j; j++){
							if(this.xszhlist[i].zxdw[j].dwqch && this.xszhlist[i].zxdw[j].zjhm){
								let zx_dw={}
								zx_dw=this.xszhlist[i].zxdw;
								let grinfo=[];
								grinfo.push(this.xszhlist[i].zxdw[j].zxfr_gr)
								if(this.xszhlist[i].zxdw[j].zxfzr_gr){
									for(let k = 0; this.xszhlist[i].zxdw[j].zxfzr_gr.length > k; k++){
										if(this.xszhlist[i].zxdw[j].zxfzr_gr[k].grqch){
											grinfo.push(this.xszhlist[i].zxdw[j].zxfzr_gr[k])
										}
									}
								}
								zx_dw[0].gr=grinfo;
								zx_dw[0].shm=this.zhlist[i].lh
								dwlist.push(zx_dw[0]);
							}
						} 
					}
					
					//代销单位保存处理
					if(this.xszhlist[i].dxdw){
						for(let j = 0; this.xszhlist[i].dxdw.length > j; j++){
							if(this.xszhlist[i].dxdw[j].dwqch && this.xszhlist[i].dxdw[j].zjhm){
								let dx_dw;
								dx_dw=this.xszhlist[i].dxdw[j];
								let grinfo=[];
								
								if(this.xszhlist[i].dxdw[j].dxfzr_gr){
									for(let k = 0; this.xszhlist[i].dxdw[j].dxfzr_gr.length > k; k++){
										if(this.xszhlist[i].dxdw[j].dxfzr_gr[k].grqch){
											grinfo.push(this.xszhlist[i].dxdw[j].dxfzr_gr[k])
										}
									}
									grinfo.push(this.xszhlist[i].dxdw[j].dxfr_gr);
									console.log(dx_dw)
									dx_dw.gr = []
									dx_dw.gr = grinfo;
									dx_dw.shm=this.zhlist[i].lh
								}
								dwlist.push(dx_dw);
							}
						}
					}
				}
				console.log(dwlist)
				
				data.businessinfo.ysfainfo.dwList = dwlist;
				
				
					//将登权利（从将登人里面取得）
				data.jd_ql = {};
				data.jd_ql.syq = [];
				for(let i = 0; this.jdrData.length > i; i++){
					if(this.jdrData[i].grlb == "受让方"){//该个人是受让方才添加权利
						let syq = {};
						syq.grqch = this.jdrData[i].grqch;
						syq.zjhm = this.jdrData[i].zjhm;
						syq.qllx = this.jdrData[i].qllx;
						syq.qlxz = this.jdrData[i].qlxz;
						syq.qllb = "所有权";
						syq.qljsrq = this.jdrData[i].qljsrq;
						syq.qlqsrq = this.jdrData[i].qlqsrq;
						syq.gyqk = "单独所有";
						syq.bcysmj = this.bcysmj;
						syq.bcysts = this.bcysts;
						
						//抵押信息
						syq.djywzmzshm=this.jdrData[i].djywzmzshm;
						syq.pgjg=this.jdrData[i].pgjg;
						syq.cjjg=this.jdrData[i].cjjg;
						syq.wqqk = this.jdrData[i].wqqk;
						syq.sm=this.jdrData[i].sm;
						syq.fkfs=this.jdrData[i].fkfs;
						syq.htsxrq=this.jdrData[i].htsxrq;
						syq.htzzrq=this.jdrData[i].htzzrq;
						
						data.jd_ql.syq.push(syq);
					}
				}
			
			
					//将登房
				data.jd_f = {};
				let zlist = this.zhlist
				
				for(let i = 0; zlist.length > i; i++){
					// console.log(zlist)
					let hlist = [];
					zlist[i].xqyh = zlist[i].xq
					for(let k = 0; this.zxhItems.length > k; k++){
						zlist[i].zxh=parseInt(this.zxhItems[k].zxh);
					}
					
					for(let j = 0; zlist[i].hlist.length > j; j++){
						for(let k = 0; zlist[i].hlist[j].c.length > k; k++){
							for(let l = 0; zlist[i].hlist[j].c[k].h.length > l; l++){
								zlist[i].hlist[j].c[k].h[l].zxh=zlist[i].zxh
								hlist.push(zlist[i].hlist[j].c[k].h[l])
							}
						}
					}
					
					zlist[i].hlist = hlist
				}
				
				data.jd_f.zhlist = zlist;
				data.zjr = [];
				console.log("data---------")
	
				console.log(data)
				await this.$api.saveData(data).then(async res => {
						this.ywbh = res;
						if(bacunvalue==2){
							await this.queryDetail(res);
						}
						await this.$message.success('保存成功!');
						callback();
						
					}).catch(async err => {
						for(let i = 0; data.jd_f.zhlist.length > i; i++){
							var a = this.$bit.housesGroupFn(data.jd_f.zhlist[i].hlist).dy;
							data.jd_f.zhlist[i].hlist = a
						}
						await this.$loading.hide();
					});
			/* } else {
				// await this.$bit.scrollToErr();
				await this.$scrollToError();
			} */
		},
		

		//生成业务
		async saveCreatYwFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				if (callback == void 0) {
					callback = () => {};
				}
				//组装数据
				let data = {};
				data.ywbh = this.ywbh;
				data.ywxh = this.ywxh;
					//活动
				data.hd = {};
				data.hd.ywxlxh = this.selectYwxl;  //业务序号细类
				data.businessinfo = {};
			
				data.businessinfo.ysfainfo = {};
				data.businessinfo.ysfainfo.jsxm=this.jsxmData;
				data.businessinfo.ysfainfo.ystdz=this.gytdData;
				//data.businessinfo.ysfainfo.ystdz=[this.zd];
				data.businessinfo.ysfainfo.ysjbqk=this.ysjbqkData;
		
				let grlist = [];
				this.fr.grqch ? grlist.push(this.fr) : '';
				this.dlr.grqch ? grlist.push(this.dlr) : '';
					
				data.businessinfo.ysfainfo.grList = grlist;
		
				let dwlist = [];
				//开发企业信息保存
				let aaa={}
				for(let i = 0; this.jdrDataz.length > i; i++){
					aaa.dwlb='开发企业';
					aaa.dwqch= this.jdrDataz[i].grqch;
					aaa.zjhm=this.jdrDataz[i].zjhm;
					aaa.zzzjhm=this.jdrDataz[i].zzzjhm;
					aaa.zzzjqc=this.jdrDataz[i].zzzjqc;
					aaa.zzsx1rq=this.jdrDataz[i].zzsx1rq;
					aaa.zzsx2rq=this.jdrDataz[i].zzsx2rq;
					let lxxx={}
					lxxx.yddhhm=this.jdrDataz[i].qydhhm;
					lxxx.lxxxdz=this.jdrDataz[i].qydz;
					aaa.lx=lxxx;
				}
				dwlist.push(aaa);
				
				//自销单位保存处理
				console.log("初始化",this.zxdw)
				for(let i = 0; this.zhlist.length > i; i++){
					if(this.zxdw[0].dwqch && this.zxdw[0].zjhm){
						console.log("this.zhlist[i].lh",this.zhlist[i].lh);
						let zx_dw={}
						zx_dw=JSON.parse(JSON.stringify(this.zxdw[0])) ;
						let grinfo=[];
						grinfo.push(this.zxdw[0].zxfr_gr)
						zx_dw.gr=grinfo;
						zx_dw.shm=this.zhlist[i].lh;
						dwlist.push(zx_dw);
					}
				}
				
				
				data.businessinfo.ysfainfo.dwList = dwlist;
		
		
					//将登人
				data.jd_gr = [];
				for(let i = 0;this.jdrData.length > i; i++){
					let aaa = {};
					// data.jd_gr.qllb = this.ywdy.hddy.hdczqllb;//"所有权"
					aaa.qllb = "所有权";//"所有权"
					aaa.grlb = this.jdrData[i].grlb;//单位类别
					aaa.grqch = this.jdrData[i].grqch;//单位全称
					aaa.zjlb = this.jdrData[i].zjlb;//证件类别
					aaa.zjhm = this.jdrData[i].zjhm;//证件号码
					aaa.lxdh = this.jdrData[i].lxdh;//联系电话
					aaa.wxno = this.jdrData[i].wxno;
					data.jd_gr.push(aaa);
				}
			
					//将登权利（从将登人里面取得）
				data.jd_ql = {};
				data.jd_ql.syq = [];
				for(let i = 0; this.jdrData.length > i; i++){
					if(this.jdrData[i].grlb == "受让方"){//该个人是受让方才添加权利
						let syq = {};
						syq.grqch = this.jdrData[i].grqch;
						syq.zjhm = this.jdrData[i].zjhm;
						syq.qllx = this.jdrData[i].qllx;
						syq.qlxz = this.jdrData[i].qlxz;
						syq.qllb = "所有权";
						syq.qljsrq = this.jdrData[i].qljsrq;
						syq.qlqsrq = this.jdrData[i].qlqsrq;
						syq.gyqk = "单独所有";
						syq.bcysmj = this.bcysmj;
						syq.bcysts = this.bcysts;
						
						//抵押信息
						syq.djywzmzshm=this.jdrData[i].djywzmzshm;
						syq.pgjg=this.jdrData[i].pgjg;
						syq.cjjg=this.jdrData[i].cjjg;
						syq.wqqk = this.jdrData[i].wqqk;
						syq.sm=this.jdrData[i].sm;
						syq.fkfs=this.jdrData[i].fkfs;
						syq.htsxrq=this.jdrData[i].htsxrq;
						syq.htzzrq=this.jdrData[i].htzzrq;
						
						data.jd_ql.syq.push(syq);
					}
				}
			
				
					//将登房
				data.jd_f = {};
				let zlist = this.zhlist
				let hxx={};
				//hxx.hdjdydm=zlist[0].hlist[0].c[0].h[0].hdjdydm;
				for(let i = 0; zlist.length > i; i++){
					// console.log(zlist)
					let hlist = [];
					zlist[i].xqyh = zlist[i].xq
					for(let j = 0; zlist[i].hlist.length > j; j++){
						for(let k = 0; zlist[i].hlist[j].c.length > k; k++){
							for(let l = 0; zlist[i].hlist[j].c[k].h.length > l; l++){
								hlist.push(zlist[i].hlist[j].c[k].h[l])
							}
						}
					}
					
					zlist[i].hlist = hlist
				}
				data.jd_f.zhlist = zlist;
				data.zjr = [];
				
				
				
				//行政区划
				//this.xzqhByBdcdyh(hxx.hdjdydm);
				console.log("data---------")
				console.log(data)
				await this.$api.saveData(data).then(async res => {
						this.ywbh = res;
						await this.$loading.show();
						await this.queryDetail(res);
						callback();
						
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				// await this.$bit.scrollToErr();
				await this.$scrollToError();
			}
		},
		
		async queryDetail(ywbh) {
			await this.$api.queryDetailData({ywbh:ywbh}).then(async res1=>{
				console.log("queryDetailData");
				console.log(res1);
				this.zd = res1.businessinfo.ysfaInfo.ystdz[0];
				this.zxhItems=res1.jd_f.zhlist;
				this.zhlist=res1.jd_f.zhlist;
				
				this.xszhlist = []
				for (var i = 0; i < this.zhlist.length; i++) {
						this.xszhlist.push({
						zxdw: [{
							dwlb: "自销单位",
							lx: {},
							zxfr_gr:{
								grlb: "自销法人",
								lx:{
									yddhhm:''
								}
							},
							zxfzr_gr:[{
								grxh:'',
								grlb: "自销负责人",
								lx:{
									yddhhm:''
								}
							}]
						}],
						//代销单位
						dxdw:[{
							dwlb: "代销单位",
							lx: {
								lxxxdz:'',
								yddhhm:''
							},
							dxfr_gr: {
								grlb: "代销法人",
								lx: {
									yddhhm:''
								}
							},
							dxfzr_gr: [{
								grxh:'',
								grlb: "代销负责人",
								lx: {
									yddhhm:''
								}
							}]
						}],
					})
				}
				
				let hxx = {};
				hxx.hdjdydm=res1.jd_f.zhlist[0].hlist[0].hdjdydm;
				for (let i in this.zxhItems){
					this.zxhItems[i].zxh+=''
				}
				var a;
				for(let i = 0; this.zhlist.length > i; i++){
					a = this.$bit.housesGroupFn(this.zhlist[i].hlist).dy;
					console.log('aaa',a)
					this.zhlist[i].hlist = a
					this.zxhItems=this.zhlist;
					console.log('bbbb',this.zxhItems)
					
					for(let l = 0; this.zhlist[i].hlist.length > l; l++){
						for(let j = 0; this.zhlist[i].hlist[l].c.length > j; j++){
							for(let k = 0; this.zhlist[i].hlist[l].c[j].h.length > k; k++){
								Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"chooseFang",false);
								Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"choose","true");
								// Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"syq","true");
								this.bcysts++;
								this.bcysmj += this.zhlist[i].hlist[l].c[j].h[k].jzmj;
							}
						}
						this.danyuanIndex[i]=0
						this.allChoose[i]=false
					}
				}
				//行政区划
				
				/* for(let i = 0; this.zhlist.length > i; i++){
					this.ghbmxmmc=this.zhlist[0].xmmc;
					this.ghbmlh=this.zhlist[0].lh;
					var a = this.$bit.housesGroupFn(this.zhlist[i].hlist).dy;
					for(let j = 0; this.zhlist[i].hlist.length > j; j++){
						for(let k = 0; this.zxhItems.length > k; k++){
							for(let f = 0; this.zxhItems[k].hlist.length > f; f++){
								if(this.zhlist[i].hlist[j].fh==this.zxhItems[k].hlist[f].fh){
									this.zhlist[i].hlist[j].hxh=this.zxhItems[k].hlist[f].hxh;
								}
								console.log("hxh",this.zhlist[i].hlist[j].hxh);
							}
						}
					}
					this.zhlist[i].hlist = a
				} */
				
				console.log("查询后处理的幢数据",this.zhlist)
				console.log("幢下拉选择",this.zxhItems);
				this.businessinfo=res1.businessinfo;
				
				
				this.jsxmData=res1.businessinfo.ysfaInfo.jsxm;
				this.gytdData=res1.businessinfo.ysfaInfo.ystdz;
				this.ysjbqkData=res1.businessinfo.ysfaInfo.ysjbqk;
				
				this.xzqhByBdcdyh();
			    //个人处理
				if(res1.businessinfo.ysfaInfo.grList){
					for(let i = 0; res1.businessinfo.ysfaInfo.grList.length > i; i++){
						if(res1.businessinfo.ysfaInfo.grList[i].grlb.indexOf('法定代表人') > -1){
							this.fr = res1.businessinfo.ysfaInfo.grList[i]
						}else if(res1.businessinfo.ysfaInfo.grList[i].grlb.indexOf('负责人') > -1){
							this.fzr = res1.businessinfo.ysfaInfo.grList[i]
						}else if(res1.businessinfo.ysfaInfo.grList[i].grlb.indexOf('代理人') > -1){
							this.dlr = res1.businessinfo.ysfaInfo.grList[i]
						}
					}
				}
				
				//单位处理
				let dw_List = res1.businessinfo.ysfaInfo.dwList;
				if(dw_List){
					console.log(90909,this.xszhlist)
					
					let dxdw=[];
					let zxdw=[];
					
					for (var p = 0; p < this.zhlist.length; p++) {
						let bbb = [];
						let ccc = [];
						
						let s = [];
						
						for(let i = 0; dw_List.length > i; i++){
							
							let aaaa = {}
							if(dw_List[i].dwlb.indexOf('物业服务企业') > -1){
								this.wyfwqy = dw_List[i]
							}else if(dw_List[i].dwlb.indexOf('物业选聘单位') > -1){
								this.wyxpqy = dw_List[i]
							}else if(dw_List[i].dwlb.indexOf('物业备案部门') > -1){
								this.wybabm = dw_List[i]
							}else if(dw_List[i].dwlb.indexOf('开发企业') > -1){
								this.jdrDataz=[];
								let dwxx = {};
								dwxx.grqch=dw_List[i].dwqch;
								dwxx.zjhm=dw_List[i].zjhm;
								dwxx.zzzjhm=dw_List[i].zzzjhm;
								dwxx.zzzjqc=dw_List[i].zzzjqc;
								dwxx.zzsx1rq=dw_List[i].zzsx1rq;
								dwxx.zzsx2rq=dw_List[i].zzsx2rq;
								dwxx.qydhhm=dw_List[i].lx.yddhhm;
								dwxx.qydz=dw_List[i].lx.lxxxdz;
								dwxx.dwxh=dw_List[i].dwxh;
								this.jdrDataz.push(dwxx);
							}
							//自销单位处理
							if(dw_List[i].dwlb=='自销单位' && dw_List[i].shm && (dw_List[i].shm == this.zhlist[p].lh)){
								let ss = {
									dwlb: "自销单位",
									lx: {},
									zxfr_gr:{
										grlb: "自销法人",
										lx:{
											yddhhm:''
										}
									},
									zxfzr_gr:[]
								}
							
								ss.dwqch = dw_List[i].dwqch;
								ss.zjhm = dw_List[i].zjhm;
								ss.dwxh = dw_List[i].dwxh;
								ss.lx.lxxxdz = dw_List[i].lx.lxxxdz;
								ss.lx.yddhhm = dw_List[i].lx.yddhhm;
								ss.shm = dw_List[i].shm;
								
								for(let j = 0; dw_List[i].gr.length > j; j++){
									if(dw_List[i].gr[j].grlb=='自销法人'){
										
										ss.zxfr_gr=dw_List[i].gr[j];
									}
								}
								
								for(let j = 0; dw_List[i].gr.length > j; j++){
									if(dw_List[i].gr[j].grlb=='自销负责人'){
										ss.zxfzr_gr.push(dw_List[i].gr[j]);
									}
								}
							
								this.xszhlist[p].zxdw=[ss];
							}
							
							//代销单位处理
							if(dw_List[i].dwlb=='代销单位' && dw_List[i].shm && dw_List[i].shm == this.zhlist[p].lh){
								let aaa={};
								aaa.dwlb=dw_List[i].dwlb;
								aaa.dwqch=dw_List[i].dwqch;
								aaa.zjhm=dw_List[i].zjhm;
								aaa.dwxh=dw_List[i].dwxh;
								aaa.shm = dw_List[i].shm;
								let lxxx ={};
								lxxx.lxxxdz=dw_List[i].lx.lxxxdz;
								lxxx.yddhhm=dw_List[i].lx.yddhhm;
								aaa.lx=lxxx;
								let bb=[];
								for(let j = 0; dw_List[i].gr.length > j; j++){
									if(aaa.dwqch==dw_List[i].dwqch){
										if(dw_List[i].gr[j].grlb=='代销法人'){
											aaa.dxfr_gr=dw_List[i].gr[j];
										}
										if(dw_List[i].gr[j].grlb=='代销负责人'){
											bb.push(dw_List[i].gr[j]);
										}
									}
								}
								aaa.dxfzr_gr=bb;
								ccc.push(aaa);
							}	
						}
						bbb = s;
						// this.xszhlist[p].zxdw=bbb;
						this.xszhlist[p].dxdw=ccc;
					}
					
				}
				
				
				this.$loading.hide();
				}).catch(async err => {
					console.log("err");
					await this.$loading.hide();
				});
		},
		
		//预览合同
		async goContractFn(ht) {
			await this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + ht.lj) });
		},
		async goNextFn() {
			//保存数据后再跳转
			await this.saveCreatYwFn(async () => {
				await this.queryhtpageFn(async ()=>{
					this.getZjlbFn();
					//this.Step=16;
				});
			});
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback){
			let dqwqlb = '';
			if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
				dqwqlb = '所有权';
			}else{
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`,dqwqlb }).then(async res=>{
				if(res.htwh){
					this.htwh = res.htwh?res.htwh:null;
				}
				if(res.htyl){
					console.log('ht111',res.htyl)
					this.htyl = res.htyl ? res.htyl : null;
				}
				callback();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//获取资料上传列表
		async getZjlbFn() {
			await this.$loading.show();
			await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
				console.log(78999,res)
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				})
				.catch(async err => {});
		},
		//提交
		async submitFn(){
			await document.activeElement.blur();
			//if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.savesubmitFn(async () => {
					await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
						await this.$loading.show();
						this.tiTiaoData();
					});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			/* } else {
				await this.$scrollToError();
			} */
		},
	
		async tiTiaoData(){
			await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
				await this.$loading.hide();
				await this.$message.success('提交成功!');
				this.$bit.router.replace('/index');
			}).catch(err=>{this.$loading.hide();});
		},


		
		chooseWu(){
			this.$message.error("该房屋不能选择！");
		},
		chooseFangHao2(zh1Index,Hdjdydm,index1,index2){//單選
			if(this.hasChoose){
			this.chooseFangBt(zh1Index,"fang",index1,index2);
			}else{
			this.$router.push({
				path: "/apply",
				query:{ hdjdydm:Hdjdydm, ...this.$route.query}
			});
			}
		
		},
		chooseFangBt(zh1Index,type,louCengIndex,fangIndex){
			if(type == "all")
			{
				if(this.allChoose[zh1Index]){
					for(let i = 0; this.zhlist[zh1Index].hlist.length > i; i++){
						for(let j = 0; this.zhlist[zh1Index].hlist[i].c.length > j; j++){
							for(let k = 0; this.zhlist[zh1Index].hlist[i].c[j].h.length > k; k++){
								if( this.zhlist[zh1Index].hlist[i].c[j].h[k].syq != 'true' ){//未做过预售许可的才能被点击
									if(this.zhlist[zh1Index].hlist[i].c[j].h[k].chooseFang){//是要取消，所以要从打勾的数组中去掉
										for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
											if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhlist[zh1Index].hlist[i].c[j].h[k].hdjdydm){
												this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
												break;
											}
										}
									}
									Vue.set(this.zhlist[zh1Index].hlist[i].c[j].h[k],"chooseFang",false);
								}
		
							}
						Vue.set(this.zhlist[zh1Index].hlist[i].c[j],"chooseLouCeng",false);
						}
					}
					this.allChoose[zh1Index] = false;
				}else{
					for(let i = 0; this.zhlist[zh1Index].hlist.length > i; i++){
						for(let j = 0; this.zhlist[zh1Index].hlist[i].c.length > j; j++){
							for(let k = 0; this.zhlist[zh1Index].hlist[i].c[j].h.length > k; k++){
								if( this.zhlist[zh1Index].hlist[i].c[j].h[k].syq != 'true' ){//未做过预售许可的才能被点击
									if(!this.zhlist[zh1Index].hlist[i].c[j].h[k].chooseFang){
										this.choosedArr[this.choosedArrIndex].hlist.push(this.zhlist[zh1Index].hlist[i].c[j].h[k]);
									}
									Vue.set(this.zhlist[zh1Index].hlist[i].c[j].h[k],"chooseFang",true);
								}
							}
							Vue.set(this.zhlist[zh1Index].hlist[i].c[j],"chooseLouCeng",true);
						}
					}
					this.allChoose[zh1Index] = true;
				}
			}
			if(type == "danyuan")
			{
				if(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].chooseDanYuan){
					for(let i = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c.length > i; i++){
						for(let j = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h.length > j; j++){
							if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].syq != 'true' ){//未做过预售许可的才能被点击
								if(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].chooseFang){
									for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
										if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].hdjdydm){
											this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
											break;
										}
									}
								}
								Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j],"chooseFang",false);
							}
						}
						Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i],"chooseLouCeng",false);
					}
					Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]],"chooseDanYuan",false);
				}else{
					for(let i = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c.length > i; i++){
						for(let j = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h.length > j; j++){
							if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].syq != 'true' ){//未做过预售许可的才能被点击
								if(!this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].chooseFang){
									this.choosedArr[this.choosedArrIndex].hlist.push(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j]);
								}
								Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j],"chooseFang",true);
							}
						}
						Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i],"chooseLouCeng",true);
					}
					Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]],"chooseDanYuan",true);
				}
			}
			if(type == "ceng")
			{
				if(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].chooseLouCeng){
					for(let i = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h.length > i; i++){
						if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].syq != 'true' ){//未做过预售许可的才能被点击
							if(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].chooseFang){
								for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
									if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].hdjdydm){
										this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
										break;
									}
								}
							}
							Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i],"chooseFang",false);
						}
					}
					Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex],"chooseLouCeng",false);
				}else{
					for(let i = 0; this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h.length > i; i++){
						if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].syq != 'true' ){//未做过预售许可的才能被点击
							if(!this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].chooseFang){
								this.choosedArr[this.choosedArrIndex].hlist.push(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i]);
							}
							Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i],"chooseFang",true);
						}
					}
					Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex],"chooseLouCeng",true);
				}
			}
			if(type == "fang"){
				if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].syq != 'true' ){//未做过预售许可的才能被点击
					if(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].chooseFang){
						for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
							if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].hdjdydm){
								this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
								break;
							}
						}
						Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex],"chooseFang",false);
					}else{
						Vue.set(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex],"chooseFang",true);
						this.choosedArr[this.choosedArrIndex].hlist.push(this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex]);
					}
				}
		
			}
		},
		moveLeft(zh1Index){
			this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft - 88;
		},
		moveRight(zh1Index){
			this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft + 88;
		},
		add(i){
			if(this.zhlist[i].hlist.length < 2){//单元数量少于2时，不切换
				return;
			}
			this.carouselModel++;
		
			if( (this.danyuanIndex[i] + 1) == this.zhlist[i].hlist.length){
				this.danyuanIndex[i] = 0;
			}else{
				this.danyuanIndex[i]++;
			}
			
		},
		reduce(i){
			if(this.zhlist[i].hlist.length < 2){//单元数量少于2时，不切换
				return;
			}
			
			if(this.carouselModel == 0){
				this.carouselModel = this.zhlist[i].hlist.length - 1;
			}else{
				this.carouselModel --;
			}
			if( this.danyuanIndex[i] == 0){
				this.danyuanIndex[i] = this.zhlist[i].hlist.length - 1;
			}else{
				this.danyuanIndex[i]--;
			}
			// this.danYuanHao = this.zhlist[i][this.danyuanIndex[i]].dy;
		},
		openQuick(i){
			if(this.choosedArr[0].hlist.length != 0){
				this.dialog = !this.dialog;
				this.zh1Ix = i;
			} else {
				this.$message.error("请选择房屋!");
			}
		},
		async uploadFile1(e,zhlist,zh1Index){
			let file = e.target.files;
			file.forEach( (v) => {
				if (v.type.split("/")[1].indexOf('sheet')!=-1||v.type.split("/")[1].indexOf('excel')!=-1) {
			      let reader = new FileReader();
			      reader.readAsDataURL(v);
			      const that = this;
			      reader.onload = async function () {
			        that.valueUrl = this.result;
			        await that.$http
			          .post("/saveHuNsdjByBatchImport", {
			            ywbh: that.ywbh,
			            fileName: v.name,
			            fileData: that.valueUrl.split(",")[1]
			          }).then((res) => {
						  console.log("res",res);
						  console.log("this.zhlist",that.zhlist);
						  let zlist = that.zhlist;
						  if(res.hList){
							 for(let i = 0; zlist.length > i; i++){
								for(let j = 0; zlist[i].hlist.length > j; j++){
									for(let k = 0; zlist[i].hlist[j].c.length > k; k++){
										for(let l = 0; zlist[i].hlist[j].c[k].h.length > l; l++){
											for(let f = 0; res.hList.length > f; f++){
												if(zlist[i].hlist[j].c[k].h[l].hdjdydm==res.hList[f].hdjdydm){
													console.log("===4=====",4);
													zlist[i].hlist[j].c[k].h[l].nsdj = res.hList[f].nsdj;
													that.allChoose[zh1Index] = true;
													//that.chooseFangBt(zh1Index,"all");
												}
											}
										}
									}
								}
							 }
							 that.$message.success('导入成功!');
						  }
			          });
			      };
			  } else {
			    this.$message.error("上传格式不正确.014MDX");
			  }
			});
		},
		copy() {
			var copycode = document.getElementById("form_tone");
			copycode.select(); // 选择对象
			document.execCommand("Copy"); // 执行浏览器复制命令
			this.$message.success("链接复制成功!");
		},
		exportExcel(zxh){
			console.log('zxh',zxh)
			
			this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=1203_ywbh:${this.ywbh}_zxh:${zxh}`
			console.log('allurl',this.allurl)
			
			function checkMobile() {
				var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
						"Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
						"MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
						"Opera Mini", "Opera Mobi",
						"Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
						"SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
						"Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
				var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
				var user_agent = navigator.userAgent.toString();
				for (let i = 0; i < pda_user_agent_list.length; i++) {
					if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
						return true;
					}
				}
				var appName = navigator.appName.toString();
				for (let i = 0; i < pda_app_name_list.length; i++) {
					if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
						return true;
					}
				}
				return false;
			}
			if (checkMobile()) {
				//移动端------
				let u = navigator.userAgent;
				let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
				let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
				if(isAndroid){
					//这个是安卓操作系统
					window.location.href = this.allurl;
				}
				if(isIOS){
				  //这个是ios操作系统
				  this.dialog_xiazai = true;//使用复制链接的方法
				}
			}else {
				//pc端------------
				window.open(this.allurl);
			}
		},
		quickCreate(value){
			
			this.$refs.form_piliang.validate()
			if (this.valid_piliang) {
				let changeData = {
					hxh:[],
				}
				for(let i = 0; this.choosedArr.length > i; i++){
					for(let j = 0; this.choosedArr[i].hlist.length > j; j++){
						if(value==1){
							this.choosedArr[i].hlist[j].bkslb = this.bkslb;
						}else{
							this.choosedArr[i].hlist[j].nsdj = this.nsdj;
							this.choosedArr[i].hlist[j].nszj = this.roundFun(this.nsdj * this.choosedArr[i].hlist[j].jzmj,2);
							this.choosedArr[i].hlist[j].tmdj = this.roundFun((this.nsdj * this.choosedArr[i].hlist[j].jzmj)/this.choosedArr[i].hlist[j].tnjzmj,2);
						}
						changeData.hxh.push(this.choosedArr[i].hlist[j].hxh)
					}
					this.choosedArr[i].hlist=[];
				}
				if(value==1){
					changeData.bkslb = this.bkslb
					console.log(changeData)
					this.$http.post("/updateYsxkBkslb", changeData)
				}else{
					changeData.nsdj = this.nsdj
					console.log(changeData)
					this.$http.post("/updateYsxkNsdj", changeData)
				}
				this.removeChoosed()
				console.log('mm',this.choosedArr)
				this.dialog = !this.dialog;
			} else {
				// this.$message.error(this.$CT.ERR_NOT_NULL);
			}
		}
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
		margin: 8px auto;
		position: relative;
		margin-bottom: 100px;
	}
	.spanZuoXia{
	  position: absolute;
	  top:50%;
	  bottom: 0;
	  left: 0;
	  right: 50%;
	  background-color: chocolate;
	  z-index: 1;
	  /* opacity:0.8; */
	}
	.spanYouXia{
	  position: absolute;
	  top:50%;
	  bottom: 0%;
	  left: 50%;
	  right: 0;
	  background-color: gold;
	  z-index: 1;
	  /* opacity:0.8; */
	}
	.step-tools{
		position: fixed;
		right:10px;
		bottom: 25%;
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
