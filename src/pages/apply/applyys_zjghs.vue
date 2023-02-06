<template>
	<div class="page-apply-yuShou">
		<!-- 上一步、下一步 -->
		<div class="step-tools">
			<span class="tool" title="上一步" v-if="Step != 0" @click="stepBack"><v-icon>mdi-arrow-left</v-icon></span>
			<span class="tool_none" title="上一步" v-else></span>
			<span class="tool" title="下一步" v-if="(Step != 3)&&(this.ywbh == '') || (Step != 3)&&(!htwh&&(this.ywbh != '')) || (Step != 4)&&(htwh&&(this.ywbh != ''))" @click="stepNext"><v-icon>mdi-arrow-right</v-icon></span>
			<span class="tool_none" title="上一步" v-else></span>
		</div>
		<div class="step">
			<div>
				<v-tabs v-model="Step" center-active left>
					<v-tabs-slider color="#F6844A"></v-tabs-slider>
					<v-tab :value="0">1.业务</v-tab>
					<v-tab :value="1">2.项目</v-tab>
					<v-tab :value="2">3.商品房</v-tab>
					<v-tab :value="3">4.幢价格</v-tab>
					<v-tab :value="4" v-if="this.ywbh != ''">5.附件上传</v-tab>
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
							<!-- <div class="bit-title"><bit-title title="活动"></bit-title></div> -->
							<div class="modules-content" style="margin-top: 20px;">
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务大类名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select
													label="业务细类名称"
													v-model="ywdy.ywxl[0].ywdyxh"
													:items="ywdy.ywxl"
													itemText="hdmc"
													itemValue="ywdyxh"
												></bit-select>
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
								<template v-if="jdrData.length > 0">
									<div class="bit-title"><bit-title title="企业信息"></bit-title></div>
									<div style="margin-top: 20px;" v-for="(gr, index) in jdrData" :key="'index1_' + index">
										<v-card outlined>
											<!-- <v-btn v-if="jdrData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-select auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" itemValue="dicKey" disabled itemText="dicValue"></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="全称" disabled v-model="gr.grqch"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件名称" disabled v-model="gr.zjlb"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" disabled v-model="gr.zjhm"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系电话" v-model="gr.lxdh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="微信号" v-model="gr.wxno"></bit-input></v-col>
													<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系地址" v-model="gr.lxdz"></bit-input></v-col> -->
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</template>
								<div v-for="(jsxm, index) in jsxmData" :key="'index2_' + index">
									<div class="bit-title"><bit-title title="四证信息"></bit-title></div>
									<v-card outlined >
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设用地规划许可证号" disabled :rules="formRules.NOEmpty" v-model="jsxm.jsydghxkzh" auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="国有土地使用证号码（房地产权证号）" disabled :rules="formRules.NOEmpty" v-model="jsxm.tdsyqzh" auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售楼幢所占土地权利证书号" disabled :rules="formRules.NOEmpty" v-model="jsxm.bcxslzsztdzsh" auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号码" disabled :rules="formRules.NOEmpty" v-model="jsxm.jsgcghxkzh" auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程施工许可证号码" disabled v-model="jsxm.jzgcsgxkzh" auto-grow></bit-input></v-col>
											</v-row>
										</v-card-text>
									</v-card>
									<div class="bit-title"><bit-title title="项目基本信息"></bit-title></div>
									<v-card outlined >
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" disabled v-model="ghbmxmmc" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划部门编制幢号" disabled v-model="ghbmlh" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" disabled  v-model="jsxm.zjlb" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="建设类别" disabled v-model="jsxm.jsfs" :items="[{dickey:'独建',dicvalue:'独建'},{dickey:'主建',dicvalue:'主建'},{dickey:'从建',dicvalue:'从建'}]" itemValue="dickey" itemText="dicvalue"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="对外销售项目名称" disabled  v-model="jsxm.xmmc" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次申请预售的楼盘名称（组团）" disabled v-model="jsxm.xmtgm" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目座落（房地产权证登记的座落）" disabled v-model="jsxm.xmzl"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安机关编制的座落门牌号" disabled  v-model="jsxm.gabzmph" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="占地面积（㎡）" disabled :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="jsxm.zdmj" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑总规模（㎡）" disabled :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="jsxm.jzmj" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总幢数" disabled v-model="jsxm.zzs" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="容积率" disabled :rules="validateRules.mjRulesCanNull" suffix="%" maxlength="10" v-model="jsxm.rjl" clearable auto-grow></bit-input></v-col>
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿地率"  :rules="validateRules.mjRulesCanNull" suffix="%" maxlength="10" v-model="jsxm.lhl" clearable auto-grow></bit-input></v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化率" disabled :rules="validateRules.mjRulesCanNull" suffix="%" maxlength="10" v-model="jsxm.lhl" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权取得方式" disabled  v-model="jsxm.tdsyqqdfs" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地用途" disabled  v-model="jsxm.tdyt" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用年限" disabled  v-model="jsxm.tdsynx" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开工日期" disabled v-model="jsxm.kgrq" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="竣工交付日期" disabled v-model="jsxm.jgrq" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" v-model="jsxm.xh"></bit-input></v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
							</v-card>
						</div>
				</v-form>
			</div>


			<div class="pa-2" v-if="Step == 2">
				<v-form ref="form" lazy-validation>
					<!-- 将登房 -->
					<template v-if="zhlist && zhlist.length > 0">
						<div class="modules-div">
							<!-- <div class="bit-title">
								<bit-title title="幢">
								</bit-title>
							</div> -->
							<v-card flat>
							<!-- <div class="bit-title"><bit-title title="不动产"></bit-title></div> -->
							<div class="modules-content" style="margin-top: 20px;">
								<div class="bit-title"><bit-title title="公共"></bit-title></div>
									<div style="margin-top: 10px;" v-for="(gcgh, index) in gcghData" :key="'index3_' + index">
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" v-model="ghbmxmmc" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划部门编制幢号"  v-model="ghbmlh" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化率"  v-model="gcgh.lhl" :rules="validateRules.mjRulesCanNull" suffix="%" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="楼间集中绿地面积" v-model="gcgh.ljldmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="砖石铺装"  v-model="gcgh.zspzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="区域内市政道路楼间甬路"  v-model="gcgh.szdlmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="车道"  v-model="gcgh.cd" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="地上机动车停车场（个）" :rules="validateRules.mjRulesCanNull" maxlength="10" v-model="gcgh.dstccgs" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" v-model="gcgh.xh"></bit-input></v-col>
											</v-row>
										</v-card-text>
									</div>
								<v-row class="pa-0 ma-0">
									<v-expansion-panels popout>
										<v-expansion-panel v-for="(item,i) in zhlist" :key="i" style="max-width: calc(100% - 5px);margin-top: 10px;">
											<div class="bit-title"><bit-title title="商品房汇总"></bit-title></div>
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" dense disabled v-model="item.xmmc"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划部门编制幢号" dense disabled v-model="item.lh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" dense disabled ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑结构" dense disabled v-model="item.jzjg1"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划用途" dense disabled v-model="item.ghyt1"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装修状态" dense disabled v-model="item.zxzt"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总套数" dense disabled v-model="item.zts"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总层数" dense disabled v-model="item.zcs"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="地上层数" dense disabled v-model="item.dscs"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="地下层数" dense disabled v-model="item.dxcs"></bit-input></v-col>
												</v-row>
											</v-card-text>
									
										</v-expansion-panel>
									</v-expansion-panels>
								</v-row>
							</div>
							</v-card>
						</div>
					</template>	
				</v-form>

			</div>

			<div class="pa-2" v-if="Step == 3">
				<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div class="modules-content">
							<div class="bit-title"><bit-title title="幢价格"></bit-title></div>	
							<div style="margin-top: 10px;" v-for="(zjg, index) in zjgData" :key="'index5_' + index">
								<v-card outlined>
									<v-card-actions v-if="canEdit">
										<v-spacer></v-spacer>
										<v-btn dark color="green" fab x-small @click="addNew(1)"><v-icon size="28">mdi-plus</v-icon></v-btn>
										<v-btn dark color="red" v-if="index>0"  fab x-small @click="delFn(1,index,zjg.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
									</v-card-actions>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称"   v-model="zjg.xmmc" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="规划部门编制幢号"    v-model="zjg.ghzh" :items="zxhItems" item-text="lh" item-value="zxh"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号"    ></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业形态"   v-model="zjg.wyxt" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总建筑面积"   v-model="zjg.zjzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本期申报建面均价"   v-model="zjg.bcjmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本期申报套面均价"   v-model="zjg.bctmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期申报建面均价"   v-model="zjg.sqjmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期申报套面均价"   v-model="zjg.sqtmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期网签建面均价"   v-model="zjg.sqwqjmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期网签套面均价"   v-model="zjg.sqwqtmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="已批预售面积"   v-model="zjg.twyxtsqqk" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="确定该价时间"   v-model="zjg.twyxtpqqk" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开工、竣工是否违约情况"   v-model="zjg.jsdz" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地成本"   v-model="zjg.ttcb" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="万元" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建安成本"   v-model="zjg.jacb" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="万元" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="运营成本"   v-model="zjg.yycb" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="万元" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="应缴税费"   v-model="zjg.yjsf" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="万元" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他"   v-model="zjg.qtfy" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="万元" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘建面均价"   v-model="zjg.kpjmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘套面均价"   v-model="zjg.kptmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="价格折扣优惠情况"   v-model="zjg.jgzkyhqk" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="成交均价增减幅度是否超过10%"   v-model="zjg.sfcc" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开盘均价执行计划开始日期"   v-model="zjg.kpjjzxksrq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开盘均价执行计划结束日期"   v-model="zjg.kpjjzxjsrq" :today="false"></bit-date></v-col>
											
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="zjg.xh"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</div>
						</v-card>
					</div>
				</v-form>
			</div>
			
		<div class="pa-2" v-if="Step == 4&&this.ywbh != ''">
			<v-form ref="form" lazy-validation>
				<!-- 上传资料 拉取-->
				<div class="modules-div" >
					<template v-if="zjlbData && zjlbData.length>0">
						<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
					</template>
				</div>
			</v-form>	
		</div>
		
	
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
			
		</template>
		</div>
	</div>
