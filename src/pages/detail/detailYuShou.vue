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
					<v-tab :value="1">2.开发企业</v-tab>
					<v-tab :value="2">3.不动产</v-tab>
					<v-tab :value="3">4.物权</v-tab>
					<v-tab :value="4">5.预售用地规划证</v-tab>
					<v-tab :value="5">6.预售土地证</v-tab>
					<v-tab :value="6">7.预售建设规划证</v-tab>
					<v-tab :value="7">8.预售施工证</v-tab>
					<v-tab :value="8">9.预售配套建设</v-tab>
					<v-tab :value="9">10.预售物业管理</v-tab>
					<v-tab :value="10">11.预售基本情况</v-tab>
					<v-tab :value="11">12.资金监管情况</v-tab>
					<v-tab :value="12">13.预售质量担保</v-tab>
					<v-tab :value="13">14.预售节能环保</v-tab>
					<v-tab :value="14" v-if="this.ywbh != ''">15.预售方案和附件上传</v-tab>
					<v-tab :value="15" v-if="htwh&&(this.ywbh != '')">16.合同</v-tab>
					
					<!-- <v-tab :value="htwh&&(this.ywbh != '')? 5:4" v-if="zjlbLoadSt == 'success' && zjlbData.length > 0">{{htwh&&(this.ywbh != '')?6:5}}.资料</v-tab> -->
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
					<!-- 将登人 -->
					<template v-if="jdrData.length > 0">
						<div class="modules-div">
							<v-card flat>
							<div class="modules-content" style="margin-top: 20px;" v-for="(gr, index) in jdrData" :key="'index2_' + index">
								<v-card outlined v-if="gr.qllb == '所有权'">
									<!-- <v-btn v-if="jdrData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="角色" disabled :rules="formRules.NOEmpty" v-model="gr.grlb"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="全称" disabled :rules="formRules.NOEmpty" v-model="gr.grqch"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件名称" disabled :rules="formRules.NOEmpty" v-model="gr.zjlb"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" disabled :rules="formRules.NOEmpty" v-model="gr.zjhm"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系电话" :disabled="!canEdit" v-model="gr.lxdh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="微信号" :disabled="!canEdit" v-model="gr.wxno"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							</v-card>
						</div>
					</template>
				</v-form>
			</div>


			<div class="pa-2" v-if="Step == 2">
				<v-form ref="form" lazy-validation>
					<!-- 将登房 -->
					<template v-if="zhlist && zhlist.length > 0">
						<div class="modules-div">
							<v-card flat>
							<!-- <div class="bit-title"><bit-title title="不动产"></bit-title></div> -->
							<div class="modules-content" style="margin-top: 20px;">
								<v-row class="pa-0 ma-0">
									<v-expansion-panels popout >
										<v-expansion-panel  v-for="(item,i) in zhlist" :key="i" style="max-width: calc(100% - 5px);margin-top: 10px;">
											<v-card-text class="pa-2 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" dense disabled v-model="item.lh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总层数" dense disabled v-model="item.zcs"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" dense disabled v-model="item.xqyh"></bit-input></v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" dense disabled v-model="item.zl"></bit-input></v-col>
												</v-row>
											</v-card-text>
										<v-expansion-panel-header  @click="removeChoosed">
											
											<template v-slot:default="{ open }">
											    <v-row no-gutters>
											        <v-col cols="4" style="color:#7BCF34;">楼盘表</v-col>
													<v-col cols="8" v-if="open" dense float class="float-right">
														<v-col  class="" v-if="canEdit">
															<v-btn  top float small right max-width="80" class="mr-2 blue lighten-1 float-right"
															 rounded dark @click.stop="openQuick(i)">拟售单价</v-btn>
														</v-col>
													</v-col>
											    </v-row>
											</template>
										</v-expansion-panel-header>
										<v-expansion-panel-content class="panel-content" style="margin-left: -20px;margin-right: -20px;">
											<!-- <div v-for="(item2,j) in item.hlist" :key="j">{{item2.fh}}</div> -->
											<!-- <v-row align="start" justify="center">
												<v-chip class="ma-2" dark color="#f0ad4e" v-for="(item2,j) in item.hlist" :key="j">
												<v-icon left>mdi-home</v-icon>
												{{item2.fh}}
												</v-chip>
											</v-row> -->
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
																
															</v-card>
														</div>
													</v-col>
													</v-col>
												</v-row>
												</v-container>
											</v-carousel-item>
											</v-carousel>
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
												<bit-input required auto-grow label="拟售单价(元/㎡)" v-model="nsdj" :rules="formRules.float2Rules"
												 clearable></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
									<v-card-actions>
										<v-col class="pt-0 d-flex justify-space-around" cols="12">
											<v-btn color="primary" @click="quickCreate()">保存</v-btn>
										</v-col>
									</v-card-actions>
								</v-form>
							</v-card>
						</v-dialog>
					</v-row>
				</template>
			</div>

			<div class="pa-2" v-if="Step == 3">
				<v-form ref="form" lazy-validation>
					<!-- 将登权利 -->
					<template>
						<div class="modules-div">
							<v-card flat>
							<!-- <div class="bit-title"><bit-title title="物权"></bit-title></div> -->
							<div class="modules-content" style="margin-top: 20px;" v-for="(syq, index) in jdqlData" :key="'index3_' + index">
								<!-- 该个人是受让方才添加权利 -->
								<v-card outlined v-if="index < jdgrNum">
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="全称" disabled v-model="syq.grqch"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" disabled v-model="syq.zjhm"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="共有情况" :disabled="!canEdit" :items="gyqkArr" v-model="syq.gyqk"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="权利性质" :disabled="!canEdit" :items="qlxzData" v-model="syq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="权利类型" :disabled="!canEdit" :items="qllxData" v-model="syq.qllx" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="!canEdit" label="土地使用起始日期" v-model="syq.qlqsrq" :max="syq.qljsrq" :rules="formRules.NOEmpty" :required="true"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="!canEdit" label="土地使用结束日期" :min="syq.qlqsrq" :rules="formRules.NOEmpty" :required="true" v-model="syq.qljsrq" ></bit-date></v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="申请预售范围" v-model="syq.wqqk"></bit-input></v-col> -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次申请预售面积(㎡)" disabled v-model="bcysmj"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次预售套数" disabled v-model="bcysts"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							</v-card>
						</div>
					</template>	
				</v-form>
			</div>

			<!-- 5.预售用地规划证 -->
			<div class="pa-2" v-if="Step == 4">
				<v-form ref="form" lazy-validation>
					<!-- 预售用地规划证 -->	
						<div class="modules-div">
							<v-card flat>
							<div class="bit-title"><bit-title title="建设用地规划许可证"></bit-title></div>	
							<div class="modules-content" style="margin-top: 10px;" v-for="(ydgh, index) in ydghData" :key="'index4_' + index">
								<v-card outlined> 
									<v-card-actions v-if="canEdit">
										<v-spacer></v-spacer>
										<v-btn dark color="green" fab x-small @click="addNew(1)"><v-icon size="28">mdi-plus</v-icon></v-btn>
										<v-btn dark color="red" fab x-small @click="delFn(1,index,ydgh.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
									</v-card-actions>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落" :disabled="!canEdit"  v-model="ydgh.lh" :items="zxhItems" :required="true" item-text="zl" item-value="zxh"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设用地规划许可证号" :disabled="!canEdit" v-model="ydgh.zh" :rules="formRules.NOEmpty" :required="true" clearable append-icon="mdi-magnify" @click:append="searchZhInfo(ydgh.zh,index,'ysydghz')"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="用地单位" :disabled="!canEdit" v-model="ydgh.yddw" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="ydgh.xmmc" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="区县" :disabled="!canEdit" v-model="ydgh.qx" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷" :disabled="!canEdit" v-model="ydgh.ljx" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="院门牌号" :disabled="!canEdit" v-model="ydgh.ymph" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="用地地址" :disabled="!canEdit" v-model="ydgh.yddz" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设规模" :disabled="!canEdit" v-model="ydgh.jsgm" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="用地面积" :disabled="!canEdit" v-model="ydgh.ydmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="发证日期" :disabled="!canEdit" v-model="ydgh.fzrq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="ydgh.xh"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
								
							</div>
							</v-card>
						</div>
						
				</v-form>
			</div>
			
			<!-- 6.预售土地证 -->
			<div class="pa-2" v-if="Step == 5">
				<v-form ref="form" lazy-validation>
					
						<div class="modules-div">
							<v-card flat>
							<div class="bit-title"><bit-title title="国有土地使用权证"></bit-title></div>	
							<div class="modules-content" v-for="(gytd, index) in gytdData" :key="'index5_' + index">
								<v-card outlined>
									<!-- <v-card-actions v-if="canEdit">
										<v-spacer></v-spacer>
										<v-btn dark color="green" fab x-small @click="addNew(2)"><v-icon size="28">mdi-plus</v-icon></v-btn>
										<v-btn dark color="red" fab x-small @click="delFn(2,index,gytd.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
									</v-card-actions> -->
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" v-model="gytd.xh"></bit-input></v-col> -->
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落" :disabled="!canEdit"  v-model="gytd.lh" :items="zxhItems"  item-text="zl" item-value="zxh"></bit-select></v-col> -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="国有土地使用权证号" :disabled="!canEdit" v-model="gytd.tdsyzh" :rules="formRules.NOEmpty" :required="true" clearable append-icon="mdi-magnify" @click:append="searchZhInfo(gytd.tdsyzh,index,'ystdz')"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权取得方式" :disabled="!canEdit" v-model="gytd.qdfs" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权人"  :disabled="!canEdit" v-model="gytd.syqr" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="取得价格" :disabled="!canEdit" uppercase suffix="元" v-model="gytd.qdjg" :rules="validateRules.mjRulesCanNull" clearable ></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地地号" :disabled="!canEdit" v-model="gytd.zddm" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="地块名称"  :disabled="!canEdit" v-model="gytd.dkmc" clearable auto-grow></bit-input></v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="区属" :disabled="!canEdit" v-model="gytd.qs" clearable auto-grow></bit-input></v-col> -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷" :disabled="!canEdit" v-model="gytd.ljx" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="院门牌号" :disabled="!canEdit" v-model="gytd.xqyh" clearable auto-grow></bit-input></v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="坐落" :disabled="!canEdit" v-model="gytd.zl" clearable auto-grow></bit-input></v-col> -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地挂牌出让合同编号" :disabled="!canEdit" v-model="gytd.tdhtgphtbh" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地批准用途" :disabled="!canEdit" v-model="gytd.tdyt" clearable :rules="formRules.NOEmpty" :required="true" auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="使用权面积" :disabled="!canEdit" v-model="gytd.jzzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="使用权起始日期" :disabled="!canEdit" :today="false" v-model="gytd.qsrq" :max="gytd.zzrq" :rules="formRules.NOEmpty" :required="true" ></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="使用权终止日期" :disabled="!canEdit" :today="false" :min="gytd.qsrq" :rules="formRules.NOEmpty" :required="true" v-model="gytd.zzrq" ></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="土地权利类型" :disabled="!canEdit" :items="qllxData" v-model="gytd.qllx" item-text="dickey" item-value="dicvalue" :rules="formRules.NOEmpty" :required="true"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="土地权利性质" :disabled="!canEdit" :items="qlxzData" v-model="gytd.qlxz" item-text="dickey" item-value="dicvalue" :rules="formRules.NOEmpty" :required="true"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="发证日期" :disabled="!canEdit" v-model="gytd.fzrq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="gytd.xh"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							</v-card>
						</div>
				</v-form>
			</div>
			
			<!-- 7.预售建设规划证 -->
			<div class="pa-2" v-if="Step == 6">
				<v-form ref="form" lazy-validation>
					
						<div class="modules-div">
							<v-card flat>
							<div class="bit-title"><bit-title title="建设工程规划许可证"></bit-title></div>	
							<div class="modules-content" style="margin-top: 10px;" v-for="(gcgh, index) in gcghData" :key="'index6_' + index">
								<v-card outlined>
									<v-card-actions v-if="canEdit">
										<v-spacer></v-spacer>
										<v-btn dark color="green" fab x-small @click="addNew(3)"><v-icon size="28">mdi-plus</v-icon></v-btn>
										<v-btn dark color="red" fab x-small @click="delFn(3,index,gcgh.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
									</v-card-actions>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落" :disabled="!canEdit"  v-model="gcgh.lh" :required="true" :items="zxhItems"  item-text="zl" item-value="zxh"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号" :disabled="!canEdit" v-model="gcgh.zh" :rules="formRules.NOEmpty" :required="true" clearable append-icon="mdi-magnify" @click:append="searchZhInfo(gcgh.zh,index,'ysjsghz')"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设单位" :disabled="!canEdit" v-model="gcgh.jsdw" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="gcgh.xmmc" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设地址" :disabled="!canEdit" v-model="gcgh.jsdz" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑面积" :disabled="!canEdit" v-model="gcgh.jzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="容积率" :disabled="!canEdit" v-model="gcgh.rjl" :rules="validateRules.mjRulesCanNull" suffix="%" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化率" :disabled="!canEdit" v-model="gcgh.lhl" :rules="validateRules.mjRulesCanNull" suffix="%" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅面积" :disabled="!canEdit" v-model="gcgh.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="商业面积" :disabled="!canEdit" v-model="gcgh.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="办公面积" :disabled="!canEdit" v-model="gcgh.bgmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="发证日期" :disabled="!canEdit" v-model="gcgh.fzrq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅套数" :disabled="!canEdit" v-model="gcgh.zzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="车位套数" :disabled="!canEdit" v-model="gcgh.cwts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他套数" :disabled="!canEdit" v-model="gcgh.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他面积" :disabled="!canEdit" v-model="gcgh.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="gcgh.xh"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							</v-card>
						</div>
				</v-form>
			</div>

			<!-- 8.预售施工证 -->
			<div class="pa-2" v-if="Step == 7">
				<v-form ref="form" lazy-validation>
					
						<div class="modules-div">
							<v-card flat>
							<div class="bit-title"><bit-title title="建筑工程施工许可证"></bit-title></div>
							<div class="modules-content" style="margin-top: 10px;" v-for="(sgxk, index) in sgxkData" :key="'index7_' + index">
								<v-card outlined>
									<v-card-actions v-if="canEdit">
										<v-spacer></v-spacer>
										<v-btn dark color="green" fab x-small @click="addNew(4)"><v-icon size="28">mdi-plus</v-icon></v-btn>
										<v-btn dark color="red" fab x-small @click="delFn(4,index,sgxk.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
									</v-card-actions>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落" :disabled="!canEdit"  v-model="sgxk.lh" :required="true" :items="zxhItems"  item-text="zl" item-value="zxh"></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑工程施工许可证号" :disabled="!canEdit" v-model="sgxk.zh" :rules="formRules.NOEmpty" :required="true" clearable append-icon="mdi-magnify" @click:append="searchZhInfo(sgxk.zh,index,'yssgz')"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="有效起始日期" :disabled="!canEdit" v-model="sgxk.qsrq" :max="sgxk.zzrq" :today="false" ></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="有效终止日期" :disabled="!canEdit" :min="sgxk.qsrq"  v-model="sgxk.zzrq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设单位" :disabled="!canEdit" v-model="sgxk.jsdw" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设地址" :disabled="!canEdit" v-model="sgxk.jsdz" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑规模" :disabled="!canEdit" v-model="sgxk.jzgm" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="工程名称" :disabled="!canEdit" v-model="sgxk.gcmc" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="施工单位" :disabled="!canEdit" v-model="sgxk.sgdw" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="施工进度" :disabled="!canEdit" v-model="sgxk.sgjd" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="设计单位" :disabled="!canEdit" v-model="sgxk.sjdw" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="合同价格" :disabled="!canEdit" uppercase suffix="元" v-model="sgxk.htjg" :rules="validateRules.mjRulesCanNull" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="合同开工日期" :disabled="!canEdit" v-model="sgxk.kgrq" :max="sgxk.jgrq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="合同竣工日期" :disabled="!canEdit" :min="sgxk.kgrq" v-model="sgxk.jgrq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设总期数" :disabled="!canEdit" v-model="sgxk.jszqs" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="当前建设期数" :disabled="!canEdit" v-model="sgxk.dqqs" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监理单位" :disabled="!canEdit" v-model="sgxk.jldw" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="发证日期" :disabled="!canEdit" v-model="sgxk.fzrq" :today="false"></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="sgxk.xh"></bit-input></v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							</v-card>
						</div>
				</v-form>
			</div>
			
			<!-- 10.物业配套 -->
			
			<div class="pa-2" v-if="Step == 8">
				<v-form ref="form" lazy-validation>
						<div class="modules-div">
							<v-card flat>
							<div class="bit-title"><bit-title title="物业配套建设基本情况"></bit-title></div>
							<div class="modules-content" >
								
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="条例规定的物业管理用房面积" :disabled="!canEdit" v-model="gdwyyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划核定的物业管理用房面积" :disabled="!canEdit" v-model="hdwyyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="备注" v-model="bz" :disabled="!canEdit" clearable auto-grow></bit-input></v-col> -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="配建机动车停车库数量(个)" :disabled="!canEdit" v-model="pjjdctcksl" :rules="validateRules.mjRulesCanNull" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="室内机动车停车位数量(个)" :disabled="!canEdit" v-model="snjdctcwsl" :rules="validateRules.mjRulesCanNull" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他说明" v-model="qtsm" :disabled="!canEdit" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="《建设用地出让合同》编号" :disabled="!canEdit" v-model="htbh" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目配建情况说明" :disabled="!canEdit" v-model="pjqk" clearable auto-grow></bit-input></v-col>
											
											<div class="modules-content" >
												<div class="bit-title"><bit-title title="物业配件申请情况"></bit-title></div>
												<div style="margin-top: 10px;" v-for="(wypt, index) in wyptData" :key="'index9_' + index">
													<v-card outlined>
														<v-card-actions v-if="canEdit">
															<v-spacer></v-spacer>
															<v-btn dark color="green" fab x-small @click="addNew(5)"><v-icon size="28">mdi-plus</v-icon></v-btn>
															<v-btn dark color="red" fab x-small @click="delFn(5,index,wypt.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
														</v-card-actions>
														<v-card-text class="pa-2 pb-3 pt-1" >
															<v-row class="pa-0 ma-0">
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="申报情况" :disabled="!canEdit" v-model="wypt.sbqk" clearable auto-grow></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="预售许可证号" :disabled="!canEdit" v-model="wypt.ysxkzh" clearable auto-grow></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="坐落位置(幢号、室号)" :disabled="!canEdit" v-model="wypt.zlwz" clearable></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理用房面积" :disabled="!canEdit" v-model="wypt.wyyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区用房面积" :disabled="!canEdit" v-model="wypt.sqyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他配套用房面积" :disabled="!canEdit" v-model="wypt.qtptyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="备注" :disabled="!canEdit" v-model="wypt.bz" clearable auto-grow></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="wypt.xh"></bit-input></v-col>
															</v-row>
														</v-card-text>
													</v-card>
												</div>
											</div>
										</v-row>
									</v-card-text>
								</v-card>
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
						<div class="bit-title"><bit-title title="物业管理基本情况"></bit-title></div>
						<div class="modules-content" v-for="(wygl, index) in wyglData" :key="'wyglIndex_' + index">
							<v-card outlined>
								<!-- <v-btn v-if="wyglData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(wygl)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业选聘方式" :disabled="!canEdit" v-model="wygl.ywxpfs" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业选聘机构" :disabled="!canEdit" v-model="wygl.wyxpjg" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="备案机构"  :disabled="!canEdit" v-model="wygl.bajgmc" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="前期物业服务合同签订日期" :disabled="!canEdit" v-model="wygl.qqwyhtqdrq" :today="false"></bit-date></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业管理企业名称" :disabled="!canEdit" v-model="wygl.qqywmc" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="前期物业管理统一社会信用代码"  :disabled="!canEdit" v-model="wygl.qqywzzzh" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理区域四至界线-东至" :disabled="!canEdit" v-model="wygl.wygldz" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理区域四至界线-南至" :disabled="!canEdit" v-model="wygl.wyglnz" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理区域四至界线-西至" :disabled="!canEdit" v-model="wygl.ywglxz" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理区域四至界线-北至" :disabled="!canEdit" v-model="wygl.wyglbz" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="物业管理备案日期" :disabled="!canEdit" v-model="wygl.wyglbarq" :today="false"></bit-date></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理备案地点" :disabled="!canEdit" v-model="wygl.wyglbadd" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业管理备案编号" :disabled="!canEdit" v-model="wygl.wyglbabh" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" disabled style="display:none" v-model="wygl.xh"></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
			</v-form>
		</div>
		<!-- 12.预售基本情况 -->
		<div class="pa-2" v-if="Step == 10">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="预售基本情况-抵押信息"></bit-title></div>
						<div class="modules-content" >
							<v-card outlined>
								<!-- <v-btn v-if="ysjbqkData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(ysjbqk)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="建设用地使用权权利抵押状况" :disabled="!canEdit" v-model="tddy" :items="$selectList.boolean" @change="dyzkChangeFn($event,tddy)" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="isappear"><bit-input label="已办理在建工程抵押的情况" :disabled="!canEdit" v-model="dyzh" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="isappear"><bit-input label="抵押权人" :disabled="!canEdit" v-model="dyqr" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="isappear"><bit-date label="同意办理预售许可证的日期" :disabled="!canEdit" v-model="dyqrtyrq" :today="false"></bit-date></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="isappear"><bit-input label="同意办理预售许可证的幢号" :disabled="!canEdit" v-model="dyqrtyzh" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="isappear"><bit-input label="抵押幢号" :disabled="!canEdit" v-model="dyzhcn" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="isappear"><bit-input label="抵押层号" :disabled="!canEdit" v-model="dychcn" clearable></bit-input></v-col>
										
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						<div class="bit-title"><bit-title title="预售基本情况-销售信息"></bit-title></div>
						<div class="modules-content" >
							<v-card outlined>
								<!-- <v-btn v-if="ysjbqkData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(ysjbqk)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="销售方式" :disabled="!canEdit" v-model="xsfs" :items="$selectList.xsfs" item-text="dickey" item-value="dickey"></bit-select></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="销售地点" :disabled="!canEdit" v-model="xsdd" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="自销负责人姓名" :disabled="!canEdit" v-model="zxgrqch" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="自销负责人联系方式" :disabled="!canEdit" v-model="zxyddhhm" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销公司名称" :disabled="!canEdit" v-model="dxgsqc" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销公司统一社会信用代码" :disabled="!canEdit" v-model="dxgszjhm" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销公司销售负责人姓名" :disabled="!canEdit" v-model="dxgrqch" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="代销公司销售负责人联系方式" :disabled="!canEdit" v-model="dxyddhhm" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-select label="选房方式" v-model="xffs"  :disabled="!canEdit" :items="[{dickey:'摇号',dicvalue:'摇号'},{dickey:'先到先选',dicvalue:'先到先选'}]" itemValue="dickey" itemText="dicvalue"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否允许向境外销售" :disabled="!canEdit" v-model="sfwx" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
										
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						<div class="bit-title"><bit-title title="预售基本情况-价格备案信息"></bit-title></div>
						<div class="modules-content" >
							<v-card outlined>
								<!-- <v-btn v-if="ysjbqkData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(ysjbqk)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="有无实行价格备案" :disabled="!canEdit" v-model="ywjgba" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="价格备案文件号" :disabled="!canEdit" v-model="jgbawjh" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="价格备案批准部门" :disabled="!canEdit" v-model="pzbm" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="价格备案特别说明" :disabled="!canEdit" v-model="tbsm" clearable></bit-input></v-col>
									
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						<div class="bit-title"><bit-title title="预售基本情况-其他信息补充说明"></bit-title></div>
						<div class="modules-content" >
							<v-card outlined>
								<!-- <v-btn v-if="ysjbqkData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(ysjbqk)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本期申报车位情况" :disabled="!canEdit" v-model="cwqk" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本期申报车位情况说明" :disabled="!canEdit" v-model="cwsm" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="房屋预售面积测绘公司" :disabled="!canEdit" v-model="ycgs" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装修承诺" :disabled="!canEdit" v-model="zxcn" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="补充说明" :disabled="!canEdit" v-model="bcsm" auto-grow clearable></bit-input></v-col>
										
										
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						<div class="bit-title"><bit-title title="本次申请房屋情况"></bit-title></div>
						<div class="modules-content" v-for="(ysjbqk, index) in ysjbqkData" :key="'ysjbqkIndex_' + index">
							<v-card outlined >
								<v-card-actions v-if="canEdit" >
									<v-spacer></v-spacer>
									<v-btn dark color="green" fab x-small @click="addNew(6)"><v-icon size="28">mdi-plus</v-icon></v-btn>
									<v-btn dark color="red" fab x-small @click="delFn(6,index,ysjbqk.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
								</v-card-actions>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落" :disabled="!canEdit"  v-model="ysjbqk.lh" :items="zxhItems" item-text="zl" item-value="zxh"></bit-select></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="期数" :disabled="!canEdit" v-model="ysjbqk.qs" auto-grow clearable></bit-input></v-col>
										<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" :disabled="!canEdit" v-model="ysjbqk.zh" auto-grow clearable></bit-input></v-col> -->
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划用途" :disabled="!canEdit" v-model="ysjbqk.ghyt" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="样板房坐落" :disabled="!canEdit" v-model="ysjbqk.ybfzl" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="不动产测量报告编号" :disabled="!canEdit" v-model="ysjbqk.chbgbm" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="销售面积（㎡）" :disabled="!canEdit" v-model="ysjbqk.xsmj" :rules="validateRules.mjRulesCanNull" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="套数（间、个）" :disabled="!canEdit"  v-model="ysjbqk.ts" :rules="validateRules.mjRulesCanNull" clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="装修类型" :disabled="!canEdit" v-model="ysjbqk.zxlx" :items="$selectList.zxsp" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工时间" :disabled="!canEdit" v-model="ysjbqk.njgsj" :today="false"></bit-date></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="拟售均价" :disabled="!canEdit" v-model="ysjbqk.nsjj" :rules="validateRules.mjRulesCanNull"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号"  style="display:none" disabled v-model="ysjbqk.xh"></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
			</v-form>
		</div>
		<!-- 13.资金监管情况 -->
		<div class="pa-2" v-if="Step == 11">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
							<div class="bit-title"><bit-title title="预售资金监管基本情况"></bit-title></div>
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行" :disabled="!canEdit" :required="true" v-model="yh" auto-grow clearable :rules="formRules.NOEmpty"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行账号" :disabled="!canEdit" :required="true" v-model="jgyhzh" auto-grow clearable :rules="formRules.NOEmpty"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管协议编号" :disabled="!canEdit" :required="true" v-model="jgxybh" auto-grow clearable :rules="formRules.NOEmpty"></bit-input></v-col>
										<div class="modules-content" v-for="(yszj, index) in yszjData" :key="'yszjIndex_' + index">
											<div outlined >
												<v-card-actions v-if="canEdit" >
													<v-spacer></v-spacer>
													<v-btn dark color="green" fab x-small @click="addNew(7)"><v-icon size="28">mdi-plus</v-icon></v-btn>
													<v-btn dark color="red" fab x-small @click="delFn(7,index,yszj.xh)"><v-icon size="28">mdi-minus</v-icon></v-btn>
												</v-card-actions>
												<v-card-text class="pa-2 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落" :disabled="!canEdit"  v-model="yszj.zbh" :items="zxhItems"  item-text="zl" item-value="zxh"></bit-select></v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管额度" :disabled="!canEdit" :required="true" v-model="yszj.jged" uppercase auto-grow clearable :rules="validateRules.mjRulesCanNull" suffix="元"></bit-input></v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="变更情况" :disabled="!canEdit" v-model="yszj.bgqk" auto-grow clearable></bit-input></v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" disabled style="display:none" v-model="yszj.xh" auto-grow clearable></bit-input></v-col>
													</v-row>
												</v-card-text>
											</div>
										</div>
									</v-row>
								</v-card-text>
							</v-card>
						</v-card>
					</div>
					
			</v-form>
		</div>
		<!-- 14.预售质量担保 -->
		<div class="pa-2" v-if="Step == 12">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="质量担保情况说明"></bit-title></div>
						<div class="modules-content" v-for="(zldb, index) in zldbData" :key="'zldbIndex_' + index">
							<v-card outlined>
								<!-- <v-btn v-if="zldbData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(zldb)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="质量责任承担主体公司变更名称" :disabled="!canEdit" v-model="zldb.dbqymcbg" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="白蚁防治受理单号" :disabled="!canEdit" v-model="zldb.byfzsldh" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="业主名称" :disabled="!canEdit" v-model="zldb.yzmc" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="担保企业经营范围"  :disabled="!canEdit" v-model="zldb.dbqyjyfw" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开发企业名称" :disabled="!canEdit" v-model="zldb.kfqymc" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="担保企业全称" :disabled="!canEdit" v-model="zldb.dbqymc" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住所" :disabled="!canEdit" v-model="zldb.zs" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="通讯地址"  :disabled="!canEdit" v-model="zldb.txdz" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="邮政编码" :disabled="!canEdit" v-model="zldb.yzbm" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="营业执照注册号" :disabled="!canEdit" v-model="zldb.yezzzch" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="法定代表人姓名" :disabled="!canEdit" v-model="zldb.fddbrxm" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="法定代表人联系电话" :disabled="!canEdit" v-model="zldb.fddbrlxdh" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="授权委托人姓名" :disabled="!canEdit" v-model="zldb.sqwtrxm" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="授权委托人联系电话" :disabled="!canEdit" v-model="zldb.sqwtrlxdh" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="签署时间" :disabled="!canEdit" v-model="zldb.qssj" :today="false"></bit-date></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="签署地点" :disabled="!canEdit" v-model="zldb.sqdd" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" disabled style="display:none" v-model="zldb.xh"></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
			</v-form>
		</div>
		<!-- 15.预售节能 -->
		<div class="pa-2" v-if="Step == 13">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="节能情况说明"></bit-title></div>
						<div class="modules-content" v-for="(ysjn, index) in ysjnData" :key="'ysjnIndex_' + index">
							<v-card outlined>
								<!-- <v-btn v-if="ysjnData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(ysjn)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落" :disabled="!canEdit"  v-model="ysjn.lh" :items="zxhItems"  item-text="zl" item-value="zxh"></bit-select></v-col> -->
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设单位" :disabled="!canEdit" v-model="ysjn.jsdw" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="ysjn.xmdc" auto-grow clearable></bit-input></v-col>
										<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" :disabled="!canEdit" v-model="ysjn.zh" auto-grow clearable></bit-input></v-col> -->
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住房能源消耗指标"  :disabled="!canEdit" v-model="ysjn.zfnyxhzb" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="屋面保温材料" :disabled="!canEdit" v-model="ysjn.cmbwcl" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="屋面保温层厚度(mm)" :disabled="!canEdit" v-model="ysjn.cmbwchd" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外墙墙体材料" :disabled="!canEdit" v-model="ysjn.wqqtcl" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外墙保温形式" :disabled="!canEdit" v-model="ysjn.wqbwxs" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外墙保温材料种类"  :disabled="!canEdit" v-model="ysjn.wqbwclzl" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外墙保温层厚度（北 墙）" :disabled="!canEdit" v-model="ysjn.bqbwchd" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外墙保温层厚度（东西南墙）" :disabled="!canEdit" v-model="ysjn.dxnqbwchd" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外门窗窗框型材" :disabled="!canEdit" v-model="ysjn.wmcckxc" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外门窗窗玻璃材料（东）"  :disabled="!canEdit" v-model="ysjn.wmccblcld" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外门窗窗玻璃材料（西）" :disabled="!canEdit" v-model="ysjn.wmccblclx" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外门窗窗玻璃材料（南）" :disabled="!canEdit" v-model="ysjn.wmccblcln" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="外门窗窗玻璃材料（北）" :disabled="!canEdit" v-model="ysjn.wmccblclb" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="遮阳措施" :disabled="!canEdit" v-model="ysjn.zycs" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他节能措施" :disabled="!canEdit"  v-model="ysjn.qtjncs" auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="ysjn.xh"></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="环保情况说明"></bit-title></div>
						<div class="modules-content" v-for="(yshb, index) in yshbData" :key="'yshbIndex_' + index">
							<v-card outlined>
								<!-- <v-btn v-if="yshbData.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(yshb)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
								<v-card-text class="pa-2 pb-3 pt-1">
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否进行土壤污染防治" :disabled="!canEdit" v-model="yshb.sfjxtrwrfz" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="yshb.xh"></bit-input></v-col>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
			</v-form>
		</div>
		<!-- 16.预售环保 -->
		<!-- <div class="pa-2" v-if="Step == 14">
			<v-form ref="form" lazy-validation>
					<div class="modules-div">
						<v-card flat>
						<div class="bit-title"><bit-title title="环保情况说明"></bit-title></div>
						<div class="modules-content" v-for="(yshb, index) in yshbData" :key="'yshbIndex_' + index">
							<v-card outlined>
								
								<v-card-text class="pa-2 pb-3 pt-1">
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否进行土壤污染防治" :disabled="!canEdit" v-model="yshb.sfjxtrwrfz" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="序号" style="display:none" disabled v-model="yshb.xh"></bit-input></v-col>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
			</v-form>
		</div> -->
		
		<!-- 17.pdf预览 -->
		<div class="pa-2" v-if="Step == 14&&this.ywbh != '' && htyl && htyl.length > 0">
			<v-form ref="form" lazy-validation>
				<div class="modules-div">
					<div class="bit-title"><bit-title title="预售方案"></bit-title></div>
					<div class="modules-content pa-2">
						<v-btn class="px-0 pr-3" v-for="(ht, index) in htyl" :key="index" depressed text color="primary" @click="goContractFn(ht)">
							<span style="line-height: 20px;font-size: 16px;">{{ ht.mc }}</span>
						</v-btn>
					</div>
				</div>
				<!-- 上传资料 拉取-->
				<div class="modules-div" >
					<template v-if="zjlbData && zjlbData.length>0">
						<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
					</template>
				</div>
			</v-form>	
		</div>
		
		<!-- 18.合同维护 -->
		<div class="pa-2" v-if="(Step == 15)&&htwh&&(this.ywbh != '')">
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
import { nameExit } from '@/pages/apply/name';
import upLoad from '@/components/uploads/zjdata';
import axios from 'axios';
export default {
	components: { upLoad },
	data() {
		return {
			nameExit,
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
			htyl:null,
			dialog: false,
			valid_piliang: true,
			isappear:true,
			isappear_zx:true,
			isappear_dx:true,
			Step:0,
			grlbOpts:[],
			zxhItems: [],
			zl:null,
			zxh:'',
			ifShow:false,
			selectYwxl:null,
			qllxData: [],
			qlxzData: [],
			zhlist: [],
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
			ydghData:[{}],
			gcghData:[{}],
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
						await this.$message.error('未查询到证书信息，请手动录入。008ZYX');
						/* let zsInfo ={
							"certificatenumber":zhParam
						}
						await this.$http.post("adiAllPost/dsj-dzzz-zzxz",zsInfo).then(async res => {
							await this.$loading.hide();
							console.log("四证返回数据：",res);
							this.zsChangeInfo(tablename,index,res);
						}).catch(async error => {
							await this.$loading.hide();
						}); */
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
		//销售方式改变
		async xsfsChangeFn(e, param) {
			console.log("销售方式",param);
			if(param=="自销"){
				this.isappear_zx = true;
				this.isappear_dx = false;
				this.dxgsqc=null;
				this.dxgszjhm=null;
				this.dxgrqch=null;
				this.dxyddhhm=null;
			}else if(param=="代销"){
				this.isappear_zx = false;
				this.isappear_dx = true;
				this.zxgrqch=null;
				this.zxyddhhm=null;
			}else if(param=="联合销售"){
				this.isappear_zx = true;
				this.isappear_dx = true;
			}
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
			this.gdwyyfmj=null;
			this.hdwyyfmj=null;
			this.pjjdctcksl=null;
			this.snjdctcwsl=null;
			this.qtsm=null;
			this.htbh=null;
			this.pjqk=null;
			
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
			this.xsfs=null;
			this.xsdd=null;
			this.xffs=null;
			this.zxgrqch=null;
			this.zxyddhhm=null;
			this.dxgsqc=null;
			this.dxgszjhm=null;
			this.dxgrqch=null;
			this.dxyddhhm=null;
			this.ywjgba=null;
			this.jgbawjh=null;
			this.pzbm=null;
			this.tbsm=null;
			
			this.yh=null;
			this.jgyhzh=null;
			this.jgxybh=null;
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
					
					this.zhlist = res1.jd_f.zhlist;
					console.log('kk',this.zhlist)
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
					this.jdrData = res1.jd_gr;
					console.log("将登人信息",this.jdrData);
					
					this.jdgrNum = 0;
					for(let i = 0; this.jdrData.length > i; i++){
						if(this.jdrData[i].qllb == "所有权"){
							this.jdgrNum++;
						}
					}
					
				    console.log("businessinfo信息",res1.businessinfo.ysfaInfo);
					if(res1.businessinfo.ysfaInfo==undefined){
						 console.log("3333333");
							this.ydghData=[{}];
							this.gcghData=[{}];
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
							
							this.gdwyyfmj=null;
							this.hdwyyfmj=null;
							this.pjjdctcksl=null;
							this.snjdctcwsl=null;
							this.qtsm=null;
							this.htbh=null;
							this.pjqk=null;
							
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
							
							this.xsfs=null;
							this.xsdd=null;
							this.xffs=null;
							this.zxgrqch=null;
							this.zxyddhhm=null;
							this.dxgsqc=null;
							this.dxgszjhm=null;
							this.dxgrqch=null;
							this.dxyddhhm=null;
							this.ywjgba=null;
							this.jgbawjh=null;
							this.pzbm=null;
							this.tbsm=null;
							
							this.yh=null;
							this.jgyhzh=null;
							this.jgxybh=null;
					}else{
						 console.log("4444444");
						if(res1.businessinfo.ysfaInfo.ysydghz==undefined){
							this.ydghData=[{}];
						}else{
							this.ydghData=res1.businessinfo.ysfaInfo.ysydghz;
						}
						if(res1.businessinfo.ysfaInfo.ysjsghz==undefined){
							this.gcghData=[{}];
						}else{
							this.gcghData=res1.businessinfo.ysfaInfo.ysjsghz;
						}
						if(res1.businessinfo.ysfaInfo.ystdz==undefined){
							this.gytdData=[{}];
						}else{
							this.gytdData=res1.businessinfo.ysfaInfo.ystdz;
						}
						if(res1.businessinfo.ysfaInfo.yssgz==undefined){
							this.sgxkData=[{}];
						}else{
							this.sgxkData=res1.businessinfo.ysfaInfo.yssgz;
						}
						if(res1.businessinfo.ysfaInfo.ysgjpt==undefined){
							this.gjpjData=[{}];
						}else{
							this.gjpjData=res1.businessinfo.ysfaInfo.ysgjpt;
						}
						if(res1.businessinfo.ysfaInfo.ysptjs==undefined){
							this.wyptData=[{}];
						}else{
							this.wyptData=res1.businessinfo.ysfaInfo.ysptjs;
							this.gdwyyfmj=this.wyptData[0].gdwyyfmj;
							this.hdwyyfmj=this.wyptData[0].hdwyyfmj;
							this.pjjdctcksl=this.wyptData[0].pjjdctcksl;
							this.snjdctcwsl=this.wyptData[0].snjdctcwsl;
							this.qtsm=this.wyptData[0].qtsm;
							this.htbh=this.wyptData[0].htbh;
							this.pjqk=this.wyptData[0].pjqk;
						}
						if(res1.businessinfo.ysfaInfo.yswygl==undefined){
							this.wyglData=[{}];
						}else{
							this.wyglData=res1.businessinfo.ysfaInfo.yswygl;
						}
						if(res1.businessinfo.ysfaInfo.ysjbqk==undefined){
							this.ysjbqkData=[{}];
						}else{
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
						}
						if(res1.businessinfo.ysfaInfo.ysyszj==undefined){
							this.yszjData=[{}];
						}else{
							this.yszjData=res1.businessinfo.ysfaInfo.ysyszj;
							this.yh=this.yszjData[0].yh;
							this.jgyhzh=this.yszjData[0].jgyhzh;
							this.jgxybh=this.yszjData[0].jgxybh;
						}
						if(res1.businessinfo.ysfaInfo.yszldb==undefined){
							this.zldbData=[{}];
						}else{
							this.zldbData=res1.businessinfo.ysfaInfo.yszldb;
						}
						if(res1.businessinfo.ysfaInfo.ysjn==undefined){
							this.ysjnData=[{}];
						}else{
							this.ysjnData=res1.businessinfo.ysfaInfo.ysjn;
						}
						if(res1.businessinfo.ysfaInfo.yshb==undefined){
							this.yshbData=[{}];
						}else{
							this.yshbData=res1.businessinfo.ysfaInfo.yshb;
						}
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
				}).catch(async err => {
					await this.$loading.hide();
				});
			this.queryhtpageFn();
		
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				let yszjinfo;
				if(JSON.stringify(this.yszjData[0]) == "{}"){
					console.log("yushou资金111111",yszjinfo)
					yszjinfo=[];
					this.Step = 11;
					await this.$message.error('请填写预售资金监管信息！。008ZYX');
					await this.$loading.hide();
					return false;
				}else{
					yszjinfo=[];
					for(let i = 0; this.yszjData.length > i; i++){
						this.yszjData[i].yh = this.yh;
						this.yszjData[i].jgyhzh = this.jgyhzh;
						this.yszjData[i].jgxybh = this.jgxybh;
					    yszjinfo.push(this.yszjData[i]);
					}
					console.log("yushou资金",yszjinfo)
					for(let i = 0; yszjinfo.length > i; i++){
						if(yszjinfo[i].yh==null || yszjinfo[i].jgyhzh==null || yszjinfo[i].jgxybh==null || yszjinfo[i].jged==null){
							console.log("yushou资金ssss",yszjinfo[i].zh)
							if(yszjinfo[i].yh==null){
								this.Step = 11;
								await this.$message.error('请填写监管银行。008ZYX');
								await this.$loading.hide();
								return false;
							}else if(yszjinfo[i].jgyhzh==null){
								this.Step = 11;
								await this.$message.error('请填写监管银行账号。008ZYX');
								await this.$loading.hide();
								return false;
							}else if(yszjinfo[i].jgxybh==null){
								this.Step = 11;
								await this.$message.error('请填写监管协议编号。008ZYX');
								await this.$loading.hide();
								return false;
							}else if(yszjinfo[i].jged==null){
								this.Step = 11;
								await this.$message.error('请填写监管额度。008ZYX');
								await this.$loading.hide();
								return false;
							}
						}
					}
				}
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
				
				let ydghinfo;
				if(JSON.stringify(this.ydghData[0]) == "{}"){
					ydghinfo=[];
				}else{
					ydghinfo=this.ydghData;
				}
				
				let gcghinfo;
				if(JSON.stringify(this.gcghData[0]) == "{}"){
					gcghinfo=[];
				}else{
					gcghinfo=this.gcghData;
				}
				
				let gytdinfo;
				if(JSON.stringify(this.gytdData[0]) == "{}"){
					gytdinfo=[];
				}else{
					gytdinfo=this.gytdData;
				}
				
				let sgxkinfo;
				if(JSON.stringify(this.sgxkData[0]) == "{}"){
					sgxkinfo=[];
				}else{
					sgxkinfo=this.sgxkData;
				}
				
				let gjpjinfo;
				if(JSON.stringify(this.gjpjData[0]) == "{}"){
					gjpjinfo=[];
				}else{
					gjpjinfo=this.gjpjData;
				}
				
				let wyptinfo;
				if(JSON.stringify(this.wyptData[0]) == "{}"){
					wyptinfo=[];
				}else{
					wyptinfo=[];
					for(let i = 0; this.wyptData.length > i; i++){
						this.wyptData[i].gdwyyfmj = this.gdwyyfmj;
						this.wyptData[i].hdwyyfmj = this.hdwyyfmj;
						this.wyptData[i].pjjdctcksl = this.pjjdctcksl;
						this.wyptData[i].snjdctcwsl = this.snjdctcwsl;
						this.wyptData[i].qtsm = this.qtsm;
						this.wyptData[i].htbh = this.htbh;
						this.wyptData[i].pjqk = this.pjqk;
					    wyptinfo.push(this.wyptData[i]);
					}
					
				}
				
				let wyglinfo;
				if(JSON.stringify(this.wyglData[0]) == "{}"){
					wyglinfo=[];
				}else{
					wyglinfo=this.wyglData;
				}
				
				let ysjbqkinfo;
				if(JSON.stringify(this.ysjbqkData[0]) == "{}"){
					ysjbqkinfo=[];
				}else{
					ysjbqkinfo=[];
					for(let i = 0; this.ysjbqkData.length > i; i++){
						this.ysjbqkData[i].tddy = this.tddy;
						this.ysjbqkData[i].dyzh = this.dyzh;
						this.ysjbqkData[i].dyqr = this.dyqr;
						this.ysjbqkData[i].dyqrtyrq = this.dyqrtyrq;
						this.ysjbqkData[i].dyqrtyzh = this.dyqrtyzh;
						this.ysjbqkData[i].cwqk = this.cwqk;
						this.ysjbqkData[i].cwsm = this.cwsm;
						this.ysjbqkData[i].dyzhcn = this.dyzhcn;
						this.ysjbqkData[i].dychcn = this.dychcn;
						this.ysjbqkData[i].ycgs = this.ycgs;
						this.ysjbqkData[i].sfwx = this.sfwx;
						this.ysjbqkData[i].bcsm = this.bcsm;
						this.ysjbqkData[i].zxcn = this.zxcn;
						
						this.ysjbqkData[i].xsfs = this.xsfs;
						this.ysjbqkData[i].xsdd = this.xsdd;
						this.ysjbqkData[i].xffs = this.xffs;
						this.ysjbqkData[i].zxgrqch = this.zxgrqch;
						this.ysjbqkData[i].zxyddhhm = this.zxyddhhm;
						this.ysjbqkData[i].dxgsqc = this.dxgsqc;
						this.ysjbqkData[i].dxgszjhm = this.dxgszjhm;
						this.ysjbqkData[i].dxgrqch = this.dxgrqch;
						this.ysjbqkData[i].dxyddhhm = this.dxyddhhm;
						this.ysjbqkData[i].ywjgba =this.ywjgba;
						this.ysjbqkData[i].jgbawjh=this.jgbawjh;
						this.ysjbqkData[i].pzbm=this.pzbm;
						this.ysjbqkData[i].tbsm=this.tbsm;
						
					    ysjbqkinfo.push(this.ysjbqkData[i]);
					}
				}
				
				let zldbinfo;
				if(JSON.stringify(this.zldbData[0]) == "{}"){
					zldbinfo=[];
				}else{
					zldbinfo=this.zldbData;
				}
				
				let ysjninfo;
				if(JSON.stringify(this.ysjnData[0]) == "{}"){
					ysjninfo=[];
				}else{
					ysjninfo=this.ysjnData;
				}
				
				let yshbinfo;
				if(JSON.stringify(this.yshbData[0]) == "{}"){
					yshbinfo=[];
				}else{
					yshbinfo=this.yshbData;
				}
				
				console.log("表单数据",this.listData.businessinfo);
				

				this.listData.businessinfo.ysfainfo.ysydghz=ydghinfo;
				this.listData.businessinfo.ysfainfo.ysjsghz=gcghinfo;
				this.listData.businessinfo.ysfainfo.ystdz=gytdinfo;
				this.listData.businessinfo.ysfainfo.yssgz=sgxkinfo;
				this.listData.businessinfo.ysfainfo.ysgjpt=gjpjinfo;
				this.listData.businessinfo.ysfainfo.ysptjs=wyptinfo;
				this.listData.businessinfo.ysfainfo.yswygl=wyglinfo;
				this.listData.businessinfo.ysfainfo.ysjbqk=ysjbqkinfo;
				this.listData.businessinfo.ysfainfo.ysyszj=yszjinfo;
				this.listData.businessinfo.ysfainfo.yszldb=zldbinfo;
				this.listData.businessinfo.ysfainfo.ysjn=ysjninfo;
				this.listData.businessinfo.ysfainfo.yshb=yshbinfo;
				
				console.log("listData1111");
				console.log(this.listData);
				console.log("yszjData",this.yszjData);
				for(let i = 0; yszjinfo.length > i; i++){
					if(yszjinfo[i].yh!=null &&yszjinfo[i].jgyhzh!=null &&yszjinfo[i].jgxybh!=null &&yszjinfo[i].jged!=null){
						let confirmData = {
							"ywbh": this.ywbh,
							"jgxyh": yszjinfo[i].jgxybh,
							"sm": "验证主账户信息",
							"kfqymc": this.listData.jd_gr[0].grqch,
							"kfqyzjlx": this.listData.jd_gr[0].zjlb,
							"kfqyzjhm": this.listData.jd_gr[0].zjhm,
							"jgyh": yszjinfo[i].yh,
							"jgyhbm": "",
							"jgzh": yszjinfo[i].jgyhzh,
							"jgje": yszjinfo[i].jged ,
							"jglx": "首付款监管",
							"hjVersion":window.baseConfig.versionType
						};
						console.log("验证监管账号参数：",confirmData)
						await this.$http.post("spfzjjg/checkJgzh",confirmData).then(async res => {
							await this.$loading.hide();
							console.log("资金监管验证结果：",res);
						}).catch(async error => {
							 await this.$loading.hide();
							 console.log("222222");
						});
					}
				}
				await this.$api.saveData(this.listData).then(async res => {
						this.ywbh = res;
						await this.query_Detail(res);
						for(let i = 0; this.listData.jd_f.zhlist.length > i; i++){
							var a = this.$bit.housesGroupFn(this.listData.jd_f.zhlist[i].hlist).dy;
							this.listData.jd_f.zhlist[i].hlist = a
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
		
		//保存业务
		async savesubmitFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				let yszjinfo;
				if(JSON.stringify(this.yszjData[0]) == "{}"){
					yszjinfo=[];
					this.Step = 11;
					await this.$message.error('请填写预售资金监管信息！。008ZYX');
					await this.$loading.hide();
					return false;
				}else{
					yszjinfo=[];
					for(let i = 0; this.yszjData.length > i; i++){
						this.yszjData[i].yh = this.yh;
						this.yszjData[i].jgyhzh = this.jgyhzh;
						this.yszjData[i].jgxybh = this.jgxybh;
					    yszjinfo.push(this.yszjData[i]);
					}
					console.log("yushou资金",yszjinfo)
					for(let i = 0; yszjinfo.length > i; i++){
						if(yszjinfo[i].yh==null || yszjinfo[i].jgyhzh==null || yszjinfo[i].jgxybh==null || yszjinfo[i].jged==null){
							console.log("yushou资金ssss",yszjinfo[i].zh)
							if(yszjinfo[i].yh==null){
								this.Step = 11;
								await this.$message.error('请填写监管银行。008ZYX');
								await this.$loading.hide();
								return false;
							}else if(yszjinfo[i].jgyhzh==null){
								this.Step = 11;
								await this.$message.error('请填写监管银行账号。008ZYX');
								await this.$loading.hide();
								return false;
							}else if(yszjinfo[i].jgxybh==null){
								this.Step = 11;
								await this.$message.error('请填写监管协议编号。008ZYX');
								await this.$loading.hide();
								return false;
							}else if(yszjinfo[i].jged==null){
								this.Step = 11;
								await this.$message.error('请填写监管额度。008ZYX');
								await this.$loading.hide();
								return false;
							}
						}
					}
				}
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
				console.log("表单数据",this.listData.businessinfo);
				let ydghinfo;
				if(JSON.stringify(this.ydghData[0]) == "{}"){
					ydghinfo=[];
				}else{
					ydghinfo=this.ydghData;
				}
				
				let gcghinfo;
				if(JSON.stringify(this.gcghData[0]) == "{}"){
					gcghinfo=[];
				}else{
					gcghinfo=this.gcghData;
				}
				
				let gytdinfo;
				if(JSON.stringify(this.gytdData[0]) == "{}"){
					gytdinfo=[];
				}else{
					gytdinfo=this.gytdData;
				}
				
				let sgxkinfo;
				if(JSON.stringify(this.sgxkData[0]) == "{}"){
					sgxkinfo=[];
				}else{
					sgxkinfo=this.sgxkData;
				}
				
				let gjpjinfo;
				if(JSON.stringify(this.gjpjData[0]) == "{}"){
					gjpjinfo=[];
				}else{
					gjpjinfo=this.gjpjData;
				}
				
				let wyptinfo;
				if(JSON.stringify(this.wyptData[0]) == "{}"){
					wyptinfo=[];
				}else{
					wyptinfo=[];
					for(let i = 0; this.wyptData.length > i; i++){
						this.wyptData[i].gdwyyfmj = this.gdwyyfmj;
						this.wyptData[i].hdwyyfmj = this.hdwyyfmj;
						this.wyptData[i].pjjdctcksl = this.pjjdctcksl;
						this.wyptData[i].snjdctcwsl = this.snjdctcwsl;
						this.wyptData[i].qtsm = this.qtsm;
						this.wyptData[i].htbh = this.htbh;
						this.wyptData[i].pjqk = this.pjqk;
					    wyptinfo.push(this.wyptData[i]);
					}
					
				}
				
				let wyglinfo;
				if(JSON.stringify(this.wyglData[0]) == "{}"){
					wyglinfo=[];
				}else{
					wyglinfo=this.wyglData;
				}
				
				let ysjbqkinfo;
				if(JSON.stringify(this.ysjbqkData[0]) == "{}"){
					ysjbqkinfo=[];
				}else{
					ysjbqkinfo=[];
					for(let i = 0; this.ysjbqkData.length > i; i++){
						this.ysjbqkData[i].tddy = this.tddy;
						this.ysjbqkData[i].dyzh = this.dyzh;
						this.ysjbqkData[i].dyqr = this.dyqr;
						this.ysjbqkData[i].dyqrtyrq = this.dyqrtyrq;
						this.ysjbqkData[i].dyqrtyzh = this.dyqrtyzh;
						this.ysjbqkData[i].cwqk = this.cwqk;
						this.ysjbqkData[i].cwsm = this.cwsm;
						this.ysjbqkData[i].dyzhcn = this.dyzhcn;
						this.ysjbqkData[i].dychcn = this.dychcn;
						this.ysjbqkData[i].ycgs = this.ycgs;
						this.ysjbqkData[i].sfwx = this.sfwx;
						this.ysjbqkData[i].bcsm = this.bcsm;
						
						this.ysjbqkData[i].xsfs = this.xsfs;
						this.ysjbqkData[i].xsdd = this.xsdd;
						this.ysjbqkData[i].xffs = this.xffs;
						this.ysjbqkData[i].zxgrqch = this.zxgrqch;
						this.ysjbqkData[i].zxyddhhm = this.zxyddhhm;
						this.ysjbqkData[i].dxgsqc = this.dxgsqc;
						this.ysjbqkData[i].dxgszjhm = this.dxgszjhm;
						this.ysjbqkData[i].dxgrqch = this.dxgrqch;
						this.ysjbqkData[i].dxyddhhm = this.dxyddhhm;
						this.ysjbqkData[i].ywjgba =this.ywjgba;
						this.ysjbqkData[i].jgbawjh=this.jgbawjh;
						this.ysjbqkData[i].pzbm=this.pzbm;
						this.ysjbqkData[i].tbsm=this.tbsm;
						this.ysjbqkData[i].zxcn = this.zxcn;
					    ysjbqkinfo.push(this.ysjbqkData[i]);
					}
				}
				
				let zldbinfo;
				if(JSON.stringify(this.zldbData[0]) == "{}"){
					zldbinfo=[];
				}else{
					zldbinfo=this.zldbData;
				}
				
				let ysjninfo;
				if(JSON.stringify(this.ysjnData[0]) == "{}"){
					ysjninfo=[];
				}else{
					ysjninfo=this.ysjnData;
				}
				
				let yshbinfo;
				if(JSON.stringify(this.yshbData[0]) == "{}"){
					yshbinfo=[];
				}else{
					yshbinfo=this.yshbData;
				}
				
				this.listData.businessinfo.ysfainfo.ysydghz=ydghinfo;
				this.listData.businessinfo.ysfainfo.ysjsghz=gcghinfo;
				this.listData.businessinfo.ysfainfo.ystdz=gytdinfo;
				this.listData.businessinfo.ysfainfo.yssgz=sgxkinfo;
				this.listData.businessinfo.ysfainfo.ysgjpt=gjpjinfo;
				this.listData.businessinfo.ysfainfo.ysptjs=wyptinfo;
				this.listData.businessinfo.ysfainfo.yswygl=wyglinfo;
				this.listData.businessinfo.ysfainfo.ysjbqk=ysjbqkinfo;
				this.listData.businessinfo.ysfainfo.ysyszj=yszjinfo;
				this.listData.businessinfo.ysfainfo.yszldb=zldbinfo;
				this.listData.businessinfo.ysfainfo.ysjn=ysjninfo;
				this.listData.businessinfo.ysfainfo.yshb=yshbinfo;
				
				console.log("listData1111");
				console.log(this.listData);
				await this.$api.saveData(this.listData).then(async res => {
						this.ywbh = res;
						for(let i = 0; this.listData.jd_f.zhlist.length > i; i++){
							var a = this.$bit.housesGroupFn(this.listData.jd_f.zhlist[i].hlist).dy;
							this.listData.jd_f.zhlist[i].hlist = a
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
		
		async query_Detail(ywbh) {
			await this.$api.queryDetailData({ywbh:ywbh}).then(async res1=>{
				console.log("query_Detail");
				console.log(res1);
				
				this.businessinfo=res1.businessinfo;
				
				if(res1.businessinfo.ysfaInfo.ysydghz==undefined){
					this.ydghData=[{}];
				}else{
					this.ydghData=res1.businessinfo.ysfaInfo.ysydghz;
				}
				if(res1.businessinfo.ysfaInfo.ysjsghz==undefined){
					this.gcghData=[{}];
				}else{
					this.gcghData=res1.businessinfo.ysfaInfo.ysjsghz;
				}
				if(res1.businessinfo.ysfaInfo.ystdz==undefined){
					this.gytdData=[{}];
				}else{
					this.gytdData=res1.businessinfo.ysfaInfo.ystdz;
				}
				if(res1.businessinfo.ysfaInfo.yssgz==undefined){
					this.sgxkData=[{}];
				}else{
					this.sgxkData=res1.businessinfo.ysfaInfo.yssgz;
				}
				if(res1.businessinfo.ysfaInfo.ysgjpt==undefined){
					this.gjpjData=[{}];
				}else{
					this.gjpjData=res1.businessinfo.ysfaInfo.ysgjpt;
				}
				if(res1.businessinfo.ysfaInfo.ysptjs==undefined){
					this.wyptData=[{}];
				}else{
					this.wyptData=res1.businessinfo.ysfaInfo.ysptjs;
					this.gdwyyfmj=this.wyptData[0].gdwyyfmj;
					this.hdwyyfmj=this.wyptData[0].hdwyyfmj;
					this.pjjdctcksl=this.wyptData[0].pjjdctcksl;
					this.snjdctcwsl=this.wyptData[0].snjdctcwsl;
					this.qtsm=this.wyptData[0].qtsm;
					this.htbh=this.wyptData[0].htbh;
					this.pjqk=this.wyptData[0].pjqk;
				}
				if(res1.businessinfo.ysfaInfo.yswygl==undefined){
					this.wyglData=[{}];
				}else{
					this.wyglData=res1.businessinfo.ysfaInfo.yswygl;
				}
				if(res1.businessinfo.ysfaInfo.ysjbqk==undefined){
					this.ysjbqkData=[{}];
				}else{
					this.ysjbqkData=res1.businessinfo.ysfaInfo.ysjbqk;
					this.tddy=this.ysjbqkData[0].tddy;
					this.dyzh=this.ysjbqkData[0].dyzh;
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
					
					this.ywjgba=this.ysjbqkData[0].ywjgba
					this.jgbawjh=this.ysjbqkData[0].jgbawjh;
					this.pzbm=this.ysjbqkData[0].pzbm;
					this.tbsm=this.ysjbqkData[0].tbsm;
					this.cwsm=this.ysjbqkData[0].cwsm;
				}
				if(res1.businessinfo.ysfaInfo.ysyszj==undefined){
					this.yszjData=[{}];
				}else{
					this.yszjData=res1.businessinfo.ysfaInfo.ysyszj;
					this.yh=this.yszjData[0].yh;
					this.jgyhzh=this.yszjData[0].jgyhzh;
					this.jgxybh=this.yszjData[0].jgxybh;
				}
				if(res1.businessinfo.ysfaInfo.yszldb==undefined){
					this.zldbData=[{}];
				}else{
					this.zldbData=res1.businessinfo.ysfaInfo.yszldb;
				}
				if(res1.businessinfo.ysfaInfo.ysjn==undefined){
					this.ysjnData=[{}];
				}else{
					this.ysjnData=res1.businessinfo.ysfaInfo.ysjn;
				}
				if(res1.businessinfo.ysfaInfo.yshb==undefined){
					this.yshbData=[{}];
				}else{
					this.yshbData=res1.businessinfo.ysfaInfo.yshb;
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
			await this.saveFn(async () => {
				await this.queryhtpageFn(async ()=>{
					this.getZjlbFn();
					this.Step=15;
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
				await this.savesubmitFn(async () => {
					console.log("yszjData",this.yszjData);
					if(JSON.stringify(this.yszjData[0]) == "{}" || this.yszjData==[]){
							console.log("资金监管节点为空");
							this.jiaoyanZjjg();
					}else{
						console.log("资金监管节点不为空");
						this.jiaoyanZjjg();
						for(let i = 0; this.yszjData.length > i; i++){
							console.log("《《========》》进入资金监管节点不为空");
							let confirmData = {
								"ywbh": this.ywbh,
								"jgxyh": this.yszjData[i].jgxybh,
								"sm": "验证主账户信息",
								"kfqymc": this.jdrData[0].grqch,
								"kfqyzjlx": this.jdrData[0].zjlb,
								"kfqyzjhm": this.jdrData[0].zjhm,
								"jgyh": this.yszjData[i].yh,
								"jgyhbm": "",
								"jgzh": this.yszjData[i].jgyhzh,
								"jgje": this.yszjData[i].jged ,
								"jglx": "首付款监管",
								"hjVersion":window.baseConfig.versionType
							};
							console.log("验证监管账号参数",confirmData)
							await this.$http.post("spfzjjg/checkJgzh",confirmData).then(async res => {
								await this.$loading.show();
								console.log("资金监管账户信息验证结果：",res);
								this.tiTiaoData();
							}).catch(async error => {
								 await this.$loading.hide();
								 console.log("222222");
							});
						}
					}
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
		quickCreate(){
			
			this.$refs.form_piliang.validate()
			if (this.valid_piliang) {
				let changeData = {
					hxh:[],
				}
				for(let i = 0; this.choosedArr.length > i; i++){
					for(let j = 0; this.choosedArr[i].hlist.length > j; j++){
						this.choosedArr[i].hlist[j].nsdj = this.nsdj;
						this.choosedArr[i].hlist[j].nszj = this.roundFun(this.nsdj * this.choosedArr[i].hlist[j].jzmj,2);
						changeData.hxh.push(this.choosedArr[i].hlist[j].hxh)
					}
					this.choosedArr[i].hlist=[];
				}
				changeData.nsdj = this.nsdj
				console.log(changeData)
				this.$http.post("/updateYsxkNsdj", 
						changeData
				    )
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
	background-color: #F8F6F5;
	font-size: 14px;
	.modules-content {
		//margin: 8px auto;
		width:100%;
		position: relative;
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
