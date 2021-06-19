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
					<v-tab :value="0">1.活动</v-tab>
					<v-tab :value="1">2.企业</v-tab>
					<v-tab :value="2">3.项目</v-tab>
					<v-tab :value="3">4.商品房</v-tab>
					<v-tab :value="4">5.进度</v-tab>
					<v-tab :value="5">6.幢价格</v-tab>
					<v-tab :value="6">7.户价格</v-tab>
					<v-tab :value="7">8.资金监管情况</v-tab>
					<v-tab :value="8">9.业主公约和前期物业</v-tab>
					<v-tab :value="9">10.质量责任</v-tab>
					<v-tab :value="10">11.节能环保</v-tab>
					<v-tab :value="11">12.抵押情况</v-tab>
					<v-tab :value="12">13.销售计划</v-tab>
					<v-tab :value="13" v-if="this.ywbh != ''">14.附件上传</v-tab>
					<v-tab :value="14" v-if="htwh&&(this.ywbh != '')">15.合同</v-tab>
				</v-tabs>
			</div>
		</div>

		<div v-if="ifShow">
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
													:disabled="!canEdit"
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
									<div style="margin-top: 20px;" v-for="(gr, index) in jdrDataz" :key="'index1_' + index">
										<!-- <v-card outlined v-if="gr.qllb == '所有权'"> -->
										<v-card outlined>
											<!-- <v-btn v-if="jdrData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-select auto-grow label="建设类别" v-model="jsxmData[0].jsfs" :items="jslbOpts" itemValue="text" itemText="value" :disabled="!canEdit"></bit-select>
													</v-col>
													<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="建设类别" v-model="jsxm.jsfs" :items="[{dickey:'独建',dicvalue:'独建'},{dickey:'主建',dicvalue:'主建'},{dickey:'从建',dicvalue:'从建'}]" itemValue="dickey" itemText="dicvalue"></bit-select></v-col> -->
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业全称" disabled v-model="gr.grqch"></bit-input></v-col>
													<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件名称" disabled v-model="gr.zjlb"></bit-input></v-col> -->
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业统一信用代码" auto-grow disabled v-model="gr.zjhm"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业开发资质等级证书号码" auto-grow v-model="gr.zzzjhm" disabled></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效开始日期"  auto-grow v-model="gr.zzsx1rq" clearable :today="false" disabled></bit-date></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效结束日期"  auto-grow v-model="gr.zzsx2rq" clearable :today="false" disabled></bit-date></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业电话号码" auto-grow v-model="gr.qydhhm" disabled></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业地址" auto-grow v-model="gr.qydz" disabled></bit-input></v-col>
													
													<!-- <div style="margin-top: 20px;" v-for="(qygr, index) in grList" :key="'indexGr_' + index"> -->
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表全称" v-model="fr.grqch" :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表身份证号码" v-model="fr.zjhm" auto-grow :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表电话号码" v-model="fr.lx.yddhhm" auto-grow :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表邮箱" v-model="fr.lx.yx" auto-grow :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业项目负责人全称" v-model="fzr.grqch" :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业项目负责人身份证号码" v-model="fzr.zjhm" auto-grow :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业项目负责人电话号码" v-model="fzr.lx.yddhhm" auto-grow :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业项目负责人邮箱" v-model="fzr.lx.yx" auto-grow :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人全称" v-model="dlr.grqch" :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人身份证号码" v-model="dlr.zjhm" auto-grow :disabled="!canEdit"></bit-input></v-col>
													<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业项目负责人电话号码" v-model="gr.qyxmfzrdhhm"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业项目负责人邮箱" v-model="gr.qyxmfzryx"></bit-iput></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人全称" v-model="gr.qywtdlrqc"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人身份证号码" v-model="gr.qywtdlrsfzhm"></bit-input></v-col> -->
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人电话号码" v-model="dlr.lx.yddhhm" auto-grow :disabled="!canEdit"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人邮箱" v-model="dlr.lx.yx" auto-grow :disabled="!canEdit"></bit-input></v-col>
													<!-- </div> -->
												</v-row>
											</v-card-text>
										<!-- </v-card> -->
										</v-card>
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
								<div v-for="(jsxm, index) in jsxmData" :key="'index2_' + index">
									<div class="bit-title"><bit-title title="证件信息"></bit-title></div>
									<v-card outlined >
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设用地规划许可证号"  :rules="formRules.NOEmpty" v-model="jsxm.jsydghxkzh" auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="国有土地使用证号码（房地产权证号）"  :rules="formRules.NOEmpty" v-model="zd.tdsyzh" auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售楼幢所占土地权利证书号" v-model="jsxm.bcxslzsztdzsh" auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号码"  :rules="formRules.NOEmpty" v-model="jsxm.jsgcghxkzh" auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程施工许可证号码"  :rules="formRules.NOEmpty" v-model="jsxm.jzgcsgxkzh" auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装修工程施工许可证" v-model="jsxm.zxgcsgxkz" auto-grow :disabled="!canEdit"></bit-input></v-col>
											</v-row>
										</v-card-text>
									</v-card>
									<div class="bit-title"><bit-title title="项目基本信息"></bit-title></div>
									<v-card outlined >
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="批准的项目名称"  v-model="ghbmxmmc" clearable auto-grow  :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="对外销售项目名称"   v-model="jsxm.xmmc" clearable auto-grow  :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目坐落编制单位"  v-model="jsxm.xmzlbzdw" :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目座落"  v-model="jsxm.xmzl" :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目幢号编制单位"  v-model="jsxm.xmzhbzdw" :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目幢号"  v-model="ghbmlh" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次申请预售的楼盘名称"  v-model="jsxm.xmtgm" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总幢数"  v-model="jsxm.zzs" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目总投资"  v-model="jsxm.xmgs" clearable auto-grow :disabled="!canEdit" suffix="万元" maxlength="10"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑总规模（㎡）"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="jsxm.jzmj" :disabled="!canEdit" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="容积率"  :rules="validateRules.mjRulesCanNull" suffix="%" maxlength="10" v-model="jsxm.rjl" :disabled="!canEdit" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿地率"  :rules="validateRules.mjRulesCanNull" suffix="%" maxlength="10" v-model="jsxm.ldl" :disabled="!canEdit" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化率"  :rules="validateRules.mjRulesCanNull" suffix="%" maxlength="10" v-model="jsxm.lhl" :disabled="!canEdit" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开工日期"  v-model="jsxm.kgrq" :today="false" :disabled="!canEdit"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工日期"  v-model="jsxm.jgrq" :today="false" :disabled="!canEdit"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟交房日期"  v-model="jsxm.njfrq" :today="false" :disabled="!canEdit"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿色节能等级"  v-model="jsxm.lsjndj" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="智慧小区等级"  v-model="jsxm.zhxqdj" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装配式建筑比例"  v-model="jsxm.zpsjzbl" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="商圈"  v-model="jsxm.sq" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海景"  v-model="jsxm.hj" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="江景"  v-model="jsxm.jj" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="轨道交通"  v-model="jsxm.gdjt" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公园"  v-model="jsxm.gy" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="CBD"  v-model="jsxm.cbd" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="片区"  v-model="jsxm.bk" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权取得方式"   v-model="zd.qdfs" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地出让合同编号"   v-model="zd.tdhtgphtbh" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地划拨文件编号"   v-model="zd.tdhbwjbh" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地不动产单元号码"   v-model="zd.zddjdydm" maxlength="19" :counter="19" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地坐落"   v-model="zd.zl" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="占地面积（㎡）"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="zd.zdmj" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地用途"   v-model="zd.tdyt" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用年限"   v-model="jsxm.tdsynx" clearable auto-grow :disabled="!canEdit"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" v-model="jsxm.xh"></bit-input></v-col>
												
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划部门编制幢号"  v-model="ghbmlh" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号"   v-model="jsxm.zjlb" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="建设类别" v-model="jsxm.jsfs" :items="[{dickey:'独建',dicvalue:'独建'},{dickey:'主建',dicvalue:'主建'},{dickey:'从建',dicvalue:'从建'}]" itemValue="dickey" itemText="dicvalue"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安机关编制的座落门牌号"   v-model="jsxm.gabzmph" clearable auto-grow></bit-input></v-col> -->
											
												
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
					<!-- 将登房 -->
					<template v-if="zhlist && zhlist.length > 0">
						<div class="modules-div">
							<v-card flat>
							<div class="modules-content" style="margin-top: 20px;">
								<div class="bit-title"><bit-title title="公共"></bit-title></div>
									<div style="margin-top: 10px;" v-for="(gcgh, index) in gcghData" :key="'index3_' + index">
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" :disabled="!canEdit" v-model="ghbmxmmc" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划部门编制幢号" :disabled="!canEdit" v-model="ghbmlh" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" :disabled="!canEdit" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化率" :disabled="!canEdit"  v-model="gcgh.lhl" :rules="validateRules.mjRulesCanNull" suffix="%" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="楼间集中绿地面积" :disabled="!canEdit" v-model="gcgh.ljldmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="砖石铺装" :disabled="!canEdit" v-model="gcgh.zspzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="区域内市政道路楼间甬路" :disabled="!canEdit" v-model="gcgh.szdlmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="车道" :disabled="!canEdit" v-model="gcgh.cd" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="地上机动车停车场（个）" :disabled="!canEdit" :rules="validateRules.mjRulesCanNull" maxlength="10" v-model="gcgh.dstccgs" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" v-model="gcgh.xh"></bit-input></v-col>
											</v-row>
										</v-card-text>
									</div>
								<v-row class="pa-0 ma-0">
									<v-expansion-panels popout >
										<v-expansion-panel  v-for="(item,i) in zhlist" :key="i" style="max-width: calc(100% - 5px);margin-top: 10px;">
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
										<v-expansion-panel-header style="margin-left: -24px;"  @click="removeChoosed">
											<template v-slot:default="{ open }">
											    <v-row no-gutters>
											        <div class="bit-title"><bit-title title="商品房明细"></bit-title></div>
													<v-col v-if="open" dense float class="float-right">
														<v-col class="" v-if="canEdit">
															<v-btn  top float small right max-width="100" class="mr-2 blue lighten-1 float-right"
															 rounded dark @click.stop="openQuick()">不可售房屋</v-btn>
															 <!-- <v-btn  top float small right max-width="80" class="mr-2 blue lighten-1 float-right"
															  rounded dark @click.stop="openQuick2()">政策房</v-btn> -->
														</v-col>
													</v-col>
											    </v-row>
											</template>
										</v-expansion-panel-header>
										<v-expansion-panel-content class="panel-content" style="margin-left: -20px;margin-right: -20px;">
											<!-- 颜色表 -->
											<div  class="color-div" ref="colorDiv" >
												<v-row style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
												  <v-row align="center" justify="center" cols="4">
												      <div class="pa-1" style="display:inline-block;padding:0;">不可售商品房</div>
												      <v-card style="display:inline-block;background-color: chocolate;width:54px;height:26px;"></v-card>
												  </v-row>
												  <v-row align="center" justify="center" cols="4" >
												      <div class="pa-1" style="display:inline-block;padding:0;">政策房</div>
												      <v-card style="display:inline-block;background-color: gold;width:54px;height:26px;"></v-card>
												  </v-row>
												</v-row>
											</div>
											<v-container fluid>
											<v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
												<v-col @click="chooseFangBt(i,'all')" class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
														楼层
														<v-icon v-if="allChoose[i] && hasChoose && canEdit" color="#77b5df">mdi-check-circle-outline</v-icon>
														<v-icon v-if="!allChoose[i] && hasChoose && canEdit" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
												</v-col>
													<v-col>
														<v-icon v-if="item.hlist.length > 1" @click="reduce(i)" color="#77b5e9">mdi-chevron-double-left</v-icon>
														<v-icon @click="moveLeft(i)" color="#77b5e9">mdi-chevron-left</v-icon>
													</v-col>
													<v-col @click="chooseFangBt(i,'danyuan')" class="pa-3" cols="4">
														{{item.hlist[danyuanIndex[i]].dy}}
														单元
														<v-icon v-if="item.hlist[danyuanIndex[i]].chooseDanYuan && hasChoose && canEdit" color="#77b5df">mdi-check-circle-outline</v-icon>
														<v-icon v-if="!item.hlist[danyuanIndex[i]].chooseDanYuan && hasChoose && canEdit" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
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
															<v-card color="#66CDAA" class="classCard" style="position: relative;" v-if="items2.choose && (items2.syq == 'true')" justify="center"  align="center" @click="chooseFangHao2(i,items2.hdjdydm,index1,index2)">
																<span v-if="(items2.bkslb == null) || (items2.bkslb == ' ')" class="spanZi">{{items2.fh}}</span>
																<span v-if="(items2.bkslb != null) && (items2.bkslb != ' ')"  class="spanZi" style="position: absolute;top: 3%;font-size: 14px;line-height: 14px;">{{items2.fh}}</span>
																<span v-if="(items2.bkslb != null) && (items2.bkslb != ' ')" class="spanZuoXia" style="position: absolute;bottom: 2%;color: #FE9501;font-size: 10px;line-height: 14px;"></span>
																<span v-if="(items2.fwxz=='动迁房') || (items2.fwxz=='配套商品房') || (items2.fwxz=='公共租赁住房') || (items2.fwxz=='廉租住房') || (items2.fwxz=='限价普通商品住房') || (items2.fwxz=='经济适用住房') || (items2.fwxz=='定销商品房') || (items2.fwxz=='集资建房') || (items2.fwxz=='福利房') || (items2.fwxz=='共有产权房') " 
																class="spanYouXia" style="position: absolute;bottom: 2%;color: #FE9501;font-size: 10px;line-height: 14px;"></span>
																<span v-if="items2.chooseFang == true && canEdit" class="spanIcon"><v-icon dark >mdi-checkbox-marked-circle</v-icon></span>
																<span  @click.stop="clickFWXX(1,item.lh,items2)"  style="position: absolute;right: 0%;z-index: 5"><v-icon dark >mdi-gesture-tap-button</v-icon></span>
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
											              规划部门编制幢号：
											              </v-col>
											              <v-col cols="7" class="text-right">
											               {{itemsFWXX.lh}}
											              </v-col>
											          </v-row>
													  <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
													      <v-col cols="5" class="text-left">
													      本次不可售类别：
													      </v-col>
													      <v-col cols="7" class="text-right">
													      {{itemsFWXX.bkslb}}
													      </v-col>
													  </v-row>
													  <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
													      <v-col cols="5" class="text-left">
													      房屋性质：
													      </v-col>
													      <v-col cols="7" class="text-right">
													      {{itemsFWXX.fwxz}}
													      </v-col>
													  </v-row>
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
											              户型结构：
											              </v-col>
											              <v-col cols="7" class="text-right">
											              {{itemsFWXX.hxjg}}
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
													      建筑结构：
													      </v-col>
													      <v-col cols="6" class="text-right">
													      {{itemsFWXX.jzjg}}
													      </v-col>
													  </v-row>
													  <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
													      <v-col cols="6" class="text-left">
													      规划用途：
													      </v-col>
													      <v-col cols="6" class="text-right">
													      {{itemsFWXX.ghyt}}
													      </v-col>
													  </v-row>
													  <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
													      <v-col cols="6" class="text-left">
													      装修状态：
													      </v-col>
													      <v-col cols="6" class="text-right">
													      {{itemsFWXX.zxzt}}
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
												<!-- <bit-input required auto-grow label="本次不可售类别" v-model="bkslb" 
												 clearable></bit-input> -->
												 <bit-select label="本次不可售类别" v-model="bkslb" 
												 :items="[
												 {dickey:' ',dicvalue:' '},
												 {dickey:'社区配套用房',dicvalue:'社区配套用房'},
												 {dickey:'物业管理用房',dicvalue:'物业管理用房'},
												 {dickey:'开发商自持',dicvalue:'开发商自持'}]" itemValue="dickey" itemText="dicvalue"></bit-select>
											</v-col>
										</v-row>
									</v-card-text>
									<v-card-actions>
										<v-col class="pt-0 d-flex justify-space-around" cols="12">
											<v-btn color="primary" @click="quickCreate(1)">保存</v-btn>
										</v-col>
									</v-card-actions>
								</v-form>
							</v-card>
						</v-dialog>
					</v-row>
				</template>
			</div>
			
			<!-- 6.预售土地证 -->
			<div class="pa-2" v-if="Step == 4">
				<v-form ref="form" lazy-validation>
					<!-- 预售用地规划证 -->
						<div class="modules-div">
							<v-card flat>
							
							<div class="modules-content" >	
								<div class="bit-title"><bit-title title="建设进度"></bit-title></div>	
								<div style="margin-top: 10px;" v-for="(jsjd, index) in jsjdData" :key="'index4_' + index">
									<v-card outlined> 
										<!-- <v-card-actions v-if="canEdit">
											<v-spacer></v-spacer>
											<v-btn dark color="green" fab x-small @click="addNew(1)"><v-icon size="28">mdi-plus</v-icon></v-btn>
											<v-btn v-if="index>0" dark color="red" fab x-small @click="delFn(1,index,jsjd.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
										</v-card-actions> -->
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" :disabled="!canEdit" v-model="jsjd.xmmc" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="具体期数" :disabled="!canEdit" v-model="jsjd.qs" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="规划部门编制幢号" :disabled="!canEdit"  v-model="jsjd.ghzh" :items="zxhItems" item-text="lh" item-value="zxh"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" :disabled="!canEdit"  v-model="jsjd.gazh" ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划层数" :disabled="!canEdit" v-model="jsjd.ghcs" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="已建层数" :disabled="!canEdit" v-model="jsjd.yjcs" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否达到工程进度" :disabled="!canEdit" v-model="jsjd.sfddgcjd" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑面积（㎡）" :disabled="!canEdit" v-model="jsjd.jzmj" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="（拟）开工时间" :disabled="!canEdit" v-model="jsjd.nkgsj" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工时间" :disabled="!canEdit" v-model="jsjd.njgsj" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟上市时间" :disabled="!canEdit" v-model="jsjd.nsssj" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟交房时间" :disabled="!canEdit" v-model="jsjd.njfsj" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="jsjd.xh"></bit-input></v-col>
											</v-row>
										</v-card-text>
									</v-card>
									
								</div>
							</div>
							</v-card>
						</div>
						
				</v-form>
			</div>
			
			<!-- 7.预售建设规划证 -->
			<div class="pa-2" v-if="Step == 5">
				<v-form ref="form" lazy-validation>
						<div class="modules-div">
							<v-card flat>
							<div class="modules-content">
								<div class="bit-title"><bit-title title="幢价格"></bit-title></div>	
								<div style="margin-top: 10px;" v-for="(zjg, index) in zjgData" :key="'index5_' + index">
									<v-card outlined>
										<!-- <v-card-actions v-if="canEdit">
											<v-spacer></v-spacer>
											<v-btn dark color="green" fab x-small @click="addNew(3)"><v-icon size="28">mdi-plus</v-icon></v-btn>
											<v-btn dark color="red" v-if="index>0"  fab x-small @click="delFn(3,index,zjg.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
										</v-card-actions> -->
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" :disabled="!canEdit" v-model="zjg.xmmc" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="规划部门编制幢号" :disabled="!canEdit"  v-model="zjg.ghzh" :items="zxhItems" item-text="lh" item-value="zxh"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" :disabled="!canEdit"  ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业形态" :disabled="!canEdit" v-model="zjg.wyxt" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总建筑面积" :disabled="!canEdit" v-model="zjg.zjzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本期申报建面均价" :disabled="!canEdit" v-model="zjg.bcjmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本期申报套面均价" :disabled="!canEdit" v-model="zjg.bctmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期申报建面均价" :disabled="!canEdit" v-model="zjg.sqjmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期申报套面均价" :disabled="!canEdit" v-model="zjg.sqtmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期网签建面均价" :disabled="!canEdit" v-model="zjg.sqwqjmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期网签套面均价" :disabled="!canEdit" v-model="zjg.sqwqtmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="已批预售面积" :disabled="!canEdit" v-model="zjg.twyxtsqqk" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="确定该价时间" :disabled="!canEdit" v-model="zjg.twyxtpqqk" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开工、竣工是否违约情况" :disabled="!canEdit" v-model="zjg.jsdz" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地成本" :disabled="!canEdit" v-model="zjg.ttcb" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="万元" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建安成本" :disabled="!canEdit" v-model="zjg.jacb" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="万元" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="运营成本" :disabled="!canEdit" v-model="zjg.yycb" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="万元" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="应缴税费" :disabled="!canEdit" v-model="zjg.yjsf" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="万元" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他" :disabled="!canEdit" v-model="zjg.qtfy" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="万元" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘建面均价" :disabled="!canEdit" v-model="zjg.kpjmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘套面均价" :disabled="!canEdit" v-model="zjg.kptmjj" :rules="validateRules.mjRulesCanNull" maxlength="10" suffix="元/㎡" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="价格折扣优惠情况" :disabled="!canEdit" v-model="zjg.jgzkyhqk" clearable auto-grow></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="成交均价增减幅度是否超过10%" :disabled="!canEdit" v-model="zjg.sfcc" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开盘均价执行计划开始日期" :disabled="!canEdit" v-model="zjg.kpjjzxksrq" :today="false"></bit-date></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开盘均价执行计划结束日期" :disabled="!canEdit" v-model="zjg.kpjjzxjsrq" :today="false"></bit-date></v-col>
												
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

			<!-- 8.预售施工证 -->
			<div class="pa-2" v-if="Step == 6">
				<v-form ref="form" lazy-validation>
					<template v-if="zhlist && zhlist.length > 0">
						<div class="modules-div">
							<v-card flat>
							<!-- <div class="bit-title"><bit-title title="不动产"></bit-title></div> -->
							<div class="modules-content" style="margin-top: 20px;">
								<v-row class="pa-0 ma-0">
									<v-expansion-panels popout >
										<v-expansion-panel  v-for="(item,i) in zhlist" :key="i" style="max-width: calc(100% - 5px);margin-top: 10px;">
											<div class="bit-title"><bit-title title="幢信息"></bit-title></div>
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" dense disabled v-model="item.xmmc"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划部门编制幢号" dense disabled v-model="item.lh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" dense disabled ></bit-input></v-col>
												</v-row>
											</v-card-text>
										<v-expansion-panel-header style="margin-left: -24px;"  @click="removeChoosed">
											<template v-slot:default="{ open }">
											    <v-row no-gutters>
													<div class="bit-title"><bit-title title="户信息"></bit-title></div>
													<v-col v-if="open" dense float class="float-right">
														<v-col  class="" v-if="canEdit">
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
														<v-icon v-if="allChoose[i] && hasChoose && canEdit" color="#77b5df">mdi-check-circle-outline</v-icon>
														<v-icon v-if="!allChoose[i] && hasChoose && canEdit" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
												</v-col>
													<v-col>
														<v-icon v-if="item.hlist.length > 1" @click="reduce(i)" color="#77b5e9">mdi-chevron-double-left</v-icon>
														<v-icon @click="moveLeft(i)" color="#77b5e9">mdi-chevron-left</v-icon>
													</v-col>
													<v-col @click="chooseFangBt(i,'danyuan')" class="pa-3" cols="4">
														{{item.hlist[danyuanIndex[i]].dy}}
														单元
														<v-icon v-if="item.hlist[danyuanIndex[i]].chooseDanYuan && hasChoose && canEdit" color="#77b5df">mdi-check-circle-outline</v-icon>
														<v-icon v-if="!item.hlist[danyuanIndex[i]].chooseDanYuan && hasChoose && canEdit" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon>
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
															<v-card color="#66CDAA" class="classCard" style="position: relative;" v-if="items2.choose && (items2.syq == 'true')" justify="center"  align="center" @click="chooseFangHao2(i,items2.hdjdydm,index1,index2)">
																<span v-if="items2.nsdj == null" class="spanZi">{{items2.fh}}</span>
																<span v-if="items2.nsdj != null"  class="spanZi" style="position: absolute;top: 3%;font-size: 14px;line-height: 14px;">{{items2.fh}}</span>
																<span v-if="items2.nsdj != null" class="spanZi_jg" style="position: absolute;bottom: 2%;color: #FE9501;font-size: 10px;line-height: 14px;">{{items2.nsdj}}元/㎡</span>
																<span v-if="items2.chooseFang == true && canEdit" class="spanIcon"><v-icon dark >mdi-checkbox-marked-circle</v-icon></span>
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
			
			<!-- 10.物业配套 -->
			
			<div class="pa-2" v-if="Step == 7">
				<v-form ref="form" lazy-validation>
					
						<div class="modules-div">
							<v-card flat>
								<div class="bit-title"><bit-title title="资金监管"></bit-title></div>
								<div style="margin-top: 10px;" v-for="(yszj, index) in yszjData" :key="'yszjIndex_' + index">
									<v-card outlined>
										<!-- <v-card-actions v-if="canEdit" >
											<v-spacer></v-spacer>
											<v-btn dark color="green" fab x-small @click="addNew(7)"><v-icon size="28">mdi-plus</v-icon></v-btn>
											<v-btn dark color="red" v-if="index>0" fab x-small @click="delFn(7,index,yszj.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
										</v-card-actions> -->
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" :disabled="!canEdit" v-model="yszj.lh" auto-grow clearable></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="规划部门编制幢号" :disabled="!canEdit"  v-model="yszj.zbh" :items="zxhItems"  item-text="lh" item-value="zxh"></bit-select></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" :disabled="!canEdit"  ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="监管银行名称" :disabled="!canEdit" v-model="yszj.yh" :items="$selectList.spfzjjg" item-text="dicvalue" item-value="dicvalue"></bit-select></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管账户" :disabled="!canEdit"  v-model="yszj.jgyhzh" auto-grow clearable ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管账号" :disabled="!canEdit"  v-model="yszj.jged" auto-grow clearable ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行联系电话" :disabled="!canEdit"  v-model="yszj.xkzh" auto-grow clearable ></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行联系人全称" :disabled="!canEdit"  v-model="yszj.xmmc" auto-grow clearable ></bit-input></v-col>
													<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行联系人电话" :disabled="!canEdit"  v-model="yszj.jgxybh" auto-grow clearable ></bit-input></v-col> -->
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="工程监理单位全称" :disabled="!canEdit"  v-model="yszj.bgqk" auto-grow clearable ></bit-input></v-col>
													<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="工程监理单位联系电话" :disabled="!canEdit"  v-model="yszj.jgxybh" auto-grow clearable ></bit-input></v-col> -->
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="工程监理单位联系人全称" :disabled="!canEdit"  v-model="yszj.jgxybh" auto-grow clearable ></bit-input></v-col>
													<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="工程监理单位联系人电话" :disabled="!canEdit"  v-model="yszj.lh" auto-grow clearable ></bit-input></v-col> -->
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" disabled style="display:none" v-model="yszj.xh" auto-grow clearable></bit-input></v-col>
													
												</v-row>
											</v-card-text>
									</v-card>
									</div>
								</v-card>
								
						</div>
					
					
				</v-form>
			</div>
		
		<!-- 11.预售物业管理 -->
		<div class="pa-2" v-if="Step == 8">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div v-for="(wygl, index) in wyglData" :key="'wyglIndex_' + index">
							<div class="modules-content" >
								<div class="bit-title"><bit-title title="项目"></bit-title></div>
								<v-card outlined>
									<!-- <v-btn v-if="wyglData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(wygl)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" :disabled="!canEdit" v-model="wygl.qqywmc" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划部门编制幢号" :disabled="!canEdit" v-model="wygl.qqywzzzh" :items="zxhItems" item-text="lh" item-value="zxh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
								<div class="bit-title"><bit-title title="前期物业"></bit-title></div>
								<v-card outlined>
									<!-- <v-btn v-if="wyglData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(wygl)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业管理企业全称" :disabled="!canEdit" v-model="wygl.qqywmc" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业管理企业统一信用代码" :disabled="!canEdit" v-model="wygl.qqywzzzh" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业管理企业资质证号" :disabled="!canEdit" v-model="wygl.qqywzzzh" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业管理企业地址" :disabled="!canEdit" v-model="wygl.wyglbadd" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业管理企业电话号码" :disabled="!canEdit" v-model="wygl.wyglbadd" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业管理企业选聘方式" :disabled="!canEdit" v-model="wygl.ywxpfs" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="前期物业服务合同签订日期" :disabled="!canEdit" v-model="wygl.qqwyhtqdrq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业管理企业选聘备案单位" :disabled="!canEdit" v-model="wygl.bajgmc" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业管理企业选聘备案编号" :disabled="!canEdit" v-model="wygl.wyglbabh" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="前期物业管理企业选聘备案日期" :disabled="!canEdit" v-model="wygl.wyglbarq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理区域四至界线-东至" :disabled="!canEdit" v-model="wygl.wygldz" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理区域四至界线-南至" :disabled="!canEdit" v-model="wygl.wyglnz" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理区域四至界线-西至" :disabled="!canEdit" v-model="wygl.ywglxz" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理区域四至界线-北至" :disabled="!canEdit" v-model="wygl.wyglbz" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业服务范围备案单位" :disabled="!canEdit" v-model="wygl.wyglbarq" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业服务范围备案编号" :disabled="!canEdit" v-model="wygl.wyglbarq" auto-grow clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="前期物业服务范围备案日期" :disabled="!canEdit" v-model="wygl.wyglbarq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" disabled style="display:none" v-model="wygl.xh"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							
						</div>
						</v-card>
					</div>
			</v-form>
		</div>
		<!-- 12.预售基本情况 -->
		<div class="pa-2" v-if="Step == 9">
			<v-form ref="form" lazy-validation>
				<div class="modules-div">
					<v-card flat>
					
					<div v-for="(zldb, index) in zldbData" :key="'zldbIndex_' + index">
						<div class="modules-content" >
							<div class="bit-title"><bit-title title="项目"></bit-title></div>
							<v-card outlined>
								<!-- <v-btn v-if="wyglData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(wygl)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" :disabled="!canEdit" v-model="zldb.dbqymc" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划部门编制幢号" :disabled="!canEdit" v-model="zldb.dbqymc" :items="zxhItems" item-text="lh" item-value="zxh"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" :disabled="!canEdit" auto-grow clearable></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
							<div class="bit-title"><bit-title title="质量责任"></bit-title></div>
							<v-card outlined>
								
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="质量责任保证企业全称" :disabled="!canEdit" v-model="zldb.dbqymcbg" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="质量责任保证企业统一信用代码" :disabled="!canEdit" v-model="zldb.yezzzch" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="白蚁防治服务协议全称"  :disabled="!canEdit" v-model="zldb.dbqyjyfw" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="白蚁防治服务协议编号" :disabled="!canEdit" v-model="zldb.byfzsldh" auto-grow clearable></bit-input></v-col>
										
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" disabled style="display:none" v-model="zldb.xh"></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
					</v-card>
				</div>
				
			</v-form>
		</div>
		<!-- 13.资金监管情况 -->
		<div class="pa-2" v-if="Step == 10">
			<v-form ref="form" lazy-validation>
				<div class="modules-div">
					<v-card flat>
					<div class="modules-content">
						<div v-for="(ysjn, index) in ysjnData" :key="'ysjnIndex_' + index">
							<div class="bit-title"><bit-title title="项目"></bit-title></div>
							<v-card outlined>
								<!-- <v-btn v-if="wyglData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(wygl)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" :disabled="!canEdit" v-model="ysjn.xmdc" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划部门编制幢号" :disabled="!canEdit" v-model="ysjn.jsdw" :items="zxhItems" item-text="lh" item-value="zxh"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" :disabled="!canEdit" auto-grow clearable></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
							<div class="bit-title"><bit-title title="节能"></bit-title></div>
							<v-card outlined>
								<!-- <v-btn v-if="ysjnData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(ysjn)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="屋面保温材料" :disabled="!canEdit" v-model="ysjn.cmbwcl" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外墙墙体材料" :disabled="!canEdit" v-model="ysjn.wqqtcl" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外墙保温形式" :disabled="!canEdit" v-model="ysjn.wqbwxs" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外墙保温材料种类" :disabled="!canEdit"  v-model="ysjn.wqbwclzl" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外门窗窗框型材" :disabled="!canEdit" v-model="ysjn.wmcckxc" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外墙保温层厚度（东西南墙）" :disabled="!canEdit"  v-model="ysjn.dxnqbwchd" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外墙保温层厚度（北墙）" :disabled="!canEdit" v-model="ysjn.bqbwchd" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住房能源消耗指标" :disabled="!canEdit"  v-model="ysjn.zfnyxhzb" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="屋面保温层厚度(mm)" :disabled="!canEdit" v-model="ysjn.cmbwchd" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外门窗窗玻璃材料（东）" :disabled="!canEdit"  v-model="ysjn.wmccblcld" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外门窗窗玻璃材料（西）" :disabled="!canEdit" v-model="ysjn.wmccblclx" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外门窗窗玻璃材料（南）" :disabled="!canEdit" v-model="ysjn.wmccblcln" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外门窗窗玻璃材料（北）" :disabled="!canEdit" v-model="ysjn.wmccblclb" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="遮阳措施" :disabled="!canEdit"  v-model="ysjn.zycs" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他节能措施"  :disabled="!canEdit" v-model="ysjn.qtjncs" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="ysjn.xh"></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						<div class="bit-title"><bit-title title="环保"></bit-title></div>
						<div v-for="(yshb, index) in yshbData" :key="'yshbIndex_' + index">
							<v-card outlined>
								<!-- <v-btn v-if="yshbData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(yshb)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地污染处理服务协议全称" :disabled="!canEdit"  v-model="yshb.sfjxtrwrfz" auto-grow clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地污染处理服务协议编号" :disabled="!canEdit"  v-model="yshb.sfjxtrwrfz" auto-grow clearable></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="yshb.xh"></bit-input></v-col>
								</v-card-text>
							</v-card>
						</div>
					</div>
					
					</v-card>
				</div>
			</v-form>
		</div>
		<!-- 14.预售质量担保 -->
		<div class="pa-2" v-if="Step == 11">
			<v-form ref="form" lazy-validation>
				<div class="modules-div">
					<v-card flat>
					
					<div class="modules-content">
						<div class="bit-title"><bit-title title="抵押情况"></bit-title></div>
						<div style="margin-top: 10px;" v-for="(ysjbqk, index) in ysjbqkData" :key="'ysjbqkIndex_' + index">
							<v-card outlined >
								<!-- <v-card-actions v-if="canEdit" >
									<v-spacer></v-spacer>
									<v-btn dark color="green" fab x-small @click="addNew(6)"><v-icon size="28">mdi-plus</v-icon></v-btn>
									<v-btn dark color="red" v-if="index>0" fab x-small @click="delFn(6,index,ysjbqk.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
								</v-card-actions> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" :disabled="!canEdit" v-model="ysjbqk.ghyt" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="规划部门编制幢号" :disabled="!canEdit"  v-model="ysjbqk.lh" :items="zxhItems"  item-text="lh" item-value="zxh"></bit-select></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" :disabled="!canEdit"  ></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押物分类" :disabled="!canEdit" v-model="ysjbqk.ghyt" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="不动产登记单元代码" :disabled="!canEdit" v-model="ysjbqk.chbgbm" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押人全称" :disabled="!canEdit" v-model="dyqr" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押权人全称" :disabled="!canEdit" v-model="dyqr" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="抵押登记机构全称" :disabled="!canEdit" v-model="dyqr" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="抵押登记日期" :disabled="!canEdit" v-model="dyqrtyrq" :today="false"></bit-date></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="债务履行起始日期" :disabled="!canEdit" v-model="dyqrtyrq" :today="false"></bit-date></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="债务履行终止日期" :disabled="!canEdit" v-model="dyqrtyrq" :today="false"></bit-date></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="同意办理预售许可证的日期" :disabled="!canEdit" v-model="dyqrtyrq" :today="false"></bit-date></v-col>
										
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号"  style="display:none" disabled v-model="ysjbqk.xh"></bit-input></v-col>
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
		<div class="pa-2" v-if="Step == 12">
			<v-form ref="form" lazy-validation>
				<div class="bit-title"><bit-title title="销售计划"></bit-title></div>
				<div class="modules-content" style="margin-bottom: 0px;">
					<v-card outlined>
						
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划批准的项目名称" :disabled="!canEdit" v-model="xsdd" auto-grow clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划部门编制幢号" :disabled="!canEdit" v-model="xsdd" :items="zxhItems" item-text="lh" item-value="zxh"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安部门对应幢号" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开盘时间" :disabled="!canEdit" v-model="xsdd" clearable :today="false"></bit-date></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘地点" :disabled="!canEdit" v-model="xsdd" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="销售方式" :disabled="!canEdit" v-model="xsfs" :items="$selectList.xsfs" item-text="dickey" item-value="dickey"></bit-select></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业全称" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业统一信用代码" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开发资质等级证书号码" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="经纪机构备案证书号码" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业电话号码" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业地址" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表全称" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表身份证号码" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表电话号码" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人全称" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人身份证号码" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人商品房销售员证号" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人经纪注册号码" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人电话号码" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
								
							</v-row>
						</v-card-text>
					</v-card>
				</div>	
			</v-form>
		</div>

		<!-- 17.pdf预览 -->
		<!-- <div class="pa-2" v-if="Step == 12&&this.ywbh != '' && htyl && htyl.length > 0"> -->
		<div class="pa-2" v-if="Step == 13&&this.ywbh != ''">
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
							<div class="modules-content" style="margin-bottom: 0px;">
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

	</div>
