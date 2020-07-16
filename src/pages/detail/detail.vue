<template>
    <div class="page-detail pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			<!-- 活动 -->
			<template v-if="showData && showData.hd.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="活动"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="业务细类" :items="ywdy.ywxl" item-text="hdmc" item-value="hdmc"></bit-select>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登房 -->
			<template v-if="showData && showData.yd_f.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登房"></bit-title></div>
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
										<bit-input disabled auto-grow label="建筑结构" v-model="modulesData.yd_f.zhlist[0].hlist[0].jzjg1"></bit-input>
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
			<template v-if="showData && showData.yd_gr.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登人"></bit-title></div>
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
			<template v-if="showData && showData.yd_ql.syq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（所有权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.yd_ql.syq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.yd_ql.syq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登权利（抵押权） -->
			<template v-if="showData && showData.yd_ql.dyq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（抵押权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.yd_ql.dyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.yd_ql.dyq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登权利（限制权） -->
			<template v-if="showData && showData.yd_ql.xzq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（限制权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.yd_ql.xzq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.yd_ql.xzq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 已登权利（用益权） -->
			<template v-if="showData && showData.yd_ql.yyq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登权利（用益权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.yd_ql.yyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.yd_ql.yyq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 合同 -->
			<template v-if="showData && (htwh ||htyl)">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title :title="isEdit=='0'?'预览合同':'修改合同'">
							<template slot="btn">
								<template v-if="isEdit=='0'">
									<v-btn v-for="(ht,index) in htwh" :key="index" class="px-0 pl-2" depressed text color="primary" @click="goContractFn1(ht)">
										<span style="line-height: 20px;">{{ht.mc}}></span>
									</v-btn>
								</template>
								<template v-if="isEdit!='0'">
									<v-btn v-for="(ht,index) in htwh" :key="index" class="px-0 pl-2" depressed text color="primary" @click="goContractFn(ht)">
										<span style="line-height: 20px;">{{ht.mc}}></span>
									</v-btn>
								</template>
							</template>
						</bit-title>
					</div>
					<div class="modules-content"></div>
				</div>
			</template>
			
			<!-- 将登房 -->
			<template v-if="showData && showData.jd_f.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登房"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input  :disabled="isEdit=='0'" auto-grow label="登记代码" v-model="modulesData.jd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input  :disabled="isEdit=='0'" auto-grow label="坐落" v-model="modulesData.jd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input  :disabled="isEdit=='0'" auto-grow label="规划用途" v-model="modulesData.jd_f.zhlist[0].hlist[0].zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input  :disabled="isEdit=='0'" auto-grow label="建筑结构" v-model="modulesData.jd_f.zhlist[0].hlist[0].jzjg1"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input  :disabled="isEdit=='0'" label="建筑面积" suffix="㎡" v-model="modulesData.jd_f.zhlist[0].hlist[0].jzmj"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input  :disabled="isEdit=='0'" label="套内面积" suffix="㎡" v-model="modulesData.jd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登人 -->
			<template v-if="showData && showData.jd_gr.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登人">
						<template slot="btn">
							<v-btn v-if="!((isEdit=='0')|| !isCjr)" class="add-btn" depressed text color="primary" @click="addJdFn">
								<v-icon size="36">mdi-plus-circle</v-icon>
							</v-btn>
						</template>
					</bit-title></div>
					<div class="modules-content" v-for="(jd, index) in modulesData.jd_gr" :key="'index2_' + index">
						<v-card outlined v-if="(ywdy.hddy.hdczqllb!='所有权抵押权')||(ywdy.hddy.hdczqllb=='所有权抵押权'&&jd.qllb=='所有权')">
							<v-btn v-if="!((isEdit=='0')|| !isCjr)" class="del-btn" depressed text color="error" @click="delJdFn(jd)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="(isEdit=='0')|| !isCjr" label="名称" v-model="jd.grqch" :rules="formRules.nameRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="(isEdit=='0')|| !isCjr" auto-grow :label="jd.zjlb" v-model="jd.zjhm" :rules="formRules.IDRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="(isEdit=='0')|| !isCjr" label="联系电话" v-model="jd.lxdh" :rules="formRules.mobileRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="(isEdit=='0')|| !isCjr" label="微信号" v-model="jd.wxno" :rules="formRules.NOEmpty"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="modulesData.jd_ql.syq.gyqk=='按份共有'"><bit-input :disabled="(isEdit=='0')|| !isJD" label="所占份额" v-model="jd.qlfe" :rules="formRules.qlfeRules"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登抵押权人 -->
			<template v-if="showData && showData.jd_gr.show && ywdy.hddy.hdczqllb.indexOf('抵押权')!=-1 && modulesData.hd.hdmc!='申请'">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登抵押权人"></bit-title></div>
					<div class="modules-content" v-for="(jd, index) in modulesData.jd_gr" :key="'index2_' + index">
						<v-card outlined v-if="jd.qllb=='抵押权'">
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="isEdit=='0'" label="名称" v-model="jd.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="isEdit=='0'" auto-grow :label="jd.zjlb" v-model="jd.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="isEdit=='0'" label="联系电话" v-model="jd.lxdh" :rules="formRules.mobileRules"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（所有权） -->
			<template v-if="showData && showData.jd_ql.syq.show && modulesData.jd_gr.length>0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（所有权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select :disabled="(isEdit=='0')|| !isJD" label="共有情况" v-model="modulesData.jd_ql.syq.gyqk" :items="gyqkOpts"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="(isEdit=='0')|| !isCjr" label="成交价格" v-model="modulesData.jd_ql.syq.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="(isEdit=='0')|| !isCjr" label="起始日期" v-model="modulesData.jd_ql.syq.qlqsrq"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="(isEdit=='0')|| !isCjr" label="结束日期" v-model="modulesData.jd_ql.syq.qljsrq"></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（抵押权） -->
			<template v-if="showData && showData.jd_ql.dyq.show && modulesData.hd.hdmc!='申请'">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（抵押权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="起始日期" v-model="modulesData.jd_ql.dyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date disabled label="结束日期" v-model="modulesData.jd_ql.dyq.qljsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="评估价格" v-model="modulesData.jd_ql.dyq.pgjg"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="债权数额" v-model="modulesData.jd_ql.dyq.cjjg"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（限制权） -->
			<template v-if="showData && showData.jd_ql.xzq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（限制权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date :disabled="isEdit=='0'" label="起始日期" v-model="modulesData.jd_ql.xzq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date :disabled="isEdit=='0'" label="结束日期" v-model="modulesData.jd_ql.xzq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 将登权利（用益权） -->
			<template v-if="showData && showData.jd_ql.yyq.show">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利（用益权）"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date :disabled="isEdit=='0'" label="起始日期" v-model="modulesData.jd_ql.yyq.qlqsrq"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date :disabled="isEdit=='0'" label="结束日期" v-model="modulesData.jd_ql.yyq.qljsrq"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<!-- 上传资料 -->
			<template v-if="showData && zjlbData.length>0">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="已上传附件资料"></bit-title>
					</div>
					<div class="modules-content" v-for="(up, index) in zjlbData" :key="index">
						<div class="zj-title"><span>{{up.wjmc}}:</span></div>
						<up-load :display="isEdit!='0'" :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></up-load>
					</div>
				</div>
			</template>
			
			<!-- 按钮 -->
			<template v-if="showData">
				<div class="modules-div">
					<div class="btn-div">
					<v-row justify="center">
						<template v-if="+confirmData.yd_qlrsfty!=1||+confirmData.jd_qlrsfty!=1">
							<v-col cols="12" sm="8" md="4" lg="2"  v-if="modulesData.hd&&modulesData.hd.hdmc=='申请'">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<div style="width: 100%;display: flex;justify-content: space-between;align-items: center;">
									<v-btn :block="isEdit=='0'"  class="mt-3" x-large color="primary" @click="shareFn">分享二维码给权利人</v-btn>
									<v-btn v-if="isEdit!='0'" class="mt-3" x-large  color="primary" @click="saveFn">保存</v-btn>
								</div>
							</v-col>
						</template>
						<template v-if="+confirmData.yd_qlrsfty==1&&+confirmData.jd_qlrsfty==1">
							<v-col cols="12" sm="8" md="4" lg="2"  v-if="modulesData.hd&&modulesData.hd.hdmc=='申请'&& isCjr">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<div style="width: 100%;display: flex;justify-content: space-between;align-items: center;">
									<v-btn v-if="ywdy.hddy.hdczqllb.indexOf('抵押权')>0" :block="isEdit=='0'"  class="mt-3" x-large color="primary" @click="shareToBankFn2">分享二维码给银行</v-btn>
									<v-btn v-if="ywdy.hddy.hdczqllb.indexOf('抵押权')<=0" :block="isEdit=='0'"  class="mt-3" x-large color="primary" @click="submitFn">提交给管理部门审核</v-btn>
									<v-btn v-if="isEdit!='0'" class="mt-3" x-large  color="primary" @click="saveFn">保存</v-btn>
								</div>
							</v-col>
							<v-col cols="12" sm="8" md="4" lg="2"  v-if="modulesData.hd&&modulesData.hd.hdmc=='申请'&& isJD">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<div style="width: 100%;display: flex;justify-content: space-between;align-items: center;">
									<v-btn v-if="isEdit!='0'" class="mt-3" x-large block color="primary" @click="saveFn">保存</v-btn>
								</div>	
							</v-col>
							<v-col cols="12" sm="8" md="4" lg="2"  v-if="modulesData.hd&&modulesData.hd.hdmc=='抵押信息录入'">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<div style="width: 100%;display: flex;justify-content: space-between;align-items: center;">
									<template v-if="(ywdy.hddy.llywmc.indexOf('期房')!=-1||ywdy.hddy.llywmc.indexOf('现房')!=-1) && isCjr">
										<v-btn class="mt-3" x-large block color="primary" @click="shareToBankFn">分享二维码给银行</v-btn>
									</template>
									<template v-if="ywdy.hddy.llywmc.indexOf('存量房')!=-1 && isJD">
										<v-btn class="mt-3" x-large block color="primary" @click="shareToBankFn">分享二维码给银行</v-btn>
									</template>	
								</div>	
							</v-col>
							<v-col cols="12" sm="8" md="4" lg="2"  v-if="modulesData.hd&&modulesData.hd.hdmc=='买方确认'">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<div style="width: 100%;display: flex;justify-content: space-between;align-items: center;">
									<template v-if="isJD">
										<v-btn class="mt-3" x-large block color="primary" @click="jdSubmitFn">确认</v-btn>
									</template>
								</div>	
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
import upLoad from '@/components/uploads/index';
import baseUrl from '@/common/baseurl.js';
export default {
    components:{upLoad},
	data(){
	    return{
			grInfo:JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			isLoad: true,
			isErr: false,
			isEdit:'0',
			ywdy: null,
			hdjdydm: '',
			ywxh: '',
			ywbh: '',
			modulesData:{},
			showData:null,
			gyqkOpts:[],
			zjlbData:[],
			isJD:false,
			isCjr:false,
			isYD:false,
			htwh:null,
			htyl:null,
			confirmData:null
	    }
	},
	async activated(){
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		//必须得登录
		if(!this.$bit.storage.getItem('isToken')){
			this.$confirm('你还没有登陆,请先登录!',[{text:'知道了'}])
			return false;
		}else{
			if(this.$route.query.ywbh&&this.$route.query.ywxh){
				if((grInfo.zjhm!=this.grInfo.zjhm)||(this.ywbh+''!=this.$route.query.ywbh+'')||(this.ywxh+''!=this.$route.query.ywxh+'') ){
					this.grInfo = grInfo;
					this.ywbh = this.$route.query.ywbh;
					this.ywxh = this.$route.query.ywxh;
					this.modulesData = {};
					this.zjlbData = {};
					this.isJD = false;
					this.gyqkOpts = [];
					this.isLoad = true;
					this.isErr = false;
					this.init();
				}
			}else{
				this.$confirm('参数错误!',[{text:'知道了'}])
			}
			
		}
	},
	async beforeRouteLeave(to,from,next){
		if(this.$refs.form){
			this.$refs.form.resetValidation();
		}
		next();
	},
	methods:{
		//初始化
		async init(){
			window.scrollTo(0,0)
			await this.getYwdyFn();
			await this.queryhtpageFn();
			await this.getDetailDataFn();
		},
		//根据ywbh获取详情
		async getDetailDataFn(){
			await this.$loading.show();
			await this.$api.queryDetailData({ywbh:this.ywbh}).then(async res1=>{
				this.ywxh = res1.ywxh;
				this.ywbh = res1.ywbh;
				let moduleConfig =  this.$bit.moduleConfig(this.ywdy.hddy,res1)
				this.showData = moduleConfig.returnShowData;
				this.modulesData = moduleConfig.returnModuleData;
				this.$api.getRightHolderConfirmData({ywbh:`${this.ywbh}`}).then(async res2=>{
					this.confirmData = res2;
				})
				//判断将登 创建人 已登
				if(this.modulesData.jd_gr.length>0){
					this.modulesData.jd_gr.forEach(val=>{
						if(val.zjhm == this.grInfo.zjhm){
							this.isJD = true;
						}
					})
				}
				if(this.modulesData.hd.cjrxh+'' == this.grInfo.grxh+''){
					this.isCjr = true;
				}
				if(this.modulesData.yd_gr.length>0){
					this.modulesData.yd_gr.forEach(val=>{
						if(val.zjhm == this.grInfo.zjhm){
							this.isYD = true;
						}
					})
				}
				this.jdGrChangeFn();
				console.log('模块展示:',this.showData)
				console.log('数据:',this.modulesData)
				//是否可修改
				if(this.ywdy.hddy.hdwzh=='首活动'){
					this.isEdit = '1';
				}else{
					this.isEdit = '0';
				}
				//获取资料
				await this.$api.getZjList({ywbh:this.ywbh}).then(async res => {
					this.zjlbData = res.total;
					console.log(123,this.zjlbData)
					this.isLoad = false;
					this.isErr = false;
					await this.$loading.hide();
				}).catch(async err=>{});
			}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//根据ywxh 获取定义
		async getYwdyFn(){
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(res=>{
				this.ywdy = res;
				if(this.ywdy.ywxl.length==0){
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
			})
		},
		//根据ywbh获取合同
		async queryhtpageFn(){
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}` }).then(async res=>{
				this.htwh = res.htwh.length>0?res.htwh:null
				this.htyl = res.htyl.length>0?res.htyl:null
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//修改合同
		goContractFn(ht){
			this.$bit.router.push(`${ht.lj}`);
		},
		//查看合同
		goContractFn1(ht){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrl.baseUrl + ht.lj)});
		},
		//将登人改变
		jdGrChangeFn(){
			if(this.modulesData.jd_gr.length==0){
				this.gyqkOpts = [{text:'单独所有',value:'单独所有'}];
				this.modulesData.jd_ql.syq.gyqk='';
			}else if(this.modulesData.jd_gr.length==1){
				this.gyqkOpts = [{text:'单独所有',value:'单独所有'}];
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
			let jdObj = {grqch:'',zjlb:'身份证',lxdh:'',zjhm:'',gyqk:'',qlfe:'',wxno:'',sfyx:'1'};
			if(this.modulesData.jd_gr.length>0){
				let canAdd = true;
				this.modulesData.jd_gr.forEach(val=>{
					console.log(val.lxdh)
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
				if(this.modulesData.jd_gr.length<1){
					await this.$loading.hide();
					await this.$message.error('缺少将登人!')
					return false;
				}
				console.log(999888,this.modulesData)
				await this.$api.saveData(this.modulesData).then(async res => {
						this.ywbh = res;
						callback();
					})
					.catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		
		//分享二维码给购房人
		async shareFn(){
			if(this.isEdit !='0'){
				await this.saveFn(async ()=>{
					await this.shareFn1();
				})
			}else{
				await this.shareFn1();
			}
		},
		async shareFn1(){
			await document.activeElement.blur();
			let shareConfig = {
				config1:'坐落:',
				config2:this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11:'业务编号:',
				config22:this.ywbh,
				config3:'请向购房人展示或分享此二维码'
			}
			let sessionId = 'shareConfig_'+this.$bit.uuid();
			await this.$bit.session.setItem(sessionId,JSON.stringify(shareConfig));
			this.$bit.router.push('/share',{
				share:encodeURIComponent(`bitscan/validatecode?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
				shareType:sessionId
			})
		},
		
		//提交审核
		async submitFn(){
			if(this.isEdit !='0'){
				await this.saveFn(async ()=>{
					await this.submitFn1();
				})
			}else{
				await this.submitFn1();
			}
		},
		async submitFn1(){
			await document.activeElement.blur();
			await this.$loading.show();
			if(this.$refs.form.validate()){
				await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
					await this.$loading.hide();
					this.$message.success('提交成功!');
					await this.init();
				}).catch(err=>{this.$loading.hide();});
			}else{
				await this.$bit.scrollToErr();
			}	
		},
		
		//分享二维码给银行
		async shareToBankFn(){
			if(this.isEdit !='0'){
				await this.saveFn(async ()=>{
					await this.shareToBankFn1();
				})
			}else{
				await this.shareToBankFn1();
			}
		},
		async shareToBankFn1(){
			if (this.ywdy.hddy.hdczqllb.indexOf('抵押')!=-1){
				await document.activeElement.blur();
				let shareConfig = {
					config1:'坐落:',
					config2:this.modulesData.yd_f.zhlist[0].hlist[0].zl,
					config11:'业务编号:',
					config22:this.ywbh,
					config3:'请向银行展示或分享此二维码'
				}
				let sessionId = 'shareConfig_'+this.$bit.uuid();
				await this.$bit.session.setItem(sessionId,JSON.stringify(shareConfig));
				this.$bit.router.push('/share',{
					share:encodeURIComponent(`bitscan/examine?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
					shareType:sessionId
				})
			}
		},
		//提交 分享给银行
		async shareToBankFn2(){
			if(this.isEdit !='0'){
				await this.saveFn(async ()=>{
					await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
						await this.shareToBankFn1()
					}).catch(err=>{this.$loading.hide();});
				})
			}else{
				await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
					await this.shareToBankFn1()
				}).catch(err=>{this.$loading.hide();});
			}
		},
		//买方确认
		async jdSubmitFn(){
			await this.$loading.show();
			await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
				await this.$loading.hide();
				this.$message.success('确认成功!');
				await this.init();
			}).catch(err=>{this.$loading.hide();});
		}	
	}
	
}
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

