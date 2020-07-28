<template>
	<div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			<!-- 活动 -->
			<template v-if="showData && showData.hd.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.hd.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="业务细类" v-model="modulesData.hd.ywxlxh" :items="ywdy.ywxl" item-text="hdmc" item-value="ywdyxh"></bit-select>
									</v-col>
									<v-col  v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('所有权')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="成交价格" v-model="modulesData.hd.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col  v-if="ywdy.hddy.hdbgdnr.indexOf('转移')!=-1 && ywdy.hddy.hdczqllb.indexOf('用益权')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="出租价格" v-model="modulesData.hd.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			
			
			<!-- 将登房 -->
			<template v-if="showData && showData.jd_f.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_f.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="登记代码" v-model="modulesData.jd_f.zhlist[0].hlist[0].hdjdydm" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="坐落" v-model="modulesData.jd_f.zhlist[0].hlist[0].zl" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="规划用途" v-model="modulesData.jd_f.zhlist[0].hlist[0].ghyt" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="建筑结构" v-model="modulesData.jd_f.zhlist[0].hlist[0].jzjg" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑面积" suffix="㎡" v-model="modulesData.jd_f.zhlist[0].hlist[0].jzmj" :rules="formRules.floatRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="套内面积" suffix="㎡" v-model="modulesData.jd_f.zhlist[0].hlist[0].tnjzmj" :rules="formRules.floatRules"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登人 -->
			<template v-if="showData && showData.jd_gr.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_gr.name">
						<template slot="btn">
							<v-btn class="add-btn" depressed text color="primary" @click="addJdFn">
								<v-icon size="36">mdi-plus-circle</v-icon>
							</v-btn>
						</template>
					</bit-title></div>
					<div class="modules-content" v-for="(jd, index) in modulesData.jd_gr" :key="'index2_' + index">
						<v-card outlined>
							<v-btn v-if="index!=0" class="del-btn" depressed text color="error" @click="delJdFn(jd)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="名称" v-model="jd.grqch" :rules="formRules.nameRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow :label="jd.zjlb" v-model="jd.zjhm" :rules="formRules.NOEmpty"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系电话" v-model="jd.lxdh" :rules="formRules.mobileRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="微信号" v-model="jd.wxno"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="modulesData.jd_ql.syq.gyqk=='按份共有'"><bit-input label="所占份额" v-model="jd.qlfe" :rules="formRules.qlfeRules"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（所有权） -->
			<template v-if="showData && showData.jd_ql.syq.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_ql.syq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="共有情况" v-model="modulesData.jd_ql.syq.gyqk" :items="gyqkOpts"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="成交价格" v-model="modulesData.jd_ql.syq.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.jd_ql.syq.qlqsrq" :max="modulesData.jd_ql.syq.qljsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.jd_ql.syq.qljsrq" :min="modulesData.jd_ql.syq.qlqsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（抵押权） -->
			<template v-if="showData && showData.jd_ql.dyq.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_ql.dyq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="评估价格" v-model="modulesData.jd_ql.dyq.pgjg" suffix="元" :rules="formRules.moneyRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="债权数额" v-model="modulesData.jd_ql.dyq.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="modulesData.jd_ql.dyq.qlqsrq" :max="modulesData.jd_ql.dyq.qljsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" v-model="modulesData.jd_ql.dyq.qljsrq" :min="modulesData.jd_ql.dyq.qlqsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（限制权） -->
			<template v-if="showData && showData.jd_ql.xzq.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_ql.xzq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="modulesData.jd_ql.xzq.qlqsrq" :max="modulesData.jd_ql.xzq.qljsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" v-model="modulesData.jd_ql.xzq.qljsrq" :min="modulesData.jd_ql.xzq.qlqsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（用益权） -->
			<template v-if="showData && showData.jd_ql.yyq.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.jd_ql.yyq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="出租价格" v-model="modulesData.jd_ql.yyq.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="modulesData.jd_ql.yyq.qlqsrq" :max="modulesData.jd_ql.yyq.qljsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" v-model="modulesData.jd_ql.yyq.qljsrq" :min="modulesData.jd_ql.yyq.qlqsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登房 -->
			<template v-if="showData && showData.yd_f.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_f.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="登记代码" v-model="modulesData.yd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="坐落" v-model="modulesData.yd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="规划用途" v-model="modulesData.yd_f.zhlist[0].hlist[0].ghyt"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="建筑结构" v-model="modulesData.yd_f.zhlist[0].hlist[0].jzjg"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="建筑面积" suffix="㎡" v-model="modulesData.yd_f.zhlist[0].hlist[0].jzmj"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="套内面积" suffix="㎡" v-model="modulesData.yd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登人 -->
			<template v-if="showData && showData.yd_gr.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_gr.name"></bit-title></div>
					<div class="modules-content" v-for="(yd, index) in modulesData.yd_gr" :key="'index1_' + index">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="名称" v-model="yd.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="yd.zjlb" v-model="yd.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="联系电话" v-model="yd.lxdh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="所占份额" v-model="yd.qlfe"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登权利（所有权） -->
			<template v-if="showData && showData.yd_ql.syq.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_ql.syq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.syq.qlqsrq" :max="modulesData.yd_ql.syq.qljsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.syq.qljsrq" :min="modulesData.yd_ql.syq.qlqsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登权利（抵押权） -->
			<template v-if="showData && showData.yd_ql.dyq.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_ql.dyq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.dyq.qlqsrq" :max="modulesData.yd_ql.dyq.qljsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.dyq.qljsrq" :min="modulesData.yd_ql.dyq.qlqsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登权利（限制权） -->
			<template v-if="showData && showData.yd_ql.xzq.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_ql.xzq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.xzq.qlqsrq" :max="modulesData.yd_ql.xzq.qljsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.xzq.qljsrq" :min="modulesData.yd_ql.xzq.qlqsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 已登权利（用益权） -->
			<template v-if="showData && showData.yd_ql.yyq.applyShow">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="showData.yd_ql.yyq.name"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="起始日期" v-model="modulesData.yd_ql.yyq.qlqsrq" :max="modulesData.yd_ql.yyq.qljsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date disabled label="结束日期" v-model="modulesData.yd_ql.yyq.qljsrq" :min="modulesData.yd_ql.yyq.qlqsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 下一步 填写合同-->
			<template v-if="this.ywbh == ''">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="4" lg="2">
								<bit-tip tip="请仔细核对以上填写的信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="goNextFn">下一步</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>

			<!-- 从填写合同后返回 -->
			<template v-if="this.ywbh != ''">
				<!-- 维护合同 -->
				<div class="modules-div" v-if="htwh">
					<div class="bit-title">
						<bit-title title="填写合同"></bit-title>
						<div class="modules-content">
							<v-btn class="px-0 pr-3" v-for="(ht,index) in htwh" :key="index"  depressed text color="primary" @click="goContractFn(ht)"><span style="line-height: 20px;">{{ht.mc}}</span></v-btn>
						</div>
					</div>
				</div>
				<!-- 上传资料 拉取-->
				<div class="modules-div">
					<template v-if="zjlbLoadSt != 'success'">
						<div class="bit-title"><bit-title title="附件资料"></bit-title></div>
						<!-- 骨架加载 -->
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
					</template>
					<template v-if="zjlbLoadSt == 'success'">
						<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
					</template>
				</div>

				<!-- 按钮 -->
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb.indexOf('所有权')!=-1">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareFn('购房人')">已确认,分享二维码给购房人</v-btn>
								</v-col>
							</template>
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb=='抵押权'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareToBankFn">已确认,分享二维码给银行</v-btn>
								</v-col>
							</template>
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb=='限制权'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareFn('法院')">已确认,分享二维码给法院</v-btn>
								</v-col>
							</template>
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb=='用益权'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareFn('承租人')">已确认,分享二维码给承租人</v-btn>
								</v-col>
							</template>
							<template v-if="!showData.needSure">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="submitFn">提交管理部门</v-btn>
								</v-col>
							</template>
						</v-row>
					</div>
				</div>
			</template>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