</template>
<script>
import Vue from 'vue'
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import upLoad from '@/components/uploads/zjdata';
import axios from 'axios';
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
			fileFirstName:'',
			dialog_xiazai:false,
			versionType: window.baseConfig.versionType,
			zh1Ix:null,
			bcysmj:0,
			bcysts:0,
			//物业配件
			gdwyyfmj:null,
			hdwyyfmj:null,
			pjjdctcksl:null,
			snjdctcwsl:null,
			qtsm:"",
			htbh:"",
			pjqk:"",
			//预售基本情况
			tddy:"",
			dyzh:"",
			dyqr:"",
			dyqrtyrq:null,
			dyqrtyzh:"",
			cwqk:"",
			cwsm:"",
			dyzhcn:"",
			dychcn:"",
			ycgs:"",
			sfwx:"",
			bcsm:"",
			zxcn:"",
			//销售情况
			xsfs:"",
			xsdd:"",
			xffs:"",
			zxgrqch:"",
			zxyddhhm:"",
			dxgsqc:"",
			dxgszjhm:"",
			dxgrqch:"",
			dxyddhhm:"",
			//价格备案
			ywjgba:"",
			jgbawjh:"",
			pzbm:"",
			tbsm:"",
			
			yh:null,
			jgyhzh:null,
			jgxybh:null,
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
			zxhItems: [],
			zl:null,
			ghbmxmmc:null,
			ghbmlh:null,
			zxh:'',
			ifShow:false,
			selectYwxl:null,
			qllxData: [],
			qlxzData: [],
			zhlist: [],
			zd:{},
			qllxValue:"",
			qlxzValue:"",
			jdqlData:{
				"gyqk":"单独所有",
				"qlqsrq":null,
				"qljsrq":null,
				"qlxz":"",
				"qllx":"",
			},
			jdgrNum:0,
			gyqkArr:["单独所有"],
			jdrData:[],
			jdrDataz:[],
			ydghData:[{}],
			gcghData:[{}],
			zjgData:[{}],
			jsjdData:[{}],
			jsxmData:[{}],
			gytdData:[{}],
			sgxkData:[{}],
			gjpjData:[{}],
			wyptData:[{}],
			wyglData:[{}],
			ysjbqkData:[{}],
			yszjData:[{}],
			zldbData:[{}],
			ysjnData:[{}],
			yshbData:[{}],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			//校验规则
			validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
			showData:null,
			ywdy: null,
			ywxh: '',
			ywbh: '',
			zjlbLoadSt: '',
			zjlbData: [],
			gyqkOpts:[{text:'单独所有',value:'单独所有'}],
			jslbOpts:[
							{ text:'独建',value:'独建' },
							{ text:'主建',value:'主建' },
							{ text:'从建',value:'从建' },
						],
			ldgh:{
				shh:'',
				dhh:'',
				qhh:'',
				yxdshh:''
			},
			htwh:null,
			isgetList:true,
			canEdit:false,
			businessinfo:{},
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
			listData:{},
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
	async beforeRouteLeave(to, from, next) {
		this.bcysmj = 0;
		this.bcysts = 0;
		this.nsdj = null;
		this.bkslb = null;
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('apply','NoRefresh');
		}else{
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
			if(this.canEdit == true){
				if (this.$refs.form.validate()) {
					// window.scrollTo(0, 0);
					this.$getTop()
					this.Step ++;
				} else {
					// await this.$bit.scrollToErr();
					await this.$scrollToError();
				}
			}else{
				// window.scrollTo(0, 0);
				this.$getTop()
				this.Step ++;
			}
			
		},
		clickFWXX(value,lh,items2){
		    console.log('房屋信息',items2)
			this.itemsFWXX = items2;
		    this.itemsFWXX.lh=lh;
		    this.itemsFWXX.tmdj =this.roundFun((items2.nsdj*items2.jzmj)/items2.tnjzmj,2);
		    this.dialogFWXX = true;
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
		//抵押状况改变
		async dyzkChangeFn(e, param) {
			console.log("抵押状况",param);
			if(param==1){
				this.isappear = true;
			}else if(param==0){
				this.isappear = false;
				this.dyzh=null;
				this.dyqr=null;
				this.dyqrtyrq=null;
				this.dyqrtyzh=null;
				this.dyzhcn=null;
				this.dychcn=null;
				
			}
		},

		//初始化参数
		async in_Param() {
			//物业配件
			this.gdwyyfmj=null;
			this.hdwyyfmj=null;
			this.pjjdctcksl=null;
			this.snjdctcwsl=null;
			this.qtsm=null;
			this.htbh=null;
			this.pjqk=null;
			//预售基本情况
			this.tddy=null;
			this.dyzh=null;
			this.dyqr=null;
			this.dyqrtyrq=null;
			this.dyqrtyzh=null;
			this.cwqk=null;
			this.cwsm=null;
			this.dyzhcn=null;
			this.dychcn=null;
			this.ycgs=null;
			this.sfwx=null;
			this.bcsm=null;
			this.zxcn=null;
			//销售情况
			this.xsfs=null;
			this.xsdd=null;
			this.xffs=null;
			this.zxgrqch=null;
			this.zxyddhhm=null;
			this.dxgsqc=null;
			this.dxgszjhm=null;
			this.dxgrqch=null;
			this.dxyddhhm=null;
			//价格备案
			this.ywjgba=null;
			this.jgbawjh=null;
			this.pzbm=null;
			this.tbsm=null;
			//预售资金监管
			this.yh=null;
			this.jgyhzh=null;
			this.jgxybh=null;
		},
		//初始化
		async init() {
			this.Step = 0;
			this.htwh = null;
			this.ywbh = '';
			this.jdrData = [];
			this.zjlbData = [];
			this.jdqlData = {
				"gyqkArr":["单独所有"],
				"gyqk":"单独所有",
				"qlqsrq":null,
				"qljsrq":null,
			};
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
					this.getBusinessData('开发企业',aaa.grqch,aaa.zjhm);
					// this.baseInfo();
				}).catch(err=>{
					console.log(err);
				});
			}
			
			//this.zhlist = [];
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			this.htwh = null;
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.ywdy);
					}
					this.selectYwxl = this.ywdy.ywdy.ywdyxh;
					if(this.ywdy.hddy.hdwzh=='首活动' && this.ywdy.hddy.xtmc == '一体化' ){
						this.canEdit = true;
					}else{
						this.canEdit = false;
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
			
			await this.$api.queryDetailData({ywbh:this.ywbh}).then(async res1=>{
				console.log("queryDetailData");
				console.log(res1);
					this.ywxh = res1.ywxh;
					this.ywbh = res1.ywbh;
					// this.zd = res1.jd_f;
					this.zd = res1.businessinfo.ysfaInfo.ystdz[0];
					this.zhlist = res1.jd_f.zhlist;
					console.log('kk',this.zhlist)
					var a;
					for(let i = 0; this.zhlist.length > i; i++){
						a = this.$bit.housesGroupFn(this.zhlist[i].hlist).dy;
						console.log('aaa',a)
						this.zhlist[i].hlist = a
						this.zxhItems=this.zhlist;
						console.log('bbbb',this.zxhItems)
						this.ghbmxmmc=this.zhlist[0].xmmc;
						this.ghbmlh=this.zhlist[0].lh;
						for(let l = 0; this.zhlist[i].hlist.length > l; l++){
							for(let j = 0; this.zhlist[i].hlist[l].c.length > j; j++){
								for(let k = 0; this.zhlist[i].hlist[l].c[j].h.length > k; k++){
									Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"chooseFang",false);
									Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"choose","true");
									Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"syq","true");
									this.bcysts++;
									this.bcysmj += this.zhlist[i].hlist[l].c[j].h[k].jzmj;
								}
							}
							this.danyuanIndex[i]=0
							this.allChoose[i]=false
						}
					}
					this.bcysmj=this.roundFun(this.bcysmj,2)
					
					
					this.businessinfo=res1.businessinfo;
					this.jdqlData = res1.jd_ql.syq;
					// this.jdrData = res1.jd_gr;
					// console.log("将登人信息",this.jdrData);
					
					// this.jdgrNum = 0;
					// for(let i = 0; this.jdrData.length > i; i++){
					// 	if(this.jdrData[i].qllb == "所有权"){
					// 		this.jdgrNum++;
					// 	}
					// }
					
				    console.log("businessinfo信息",res1.businessinfo.ysfaInfo);
					if(res1.businessinfo.ysfaInfo==undefined){
						 console.log("3333333");
							this.ydghData=[{}];
							this.gcghData=[{}];
							this.zjgData=[{}];
							this.jsjdData=[{}];
							this.jsxmData=[{}];
							this.gytdData=[{}];
							this.sgxkData=[{}];
							this.gjpjData=[{}];
							this.wyptData=[{}];
							this.wyglData=[{}];
							this.ysjbqkData=[{}];
							this.yszjData=[{}];
							this.zldbData=[{}];
							this.ysjnData=[{}];
							this.yshbData=[{}];
							this.in_Param();
					}else{
						console.log("4444444");
						this.chaxunDetail(res1);
					}
					this.listData = res1;
					console.log("查询封装数据",this.listData);
					this.$loading.hide();
					this.ifShow = true;
				}).catch(async err => {
					console.log("err");
					await this.$loading.hide();
				});
			await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
					console.log("222222222",this.jdrDataz)
				}).catch(async err => {
					await this.$loading.hide();
				});
			this.queryhtpageFn();
		
		},
		async getBusinessData(dwlb,dwqch,zjhm){
			await this.$http.post("getBusinessData", {"dwlb":dwlb,"dwqch":dwqch,"zjhm": zjhm}).then(async res => {
				console.log(res);
				let resq = res.qyxx[0]
				let gr = {};
				gr.grqch = resq.dwqch;
				gr.zjhm = resq.zjhm;
				gr.zzzjhm = resq.zzzjhm;
				gr.zzsx1rq = resq.zzsx1rq;
				gr.zzsx2rq = resq.zzsx2rq;
				gr.qydhhm = resq.dh;
				gr.qydz = resq.lxxxdz;
				this.jdrDataz.push(gr);
				// this.jdrData.push(gr);
				this.fr.grqch = resq.frqch;
				this.fr.zjhm = resq.frzjhm;
				this.fr.lx.yddhhm = resq.frlxdh;
				this.fr.lx.yx = resq.fryx;
				await this.$loading.hide();
			}).catch(async err => {
				await this.$loading.hide();
			});
		},
		//保存业务
		async saveFn(callback) {
			this.baocunInfo(callback,1) 
		},
		//提交业务
		async savesubmitFn(callback) {
			this.baocunInfo(callback,2) 
		},
		
		//保存
		async baocunInfo(callback,parvalue) {
			await document.activeElement.blur();
			console.log("====parvalue",parvalue)
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				if (callback == void 0) {
					callback = () => {};
				}
				for(let i = 0;this.listData.jd_gr.length > i; i++){
					if(this.listData.jd_gr[i].qllb == "所有权"){
						let data = JSON.parse(JSON.stringify(this.listData.jd_gr[i]));
						for(let j = 0;this.listData.jd_gr.length > j; j++){
							if(data.grxh == this.listData.jd_gr[j].grxh){
								this.listData.jd_gr[j].grqch = data.grqch;
								this.listData.jd_gr[j].zjlb = data.zjlb;
								this.listData.jd_gr[j].zjhm = data.zjhm;
								this.listData.jd_gr[j].lxdh = data.lxdh;
								this.listData.jd_gr[j].wxno = data.wxno;
							}
						}
					}
				}
				
				delete this.listData.jd_ql["dyq"]
				delete this.listData.jd_ql["xzq"]
				delete this.listData.jd_ql["yyq"]
				for(let i = 0; this.jdgrNum > i; i++){
					let data = JSON.parse(JSON.stringify(this.jdqlData[i]));
					var syq = {}
					syq.grqch = data.grqch;
					syq.zjhm = data.zjhm;
					syq.qllx = data.qllx;
					syq.qlxz = data.qlxz;
					syq.qllb = data.qllb;
					syq.qljsrq = data.qljsrq;
					syq.qlqsrq = data.qlqsrq;
					syq.gyqk = data.gyqk;
					syq.bcysmj = this.bcysmj;
					syq.bcysts = this.bcysts;
					this.listData.jd_ql["syq"]=[]
					this.listData.jd_ql["syq"].push(syq)
				}
				
				
				var a ;
				for(let i = 0;this.listData.jd_gr.length > i; i++){
					if(this.listData.jd_gr[i].qllb == "所有权"){
						a = this.listData.jd_gr[i]
					}
				}
				// this.listData.jd_f = this.zd;
				
				let zlist = this.listData.jd_f.zhlist
				
				for(let i = 0; zlist.length > i; i++){
					// console.log(zlist)
					let hlist = [];
					// zlist[i].xqyh = zlist[i].xq
					for(let j = 0; zlist[i].hlist.length > j; j++){
						for(let k = 0; zlist[i].hlist[j].c.length > k; k++){
							for(let l = 0; zlist[i].hlist[j].c[k].h.length > l; l++){
								hlist.push(zlist[i].hlist[j].c[k].h[l])
							}
						}
					}
					
					zlist[i].hlist = hlist
				}
				this.listData.jd_f.zhlist = zlist;
				
				this.listData.jd_gr=[]
				this.listData.zjr=[]
				this.listData.jd_gr.push(a)
				
				this.listData.businessinfo.ysfainfo = {};
				this.listData.businessinfo.ysfainfo.ysydghz=this.ydghData;
				this.listData.businessinfo.ysfainfo.ysjsghz=this.gcghData;
				this.listData.businessinfo.ysfainfo.yszjg=this.zjgData;
				this.listData.businessinfo.ysfainfo.ysjsjd=this.jsjdData;
				this.listData.businessinfo.ysfainfo.jsxm=this.jsxmData;
				// this.listData.businessinfo.ysfainfo.ystdz=this.gytdData;
				this.listData.businessinfo.ysfainfo.ystdz=[this.zd];
				this.listData.businessinfo.ysfainfo.yssgz=this.sgxkData;
				this.listData.businessinfo.ysfainfo.ysgjpt=this.gjpjData;
			
				this.listData.businessinfo.ysfainfo.ysptjs=this.wyptData;
				this.listData.businessinfo.ysfainfo.yswygl=this.wyglData;
			
				this.listData.businessinfo.ysfainfo.ysjbqk=this.ysjbqkData;
				this.listData.businessinfo.ysfainfo.ysyszj=this.yszjData;
				this.listData.businessinfo.ysfainfo.yszldb=this.zldbData;
				this.listData.businessinfo.ysfainfo.ysjn=this.ysjnData;
				this.listData.businessinfo.ysfainfo.yshb=this.yshbData;
				this.listData.businessinfo.ysfainfo.yshb=this.yshbData;
				let grlist = [];
				grlist.push(this.fr);
				grlist.push(this.fzr);
				grlist.push(this.dlr);
				this.listData.businessinfo.ysfainfo.grList = grlist;
			
				console.log("listData1111");
				console.log(this.listData);
				
				
				await this.$api.saveData(this.listData).then(async res => {
						this.ywbh = res;
						if(parvalue==1){
							await this.query_Detail(res);
						}
						for(let i = 0; this.listData.jd_f.zhlist.length > i; i++){
							var a = this.$bit.housesGroupFn(this.listData.jd_f.zhlist[i].hlist).dy;
							this.listData.jd_f.zhlist[i].hlist = a
							this.ghbmxmmc=this.listData.jd_f.zhlist[0].xmmc;
							this.ghbmlh=this.listData.jd_f.zhlist[0].lh;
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
		
		//查询详细参数
		async chaxunDetail(res1) {
				this.ydghData=res1.businessinfo.ysfaInfo.ysydghz;
				this.gcghData=res1.businessinfo.ysfaInfo.ysjsghz;
				this.zjgData=res1.businessinfo.ysfaInfo.yszjg;
				this.jsjdData=res1.businessinfo.ysfaInfo.ysjsjd;
				this.jsxmData=res1.businessinfo.ysfaInfo.jsxm;
				this.gytdData=res1.businessinfo.ysfaInfo.ystdz;
				this.sgxkData=res1.businessinfo.ysfaInfo.yssgz;
				this.wyptData=res1.businessinfo.ysfaInfo.ysptjs;
				this.gdwyyfmj=this.wyptData[0].gdwyyfmj;
				this.hdwyyfmj=this.wyptData[0].hdwyyfmj;
				this.pjjdctcksl=this.wyptData[0].pjjdctcksl;
				this.snjdctcwsl=this.wyptData[0].snjdctcwsl;
				this.qtsm=this.wyptData[0].qtsm;
				this.htbh=this.wyptData[0].htbh;
				this.pjqk=this.wyptData[0].pjqk;
				this.wyglData=res1.businessinfo.ysfaInfo.yswygl;
				this.ysjbqkData=res1.businessinfo.ysfaInfo.ysjbqk;
				this.tddy=this.ysjbqkData[0].tddy;
				this.dyzh=this.ysjbqkData[0].dyzh;
				this.dyqr=this.ysjbqkData[0].dyqr;
				this.dyqrtyrq=this.ysjbqkData[0].dyqrtyrq;
				this.dyqrtyzh=this.ysjbqkData[0].dyqrtyzh;
				this.cwqk=this.ysjbqkData[0].cwqk;
				this.cwsm=this.ysjbqkData[0].cwsm;
				this.dyzhcn=this.ysjbqkData[0].dyzhcn;
				this.dychcn=this.ysjbqkData[0].dychcn;
				this.ycgs=this.ysjbqkData[0].ycgs;
				this.sfwx=this.ysjbqkData[0].sfwx;
				this.bcsm=this.ysjbqkData[0].bcsm;
				this.zxcn=this.ysjbqkData[0].zxcn;
				this.xsfs=this.ysjbqkData[0].xsfs;
				this.xsdd=this.ysjbqkData[0].xsdd;
				this.xffs=this.ysjbqkData[0].xffs;
				this.zxgrqch=this.ysjbqkData[0].zxgrqch;
				this.zxyddhhm=this.ysjbqkData[0].zxyddhhm;
				this.dxgsqc=this.ysjbqkData[0].dxgsqc;
				this.dxgszjhm=this.ysjbqkData[0].dxgszjhm;
				this.dxgrqch=this.ysjbqkData[0].dxgrqch;
				this.dxyddhhm=this.ysjbqkData[0].dxyddhhm;
				this.ywjgba=this.ysjbqkData[0].ywjgba;
				this.jgbawjh=this.ysjbqkData[0].jgbawjh;
				this.pzbm=this.ysjbqkData[0].pzbm;
				this.tbsm=this.ysjbqkData[0].tbsm;
				this.cwsm=this.ysjbqkData[0].cwsm;
				this.yszjData=res1.businessinfo.ysfaInfo.ysyszj;
				this.yh=this.yszjData[0].yh;
				this.jgyhzh=this.yszjData[0].jgyhzh;
				this.jgxybh=this.yszjData[0].jgxybh;
				this.zldbData=res1.businessinfo.ysfaInfo.yszldb;
				this.ysjnData=res1.businessinfo.ysfaInfo.ysjn;
				this.yshbData=res1.businessinfo.ysfaInfo.yshb;
				// this.grList=res1.businessinfo.ysfaInfo.grList;
				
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
				
		},
		
		async query_Detail(ywbh) {
			await this.$api.queryDetailData({ywbh:ywbh}).then(async res1=>{
				console.log("query_Detail");
				this.businessinfo=res1.businessinfo;
				this.chaxunDetail(res1);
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
				await this.savesubmitFn(async () => {
					await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
						await this.$loading.show();
						this.tiTiaoData();
					});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		async jiaoyanZjjg(){
			for(let i = 0; this.yszjData.length > i; i++){
				if(this.yszjData[i].yh==null || this.yszjData[i].jgyhzh==null || this.yszjData[i].jgxybh==null || this.yszjData[i].jged==null){
					console.log("yushou资金ssss",this.yszjData[i].zh)
					if(this.yszjData[i].yh==null){
						this.Step = 11;
						await this.$message.error('请填写监管银行。008ZYX');
						await this.$loading.hide();
						return false;
					}else if(this.yszjData[i].jgyhzh==null){
						this.Step = 11;
						await this.$message.error('请填写监管银行账号。008ZYX');
						await this.$loading.hide();
						return false;
					}else if(this.yszjData[i].jgxybh==null){
						this.Step = 11;
						await this.$message.error('请填写监管协议编号。008ZYX');
						await this.$loading.hide();
						return false;
					}else if(this.yszjData[i].jged==null){
						this.Step = 11;
						await this.$message.error('请填写监管额度。008ZYX');
						await this.$loading.hide();
						return false;
					}
				}
			}
		},
		async tiTiaoData(){
			await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
				await this.$loading.hide();
				await this.$message.success('提交成功!');
				this.$bit.router.replace('/index');
			}).catch(err=>{this.$loading.hide();});
		},

		//添加
		async addNew(value){
			if(value==1){
				this.ydghData.push({
					yddw:this.ydghData[0].yddw,
					// xmmc:this.ydghData[0].xmmc
				})
			}else if(value==2){
				this.gytdData.push({
					syqr:this.gytdData[0].syqr
				})
			}else if(value==3){
				this.gcghData.push({
					jsdw:this.gcghData[0].jsdw,
					// xmmc:this.gcghData[0].xmmc
				})
			}else if(value==4){
				this.sgxkData.push({
					jsdw:this.sgxkData[0].jsdw,
					// gcmc:this.sgxkData[0].gcmc
				})
			}else if(value==5){
				this.wyptData.push({xh:""});
			}else if(value==6){
				this.ysjbqkData.push({xh:""});
			}else if(value==7){
				this.yszjData.push({xh:""});
			}
		},
		//删除
		async delFn(value,i,zjxh){
			let dfn={};
			let zjmc;
			console.log(zjxh);
			if(value==1){
				zjmc="ysydghz";
				dfn=this.ydghData;
			}else if(value==2){
				zjmc="ystdz";
				dfn=this.gytdData;
			}else if(value==3){
				zjmc="ysjsghz"
				dfn=this.gcghData;
			}else if(value==4){
				zjmc="yssgz";
				dfn=this.sgxkData;
			}else if(value==5){
				zjmc="ysptjs";
				dfn=this.wyptData;
			}else if(value==6){
				zjmc="ysjbqk";
				dfn=this.ysjbqkData;
			}else if(value==7){
				zjmc="ysyszj";
				dfn=this.yszjData;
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
		
		//楼盘表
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
								if( this.zhlist[zh1Index].hlist[i].c[j].h[k].syq == 'true' ){//未做过预售许可的才能被点击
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
								if( this.zhlist[zh1Index].hlist[i].c[j].h[k].syq == 'true' ){//未做过预售许可的才能被点击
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
							if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].syq == 'true' ){//未做过预售许可的才能被点击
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
							if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].syq == 'true' ){//未做过预售许可的才能被点击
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
						if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].syq == 'true' ){//未做过预售许可的才能被点击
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
						if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].syq == 'true' ){//未做过预售许可的才能被点击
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
				if( this.zhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].syq == 'true' ){//未做过预售许可的才能被点击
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
			// this.danYuanHao = this.zhlist[i][this.danyuanIndex[i]].dy;
		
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
		async uploadFile1(e,listData){
			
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
						  console.log("this.listData",listData);
						  let zlist = listData.jd_f.zhlist
						  if(res.hList){
							 for(let i = 0; zlist.length > i; i++){
								for(let j = 0; zlist[i].hlist.length > j; j++){
									for(let k = 0; zlist[i].hlist[j].c.length > k; k++){
										for(let l = 0; zlist[i].hlist[j].c[k].h.length > l; l++){
											for(let f = 0; res.hList.length > f; f++){
												if(zlist[i].hlist[j].c[k].h[l].hdjdydm==res.hList[f].hdjdydm){
													console.log("===4=====",4);
													zlist[i].hlist[j].c[k].h[l].nsdj = res.hList[f].nsdj;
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
		//margin: 8px auto;
		width:100%;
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