</template>
<script>
import Vue from 'vue'
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import {nameExit} from './name';
import upLoad from '@/components/uploads/zjdata';
export default {
	components: { upLoad },
	data() {
		return {
			nameExit,
			dialogm1: '',
			dialogFWXX: false,
			itemsFWXX:{
			  ywxl:"",
			},
			allurl:'',
			dialog_xiazai:false,
			fileFirstName:'',
			versionType: window.baseConfig.versionType,
			zh1Ix:null,
			bcysmj:0,
			bcysts:0,
			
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
			selectYwxl:null,
			qllxData: [],
			qlxzData: [],
			zhlist: [],
			qllxValue:"",
			qlxzValue:"",
			jdqlData:[],
			jdrData:[],
			gcghData:[{}],
			zjgData:[{}],
			jsjdData:[{}],
			jsxmData:[],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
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
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if(this.$route.query.paramId){
			this.paramId = this.$route.query.paramId;
			this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
			this.ywxh = this.paramData.ywxh;
			this.zhlist = this.paramData.zh1Arr;
			this.jsxmData.push(this.paramData.jsxmxx);
			console.log('this.jsxmData',this.jsxmData);
			this.grInfo = grInfo;
			await this.init1();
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


		//初始化
		async init1() {
			this.Step = 0;
			this.zjlbLoadSt= '';
			this.htwh = null;
			this.ywbh = '';
			this.jdrData = [];
			this.zjlbData = [];
			this.jdqlData = [];
			this.gcghData = [{}];
			this.zjgData = [{}];
			this.jsjdData = [{}];
		
			if(JSON.parse(window.localStorage.getItem('tempSelectList'))){
				this.qllxData = JSON.parse(window.localStorage.getItem('tempSelectList')).qllx;
				this.qlxzData = JSON.parse(window.localStorage.getItem('tempSelectList')).qlxz;
			}

			// console.log(this.zhlist)
			var a;
			if(this.zhlist){
				for(let i = 0; this.zhlist.length > i; i++){
					this.ghbmxmmc=this.zhlist[0].xmmc;
					this.ghbmlh=this.zhlist[0].lh;
				}
			}
			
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
						aaa.grlb = "出让方";
						aaa.grqch = res.dwinfo.dwqch;
						aaa.zjhm = res.dwinfo.zjhm;
						aaa.zjlb = res.dwinfo.zjlb;
						aaa.lxdh = res.dwinfo.lxdh;
						aaa.wxno = res.userinfo.wxno;
					}else{
						aaa.grlb = "出让方";
						aaa.grqch = res.userinfo.grqch;
						aaa.zjhm = res.userinfo.zjhm;
						aaa.zjlb = res.userinfo.zjlb;
						aaa.lxdh = res.userinfo.lxdh;
						aaa.wxno = res.userinfo.wxno;
					}
					this.jdrData.push(aaa);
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
			}
			await this.init();
			await this.goNextFn();
		},
		async baseInfo() {
			this.gcghData[0].jsdw = this.jdrData[0].grqch;
			
		},
		//初始化
		async init() {
			this.htwh = null;
			this.ywbh = '';
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					console.log(125423,this.ywdy)
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.ywdy);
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
				//this.grlbOpts = res;
				this.grlbOpts = [{dicValue: "出让方", dicKey: "出让方"}];
			})
		},
		async searchZhInfo(zhParam,index,tablename){
			await document.activeElement.blur();
			if (zhParam !=null && zhParam !="") {
				//console.log(zhParam);
				let confirmData = {
					"zh": zhParam,
					"tableName": tablename
				};
				await this.$http.post("findQzDataByZh",confirmData).then(async res => {
					await this.$loading.hide();
					console.log("获取四证信息数据：",res.data);
					
					//this.zsChangeInfo(tablename,index,res);
					if(res.data===undefined){
						this.zsChangeInfo(tablename,index,res);
					}else{
						if(tablename=="ysjsghz" || tablename=="yssgz"){
							let infores = JSON.parse(window.localStorage.getItem("_userinfo"));
							console.log("infores",infores);
							let dwzjhm;
							if(infores && infores.dwinfo){
								dwzjhm=infores.dwinfo.zjhm;
							}else{
								dwzjhm="";
							}
							let zsInfo ={
								"CertificateHolderCode":dwzjhm,
								//"CertificateHolderCode":"320923196911016958",
								"CertificateNumber":zhParam
							}
							let adiUrl;
							if(tablename=="ysjsghz"){
								adiUrl="adiAllPost/dsj-zj-jsgcghxkz";
							}else if(tablename=="yssgz"){
								adiUrl="adiAllPost/dsj-zj-jzgcsgxkz";
							}
							await this.$http.post(adiUrl,zsInfo).then(async res => {
								await this.$loading.hide();
								console.log("四证返回数据：",res);
								if(JSON.stringify(res) == "{}"){
									await this.$message.error('未查询到证书信息，请手动录入。008ZYX');	
								}else{
									this.zsChangeInfo(tablename,index,res);
								}
							}).catch(async error => {
								await this.$loading.hide();
							});
						}else{
							await this.$message.error('未查询到证书信息，请手动录入。008ZYX');	
						}
					}
				}).catch(async error => {
					 await this.$loading.hide();
					 console.log("获取四证信息数据：失败");
				});
			} else {
				await this.$scrollToError();
			}
			
		},
		async zsChangeInfo(tablename,index,dataParam) {
			if(tablename == "ysydghz"){
				this.$set(this.ydghData,index, dataParam)
				console.log("回显四证信息数据1：",this.ydghData);
			}else if(tablename == "ystdz"){
				this.$set(this.gytdData,index, dataParam)
				console.log("回显四证信息数据2：",this.gytdData);
			}else if(tablename == "ysjsghz"){
				this.$set(this.gcghData,index, dataParam)
				console.log("回显四证信息数据3：",this.gcghData);
			}else if(tablename == "yssgz"){
				this.$set(this.sgxkData,index, dataParam)
				console.log("回显四证信息数据4：",this.sgxkData);
			}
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
				data.businessinfo.ysfainfo.ysjsghz=this.gcghData;
				data.businessinfo.ysfainfo.yszjg=this.zjgData;
				data.businessinfo.ysfainfo.ysjsjd=this.jsjdData;
				data.businessinfo.ysfainfo.jsxm=this.jsxmData;
	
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
					if(this.jdrData[i].grlb == "出让方"){//该个人是受让方才添加权利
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
						// syq.wqqk = this.jdrData[i].wqqk;
			
						data.jd_ql.syq.push(syq);
					}
				}
			
			
					//将登房
				data.jd_f = {};
				let zlist = this.zhlist
				
				for(let i = 0; zlist.length > i; i++){
					// console.log(zlist)
					zlist[i].xqyh = zlist[i].xq
					for(let k = 0; this.zxhItems.length > k; k++){
						zlist[i].zxh=parseInt(this.zxhItems[k].zxh);
					}
					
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
						await this.$loading.hide();
					});
			} else {
				// await this.$bit.scrollToErr();
				await this.$scrollToError();
			}
		},
		

		//生成业务
		async saveCreatYwFn(callback) {
			await document.activeElement.blur();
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
				data.businessinfo.ysfainfo.ysjsghz=this.gcghData;
				data.businessinfo.ysfainfo.yszjg=this.zjgData;
				data.businessinfo.ysfainfo.ysjsjd=this.jsjdData;
				data.businessinfo.ysfainfo.jsxm=this.jsxmData;
			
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
					if(this.jdrData[i].grlb == "出让方"){//该个人是受让方才添加权利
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
						// syq.wqqk = this.jdrData[i].wqqk;
			
						data.jd_ql.syq.push(syq);
					}
				}
			
			
					//将登房
				data.jd_f = {};
				let zlist = this.zhlist
				
				for(let i = 0; zlist.length > i; i++){
					// console.log(zlist)
					zlist[i].xqyh = zlist[i].xq
					
				}
				data.jd_f.zhlist = zlist;
				data.zjr = [];
				console.log("data---------")
				console.log(data)
				await this.$api.saveData(data).then(async res => {
						this.ywbh = res;
						await this.queryDetail(res);
						callback();
						
					}).catch(async err => {
						await this.$loading.hide();
					});
			
		},
		
		async queryDetail(ywbh) {
			await this.$api.queryDetailData({ywbh:ywbh}).then(async res1=>{
				console.log("queryDetailData");
				console.log(res1);
				
				this.zxhItems=res1.jd_f.zhlist;
				for (let i in this.zxhItems){
					this.zxhItems[i].zxh+=''
				}
				for(let i = 0; this.zhlist.length > i; i++){
					this.ghbmxmmc=this.zhlist[0].xmmc;
					this.ghbmlh=this.zhlist[0].lh;
					
				}
				console.log("幢下拉选择",this.zxhItems);
				this.businessinfo=res1.businessinfo;
				
				this.gcghData=res1.businessinfo.ysfaInfo.ysjsghz;
				this.zjgData=res1.businessinfo.ysfaInfo.yszjg;
				this.jsjdData=res1.businessinfo.ysfaInfo.ysjsjd;
				this.jsxmData=res1.businessinfo.ysfaInfo.jsxm;
				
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
			if (this.$refs.form.validate()) {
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
			} else {
				// await this.$bit.scrollToErr();
				await this.$scrollToError();
			}
		},

		async tiTiaoData(){
			await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
				await this.$loading.hide();
				await this.$message.success('提交成功!');
				this.$bit.router.replace('/index');
			}).catch(err=>{this.$loading.hide();});
		},
		//添加人
		async addNew(value){
			if(value==1){
				this.zjgData.push({
					xmmc:this.zjgData[0].xmmc
				})
			}
		},
		//删除
		async delFn(value,i,zjxh){
			let dfn={};
			let zjmc;
			if(value==1){
				zjmc="yszjg";
				dfn=this.zjgData;
			}
			
			if(zjxh==null || zjxh==""){
				if (dfn.length > 1) {
				  dfn.splice(i, 1);
				  console.log(dfn);
				} else {
				  this.$confirm("不能再少了!", [
				    {
				      text: "知道了",
				    },
				  ]);
				}
			}else{
				if (dfn.length > 1) {
				  //调用删除接口
				  await this.$http.post("deleteYsfaData", {"tableName":zjmc,"ywbh":this.ywbh,"xh": zjxh}).then(async res => {
				  	 dfn.splice(i, 1);
				  	 await this.$loading.hide();
					 await this.$message.success('删除成功!');
				  }).catch(async err => {
				  	 await this.$loading.hide();
				  });
				  console.log(dfn);
				} else {
				  this.$confirm("不能再少了!", [
				    {
				      text: "知道了",
				    },
				  ]);
				}
			}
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
			let file = Array.from(e.target.files);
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
						  console.log("this.zhlist",zhlist);
						  let zlist = zhlist;
						  if(res.hList){
							 for(let i = 0; zlist.length > i; i++){
								for(let j = 0; zlist[i].hlist.length > j; j++){
									for(let k = 0; zlist[i].hlist[j].c.length > k; k++){
										for(let l = 0; zlist[i].hlist[j].c[k].h.length > l; l++){
											for(let f = 0; res.hList.length > f; f++){
												if(zlist[i].hlist[j].c[k].h[l].hdjdydm==res.hList[f].hdjdydm){
													console.log("===4=====",4);
													zlist[i].hlist[j].c[k].h[l].nsdj = res.hList[f].nsdj;
													that.chooseFangBt(zh1Index,"all");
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