export default {
	components: { upLoad },
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			isLoad: true,
			isErr: false,
			showData:null,
			ywdy: null,
			hdjdydm: '',
			ywxh: '',
			ywbh: '',
			modulesData: {},
			zjlbLoadSt: '',
			zjlbData: [],
			gyqkOpts:[{text:'单独所有',value:'单独所有'},{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}],
			ldgh:{
				shh:'',
				dhh:'',
				qhh:'',
				yxdshh:''
			},
			htwh:null
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if ((apply != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.hdjdydm + '' != this.$route.query.hdjdydm + '') || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			await this.init();
		}else if(this.ywbh){
			this.getZjlbFn();
		}
	},
	async beforeRouteLeave(to, from, next) {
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
		//初始化
		async init() {
			this.isLoad = true;
			this.isErr = false;
			this.hdjdydm = this.$route.query.hdjdydm;
			this.ywxh = this.$route.query.ywxh;
			this.htwh = null;
			this.ywbh = '';
			this.modulesData = {}
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					await this.getHouseDetail();
				}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//根据hdjdydm获取房屋信息
		async getHouseDetail() {
			await this.$api.getHouseDetail({ywxh:this.ywxh, hdjdydm: this.hdjdydm, dwqch: this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:'000' }).then(async res => {
					let moduleConfig =  this.$bit.moduleConfig(this.ywdy.hddy,res)
					this.showData = moduleConfig.returnShowData;
					this.modulesData = moduleConfig.returnModuleData;
					//默认添加将登人
					if(this.showData.jd_gr.applyShow && this.modulesData.jd_gr.length==0){
						this.modulesData.jd_gr.push({
							grqch:'',
							zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,
							zjhm:'',
							gyqk:'',
							qlfe:'',
							sfyx:'1',
						})
					}
					this.isLoad = false;
					this.isErr = false;
					console.log('模块展示:',this.showData)
					console.log('数据:', this.modulesData);
					await this.$loading.hide();
				}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//将登人改变
		jdGrChangeFn(){
			if(this.modulesData.jd_gr.length==0){
				this.gyqkOpts = [{text:'单独所有',value:'单独所有'},{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}];
				this.modulesData.jd_ql.syq.gyqk='';
			}else if(this.modulesData.jd_gr.length==1){
				this.gyqkOpts = [{text:'单独所有',value:'单独所有'},{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}];
				this.modulesData.jd_ql.syq.gyqk='单独所有';
			}else if(this.modulesData.jd_gr.length>1){
				this.gyqkOpts =  [{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}];
				if(this.modulesData.jd_ql.syq.gyqk=='单独所有'){
					this.modulesData.jd_ql.syq.gyqk = '共同共有';
				}
			}
		},
		//添加将登人
		addJdFn(){
			let jdObj = {grqch:'',zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,zjhm:'',gyqk:'',qlfe:'',sfyx:'1'};
			if(this.modulesData.jd_gr.length>0){
				let canAdd = true;
				this.modulesData.jd_gr.forEach(val=>{
					if(val.grqch==''||val.zjhm==''||val.lxdh==''){
						canAdd = false;
					}
				});
				if(canAdd){
					this.modulesData.jd_gr.push(jdObj)
				}else{
					this.$message.warning('请先完善已添加信息!')
				}
			}else{
				this.modulesData.jd_gr.push(jdObj)
			}
			let timer = setTimeout(()=>{
				clearTimeout(timer)
				this.jdGrChangeFn();
			})
		},
		//删除将登人
		delJdFn(jd){
			jd.sfyx = '0';
			let lsArr = [];
			this.modulesData.jd_gr.forEach(val=>{
				if(val.sfyx=='1'){
					lsArr.push(val)
				}
			});
			this.modulesData.jd_gr = [...lsArr];
			let timer = setTimeout(()=>{
				clearTimeout(timer)
				this.jdGrChangeFn();
			})
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				if (callback == void 0) {
					callback = () => {};
				}
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
					this.modulesData.ldgh = this.ldgh;
				}
				console.log(999888,this.modulesData)
				await this.$api.saveData(this.modulesData).then(async res => {
						this.ywbh = res;
						callback();
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//填写合同
		async goNextFn() {
			//保存数据后再跳转
			await this.saveFn(async () => {
				await this.queryhtpageFn(async ()=>{
					if(this.htwh){
						this.$bit.router.push(`${this.htwh[0].lj}`);
					}else{
						console.log(123)
						this.getZjlbFn();
					}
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
				callback();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//预览合同
		goContractFn(ht){
			this.$bit.router.push(`${ht.lj}`);
		},
		//获取资料上传列表
		async getZjlbFn() {
			await this.$loading.show();
			await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
				console.log(159,res)
				//await getZjList(JSON.parse(window.localStorage.getItem('_userinfo')))
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				})
				.catch(async err => {});
		},
		//分享二维码给购房人
		async shareFn(str) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
					let shareConfig = {
						config1: '坐落:',
						config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
						config11: '业务编号:',
						config22: this.ywbh,
						config3: `请${str}使用APP应用扫描此二维码`
					};
					let sessionId = 'shareConfig_' + this.$bit.uuid();
					await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
					await this.$loading.hide();
					this.$bit.router.replace('/share', {
						share: encodeURIComponent(`bitscan/validatecode?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
						shareType: sessionId
					});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//分享二维码给银行
		async shareToBankFn() {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
					let shareConfig = {
						config1: '坐落:',
						config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
						config11: '业务编号:',
						config22: this.ywbh,
						config3: '请银行使用APP应用扫描此二维码'
					};
					let sessionId = 'shareConfig_' + this.$bit.uuid();
					await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
					await this.$loading.hide();
					this.$bit.router.replace('/share', {
						share: encodeURIComponent(`bitscan/examine?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
						shareType: sessionId
					});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//提交
		async submitFn(){
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
					await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
						await this.$loading.hide();
						await this.$message.success('提交成功!');
						this.$bit.router.replace('/index');
					}).catch(err=>{this.$loading.hide();});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		}
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
}
.zj-title {
	padding: 0 10px;
	color: #999;
}
.add-btn{
	min-width: initial !important;
	padding: 0 !important;
}
.del-btn{
	position: absolute;
	right: 0;
	top: 0;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
