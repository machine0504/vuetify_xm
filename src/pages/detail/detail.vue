<template>
	<div class="page-detail pa-4" v-if="!isLoad">
		<template v-if="roleTypeData.btyData">
			<div style="display: flex;justify-content: center;align-items: center; width: 100%;color: #ff5252;">
				<span>{{ roleTypeData.btyData.grqch }},不同意!原因：{{ roleTypeData.btyData.yjnr }}</span>
			</div>
		</template>
		<v-form ref="form" lazy-validation>
			<!-- 模块-->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<div v-for="(sort, index) in pageConfig.sort" :key="'index_sort' + index">
					<!-- 活动 -->
					<!-- <template v-if="sort.module=='hd'&&modulesData.jd_gr.length>0">
							<hd :title="sort.showName" :data="modulesData.hd" ></hd>
						</template > -->
					<template v-if="sort.module == 'hd'">
						<div class="modules-div">
							<div class="bit-title"><bit-title :title="sort.showName"></bit-title></div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="modulesData.hd.ywbh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务大类名称" :value="nameExit(modulesData.hd.sjywmc)"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select disabled label="业务细类名称" v-model="modulesData.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
											</v-col>
											<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && ywdy.hddy.hdczqllb.indexOf('所有权') != -1">
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date
														:disabled="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'"
														required
														auto-grow
														date
														label="合同生效日期"
														v-model="modulesData.yd_ql.syq[0].htsxrq"
														:rules="formRules.NOEmpty"
													></bit-date>
												</v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="+modulesData.hd.ywxlxh!=18297">
													<bit-input
														:disabled="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'"
														required
														uppercase
														auto-grow
														label="成交价格"
														v-model="modulesData.yd_ql.syq[0].cjjg"
														suffix="元"
														:rules="formRules.moneyRules"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.llywmc.indexOf('期房')!=-1">
													  <bit-input
													  	disabled
													  	required
														label="付款方式"
													  	auto-grow
													  	v-model="modulesData.yd_ql.syq[0].fkfs"
													  ></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.llywmc.indexOf('期房')!=-1&&modulesData.yd_ql.syq[0].fkfs&&modulesData.yd_ql.syq[0].fkfs.indexOf('分期付款')!=-1">
													<bit-input
														disabled
														required
														uppercase
														auto-grow
														label="首付款"
														v-model="modulesData.yd_ql.syq[0].sfkje"
														suffix="元"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="+modulesData.hd.ywxlxh==18297">
													<bit-input
														:disabled="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'"
														required
														uppercase
														auto-grow
														label="实付金额"
														v-model="modulesData.yd_ql.syq[0].cjjg"
														suffix="元"
														:rules="formRules.moneyRules"
													></bit-input>
												</v-col>
												<!-- <template v-if="+modulesData.hd.ywxlxh!=18297">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<template v-if="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'">
															<bit-input disabled auto-grow :label="ydStr + '开户名称'" v-model="skfData.grqch"></bit-input>
														</template>
														<template v-else>
															<bit-select
																auto-grow
																:label="ydStr + '全称'"
																v-model="skfData.zjhm"
																@change="skfChangeFn"
																:items="skfOpts"
																itemValue="zjhm"
																itemText="grqch"
															></bit-select>
														</template>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input
															:disabled="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'"
															auto-grow
															:label="ydStr + '开户行'"
															v-model="skfData.khyh"
														></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input
															:disabled="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'"
															auto-grow
															:label="ydStr + '银行账号'"
															v-model="skfData.yhzh"
														></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<template v-if="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'">
															<bit-input disabled auto-grow label="监管银行" v-model="bzjgData.qc"></bit-input>
														</template>
														<template v-else>
															<bit-input auto-grow label="监管银行" v-model="bzjgData.qc"></bit-input>
														</template>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<template v-if="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'">
															<bit-input disabled auto-grow label="监管银行开户行" v-model="bzjgData.khyh"></bit-input>
														</template>
														<template v-else>
															<bit-input auto-grow label="监管银行开户行" v-model="bzjgData.khyh"></bit-input>
														</template>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input
															:disabled="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'"
															auto-grow
															label="监管银行账号"
															v-model="bzjgData.yhzh"
														></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input
															:disabled="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'"
															uppercase
															auto-grow
															label="监管金额"
															v-model="bzjgData.cjjg"
															suffix="元"
														></bit-input>
													</v-col>
												</template> -->
                                                <template v-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1 && ywdy.hddy.hdczqllb.indexOf('所有权') != -1">
                                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                        <bit-input
                                                                disabled
                                                                required
                                                                auto-grow
                                                                label="注销原因"
                                                                v-model="modulesData.jd_ql.syq[0].sm"
                                                                :rules="formRules.NOEmpty"
                                                        ></bit-input>
                                                    </v-col>
                                                </template>
											</template>
											<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && ywdy.hddy.hdczqllb.indexOf('用益权') != -1">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														:disabled="ywdy.hddy.hdwzh != '首活动' || roleTypeData.isYdXgr != '是' || roleTypeData.ydxgr_sfty == '同意'"
														required
														uppercase
														auto-grow
														label="出租价格"
														v-model="modulesData.yd_ql.yyq[0].cjjg"
														suffix="元"
														:rules="formRules.moneyRules"
													></bit-input>
												</v-col>
											</template>
                                            <!-- 抵押权 -->
											<template v-if="ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && ywdy.hddy.hdczqllb.indexOf('抵押权') != -1">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow date label="申请日期" v-model="modulesData.hd.cjsj"></bit-input>
												</v-col>
											</template>
                                            <!-- 限制权 -->
                                            <template v-else-if="ywdy.hddy.hdczqllb.indexOf('限制权') != -1 && ywdy.hddy.hdbgdnr.indexOf('转移') != -1">
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input
                                                            disabled
                                                            required
                                                            auto-grow
                                                            :label="ywdy.hddy.sjywmc.indexOf('注销')!=-1?'注销原因':'限制原因'"
                                                            v-model="modulesData.jd_ql.xzq[0].sm"
                                                            :rules="formRules.NOEmpty"
                                                    ></bit-input>
                                                </v-col>
                                            </template>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</div>
					</template>
					


					<!-- 将登人 -->
					<template v-if="ywdy.hddy.hdczqllb == '所有权抵押权'">
						<template v-if="sort.module == 'jd_gr' && roleTypeData.hasDyqr == '是'">
							<jd-gr
								:title="sort.showName"
								:editAble="false"
								:canAddQlr="false"
								:canDelQlr="false"
								:data="modulesData.jd_gr"
								:config="{ qllb: sort.qllb, ...ywdy.hddy }"
								:jtinfo="grInfo.dqdwlb === '资规局' || grInfo.dqdwlb === '住建房管' ? 1 : roleTypeData.isJd === '是' ? 1 : jtinfo"
							></jd-gr>
						</template>
						<template v-if="sort.module == 'jd_gr' && roleTypeData.hasDyqr != '是' && sort.qllb != '抵押权' && modulesData.jd_gr.length > 0">
							<jd-gr
								:title="sort.showName"
								:editAble="false"
								:canAddQlr="false"
								:canDelQlr="false"
								:data="modulesData.jd_gr"
								:config="{ qllb: sort.qllb, ...ywdy.hddy }"
								:jtinfo="grInfo.dqdwlb === '资规局' || grInfo.dqdwlb === '住建房管' ? 1 : roleTypeData.isJd === '是' ? 1 : jtinfo"
							></jd-gr>
						</template>
					</template>
					<template v-if="ywdy.hddy.hdczqllb != '所有权抵押权'">
						<template v-if="sort.module == 'jd_gr' && modulesData.jd_gr.length > 0">
							<jd-gr
								:title="sort.showName"
								:editAble="false"
								:canAddQlr="false"
								:canDelQlr="false"
								:data="modulesData.jd_gr"
								:config="{ qllb: sort.qllb, ...ywdy.hddy }"
								:jtinfo="grInfo.dqdwlb === '资规局' || grInfo.dqdwlb === '住建房管' ? 1 : roleTypeData.isJd === '是' ? 1 : jtinfo"
							></jd-gr>
						</template>
					</template>

					<!-- 已登人 -->
					<template v-if="sort.module == 'yd_gr'">
						<yd-gr
							:title="sort.showName"
							:editAble="roleTypeData.isYdXgr == '是' && roleTypeData.yd_brsfty != '同意'"
							:data="modulesData.yd_gr"
							:canAddQlr="false"
							:canDelQlr="false"
							:config="{ qllb: sort.qllb, ...ywdy.hddy }"
							:jtinfo="grInfo.dqdwlb === '资规局' || grInfo.dqdwlb === '住建房管' ? 1 : roleTypeData.isJd === '是' ? jtinfo : 1"
						></yd-gr>
					</template>

					<!-- 将登房 -->
					<template v-if="sort.module == 'jd_f'">
						<jd-f :title="sort.showName" :data="modulesData.jd_f" :config="{ qllb: sort.qllb, ...ywdy.hddy }"></jd-f>
					</template>

					<!-- 已登房 -->
					<template v-if="sort.module == 'yd_f'">
						<yd-f :title="sort.showName" :data="modulesData.yd_f" :config="{ qllb: sort.qllb, ...ywdy.hddy }"></yd-f>
					</template>

					<!-- 将登权 -->
					<template v-if="sort.module == 'jd_ql' && sort.qllb == '所有权'">
						<jd-ql
							:ywbh="ywbh"
							:title="sort.showName"
							:editAble="roleTypeData.roleJd != '抵押权人' && roleTypeData.isJdXgr == '是' && roleTypeData.jd_brsfty != '同意'"
							:data="modulesData.jd_ql"
							:grData="modulesData.jd_gr"
							:config="{ qllb: sort.qllb, ...ywdy.hddy }"
							:qlDefaultData="qlDefaultData.jd"
						></jd-ql>
					</template>
					<template v-if="sort.module == 'jd_ql' && sort.qllb == '抵押权'">
						<template>
							<jd-ql
								:ywbh="ywbh"
								:title="$bit.isSCDYFn(modulesData) == '是' ? '抵押权' : sort.showName"
								:editAble="roleTypeData.roleJd == '抵押权人' && roleTypeData.jd_brsfty != '同意'"
								:data="modulesData.jd_ql"
								:grData="modulesData.jd_gr"
								:config="{ qllb: sort.qllb, ...ywdy.hddy }"
								:qlDefaultData="qlDefaultData.jd"
							></jd-ql>
						</template>
					</template>
					<template v-if="sort.module == 'jd_ql' && sort.qllb == '用益权'">
						<template>
							<jd-ql
									:ywbh="ywbh"
									title="用益权"
									:editAble="roleTypeData.roleJd == '出租方' && roleTypeData.jd_brsfty != '同意'"
									:data="modulesData.jd_ql"
									:grData="modulesData.jd_gr"
									:config="{ qllb: sort.qllb, ...ywdy.hddy }"
									:qlDefaultData="qlDefaultData.jd"
							></jd-ql>
						</template>
					</template>
					<template v-if="sort.module == 'jd_ql' && sort.qllb == '限制权'">
						<template>
							<jd-ql
									:ywbh="ywbh"
									title="限制权"
									:editAble="roleTypeData.roleJd == '限制方' && roleTypeData.jd_brsfty != '同意'"
									:data="modulesData.jd_ql"
									:grData="modulesData.jd_gr"
									:config="{ qllb: sort.qllb, ...ywdy.hddy }"
									:qlDefaultData="qlDefaultData.jd"
							></jd-ql>
						</template>
					</template>

					<!-- 已登权 -->
					<template v-if="sort.module == 'yd_ql'">
						<template v-if="sort.qllb == '抵押权'">
							<template v-if="modulesData.yd_ql.dyq.length > 0 && $bit.isSCDYFn(modulesData) == '否'">
								<yd-ql :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{ qllb: sort.qllb, ...ywdy.hddy }"></yd-ql>
							</template>
						</template>
						<template v-else>
							<yd-ql :title="sort.showName" :data="modulesData.yd_ql" :grData="modulesData.yd_gr" :config="{ qllb: sort.qllb, ...ywdy.hddy }"></yd-ql>
						</template>
					</template>
				</div>
			</template>

			<template v-if="jjjgData.zjrlb">
				<div class="modules-div">
					<div class="bit-title"><bit-title :title="jjjgData.zjrlb"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="经纪企业" v-model="jjjgData.dwqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="经纪人" v-model="jjjgData.grqch"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			
			<template>
				<!-- 合同维护 -->
				<template v-if="htwh && htwh.length > 0 && ywdy.hddy.hdwzh == '首活动' && modulesData.hd.hdwzh == '首活动' && ywdy.hddy.xtmc == '一体化'">
					<div class="modules-div">
						<div class="bit-title"><bit-title title="合同维护"></bit-title></div>
						<div class="modules-content pa-2">
							<v-btn class="px-0 pr-3" v-for="(ht, index) in htwh" :key="index" depressed text color="primary" @click="goContractFn(ht)">
								<span style="line-height: 20px;font-size: 16px;">{{ ht.mc }}</span>
							</v-btn>
						</div>
					</div>
				</template>
				
				<!-- 合同预览 -->
				<template v-if="htyl && htyl.length > 0">
					<div class="modules-div">
						<div class="bit-title"><bit-title title="合同预览"></bit-title></div>
						<div class="modules-content pa-2">
							<v-btn class="px-0 pr-3" v-for="(ht, index) in htyl" :key="index" depressed text color="primary" @click="goContractFn(ht)">
								<span style="line-height: 20px;font-size: 16px;">{{ ht.mc }}</span>
							</v-btn>
						</div>
					</div>
				</template>
				
			</template>
			
			<!-- EMS -->
			<template v-if="(modulesData.kdxx.length > 0)&&(window.baseConfig.versionType.indexOf('连云港')==-1)">
				<ems
					title="EMS"
					:editAble="
						(roleTypeData.isYdXgr == '是' && roleTypeData.ydxgr_sfty != '同意') ||
							(roleTypeData.roleJd != '抵押权人' && roleTypeData.isJdXgr == '是' && roleTypeData.jd_brsfty != '同意') ||
							(roleTypeData.roleJd == '抵押权人' && roleTypeData.jd_brsfty != '同意')
					"
					:data="modulesData.kdxx"
					:isYd="roleTypeData.isYd"
					:isJd="roleTypeData.isJd"
				></ems>
			</template>

			<!-- 水电气有线电视过户-卖方 -->
			<!-- <template>
				<gh :title="ghinfo" v-if="modulesData.yd_gr.length>0&& ywdy.hddy.llywmc.indexOf('存量房转移') !== -1"></gh>
			</template> -->
			<!-- 水电气有线电视过户-买方 -->
			<!-- <template>
				<ghm :title="ghinfo" v-if="modulesData.jd_gr.length>0&& ywdy.hddy.llywmc.indexOf('存量房转移') !== -1"></ghm>
			</template> -->
			<!-- 水电气有线电视过户-买卖方 -->
			<template>
				<ghd :title="ghinfo" v-if="ywdy.hddy.llywmc.indexOf('存量房转移') !== -1" :ldgh="modulesData.ldgh"></ghd>
			</template>
			<!-- 缴费项目名称 -->
			<template v-if="ywbh && fyData.length > 0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="缴费项目名称"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-for="(fy, index) in fyData" :key="index">
										<bit-input
											:disabled="!ignoreLb.includes(grInfo.dqdwlb) || ywdy.hddy.hdwzh != '首活动'"
											required
											uppercase
											auto-grow
											:label="fy.sfzjlb"
											v-model="fy.xzhbqfs"
											suffix="元"
											:rules="formRules.moneyRules"
										></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 上传资料 -->
			<template v-if="zjlbData && zjlbData.length > 0">
				<up-load :uploadAble="ywdy.hddy.hdwzh == '首活动'" :ywbh="ywbh" :zjlbData="zjlbData" :data="modulesData"></up-load>
			</template>
			<!-- 家庭详情 -->
            <template>
                <homedata :addmember="ywdy.hddy.hdwzh == '首活动'" v-if="grInfo.dqdwlb.indexOf('有房家庭')!==-1"></homedata>
            </template>
			<!-- 上一手业务、下一手业务 -->
			<template v-if="(ssywbhData.ywbh && ssywbhData.ywxh) || (xsywbhData.ywbh && xsywbhData.ywxh)">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="串联业务"></bit-title></div>
					<div class="modules-content pa-2">
						<v-btn v-if="ssywbhData.ywbh && ssywbhData.ywxh" class="px-0 pr-3" depressed text color="primary" @click="routerFn(ssywbhData)">
							<span style="line-height: 20px;font-size: 16px;">{{ ssywbhData.sjywmc }}</span>
						</v-btn>
						<v-btn v-if="xsywbhData.ywbh && xsywbhData.ywxh" class="px-0 pr-3" depressed text color="primary" @click="routerFn(xsywbhData)">
							<span style="line-height: 20px;font-size: 16px;">{{ xsywbhData.sjywmc }}</span>
						</v-btn>
					</div>
				</div>
			</template>

			<!-- 按钮 -->
			<template v-if="ywdy.hddy.xtmc == '一体化' && ywdy.hddy.hdwzh == '首活动' && modulesData.hd.hdwzh == '首活动'">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
								<bit-tip :tip="btnType.tip" center nowrap></bit-tip>
								<div class="mt-2" style="display: flex;justify-content: center;align-items: center;width: 100%;min-width: 90px;">
									<v-btn v-for="(btn, index) in btnType.btns" :key="index" class="px-5 mx-2" x-large min-width="100" dark :color="btn.color ? btn.color : '#FF9652'" @click="btn.fn">
										{{ btn.str }}
									</v-btn>
								</div>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>
			
			<template v-if="ywdy.hddy.xtmc == '一体化' && ywdy.hddy.hdjgx && ywdy.hddy.hdjgx == '串案' && modulesData.hd.hdwzh != '首活动'">
				<div class="modules-div" v-if="xsywbhData.ywbh">
					<div class="btn-div">
						<v-row justify="center">
							<v-col class="px-0" cols="10" sm="7" md="6" lg="4"><bit-tip :tip="'请' + jdStr + '继续完成抵押业务'" center nowrap></bit-tip></v-col>
						</v-row>
					</div>
				</div>
			</template>
			<!-- 意见内容 -->
			<template>
				<v-dialog v-model="yjData.show">
					<v-card outlined>
						<v-card-text class="pa-2">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2 pt-2" cols="12" sm="12" md="12" lg="12">
									<v-textarea class="mb-1" auto-grow hide-details outlined rows="5" placeholder="请输入不同意的原因!" v-model="yjData.yjnr"></v-textarea>
								</v-col>
								<v-col class="pa-0 px-0 pt-3" cols="12" sm="12" md="12" lg="12" style="display: flex;justify-content: center;align-items: center;">
									<v-btn class="px-5 mx-2" large min-width="100" color="error" @click="yjData.show = false">取消</v-btn>
									<v-btn
										v-if="roleTypeData.hasDyqr == '是' && ywdy.hddy.hdczqllb == '所有权抵押权'"
										class="px-5 mx-2 notall"
										large
										min-width="100"
										color="primary"
										@click="ywDisagree1"
									>
										提交意见
									</v-btn>
									<v-btn v-else class="px-5 mx-2" large min-width="100" color="primary" @click="ywDisagree">提交意见</v-btn>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</v-dialog>
			</template>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import {nameExit} from '@/pages/apply/name';
import upLoad from '@/components/uploads/zjdata';
import hd from '@/components/modules/hd.vue';
import ydGr from '@/components/modules/yd-gr.vue';
import jdGr from '@/components/modules/jd-gr.vue';
import ydF from '@/components/modules/yd-f.vue';
import jdF from '@/components/modules/jd-f.vue';
import ydQl from '@/components/modules/yd-ql.vue';
import jdQl from '@/components/modules/jd-ql.vue';
import ghd from '@/components/modules/ghd.vue';
import ems from '@/components/modules/ems.vue';
import { updateContractContent } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
export default {
	inject: ['refreshCurrentPageFn'],
	components: { upLoad, ydGr, jdGr, ydF, jdF, ydQl, jdQl, ghd, ems},
	data() {
		return {
			nameExit,
			window:window,
			formRules,
			isappear:false,
			fkmc:null,
			updateContractContent,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad: true,
			pageConfig: null,
			ywbh: '',
			ywxh: '',
			ywdy: null,
			modulesData: {},
			zjlbData: [],
			zjlbLoadStr: '',
			htwh: null,
			htyl: null,
			roleTypeData: {},
			confirmData: {},
			btnType: {
				btns: [],
				tip: ''
			},
			btnType1: {
				btns: [],
				tip: ''
			},
			btnType2: {
				btns: [],
				tip: ''
			},
			btnType3: {
				btns: [],
				tip: ''
			},
			qlDefaultData: {
				jd: {
					syq: {},
					dyq: {},
					yyq: {},
					xzq: {}
				},
				yd: {
					syq: {},
					dyq: {},
					yyq: {},
					xzq: {}
				}
			},
			fyData: [],
			ghinfo: '水、电、气、有线电视联动过户',
			ydht: '收款信息',
			jdht: '付款信息',
			express: 'EMS快递',
			jtinfo: 0,
			ignoreLb: ['经纪企业', '住建/房管', '资规局', '法院'],
			yjData: {
				show: false,
				yjnr: ''
			},
			jdStr: '',
			ydStr: '',
			bzjgList: [],
			bzjgListChild: [],
			bzjgData: {},
			skfOpts: [],
			skfData: {},
			ssywbhData: {},
			xsywbhData: {},
			jjjgData: {},
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let detail = await this.$bit.session.getItem('detail');
		if (detail != 'NoRefresh' || grInfo.zjhm != this.grInfo.zjhm || this.ywbh + '' != this.$route.query.ywbh + '' || this.ywxh + '' != this.$route.query.ywxh + '') {
			this.grInfo = grInfo;
			await this.init();
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht') != -1 || to.path.indexOf('/pdf-view') != -1) {
			await this.$bit.session.setItem('detail', 'NoRefresh');
		} else {
			await this.$bit.session.removeItem('detail');
			if (this.$refs.form) {
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		//初始化
		async init() {
			await this.$loading.show();
			this.isLoad = true;
			this.pageConfig = null;
			this.ywbh = '';
			this.ywxh = '';
			this.ywdy = null;
			this.modulesData = {};
			this.zjlbData = [];
			this.zjlbLoadStr = '';
			this.htwh = null;
			this.htyl = null;
			this.roleTypeData = {};
			this.confirmData = {};
			this.btnType = {
				btns: [],
				tip: ''
			};
			this.btnType1 = {
				btns: [],
				tip: ''
			};
			this.btnType2 = {
				btns: [],
				tip: ''
			};
			this.btnType3 = {
				btns: [],
				tip: ''
			};
			this.qlDefaultData = {
				jd: {
					syq: {},
					dyq: {},
					yyq: {},
					xzq: {}
				},
				yd: {
					syq: {},
					dyq: {},
					yyq: {},
					xzq: {}
				}
			};
			this.fyData = [];
			this.yjData = {
				show: false,
				yjnr: ''
			};
			this.jdStr = '';
			this.ydStr = '';
			this.bzjgList = [];
			this.bzjgListChild = [];
			this.bzjgData = {};
			this.skfOpts = [];
			this.skfData = {};
			this.ssywbhData = {};
			this.xsywbhData = {};
			this.jjjgData = {};
			
			if (this.$route.query.ywbh && this.$route.query.ywxh) {
				this.isLoad = true;
				this.ywbh = this.$route.query.ywbh;
				this.ywxh = this.$route.query.ywxh;
				await this.getBzjgList(async () => {
					await this.getYwdyFn(async () => {
						await this.getDetailDataFn(async () => {
							await this.getZjlbFn(async () => {
								await this.getPageConfigFn(async () => {
									await this.getBdcFeiYongFn(async () => {
										await this.getRightHolderConfirmData(async () => {
											await this.roleType(async () => {
												await this.btnTypeFn(async () => {
													await this.queryhtpageFn();
												});
											});
										});
									});
								});
							});
						});
					});
				});
			} else {
				await this.$loading.hide();
				await this.$confirm('参数错误,缺少ywbh或ywxh!', [{ text: '知道了' }]);
			}
		},

		//根据ywxh获取pageConfig
		async getPageConfigFn(callback) {
			await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, this.modulesData.hd.ywxlxh).then(async res => {
				if (res.sort.length > 0) {
					this.pageConfig = res;
					this.pageConfig.sort.forEach(val => {
						if (this.ywdy.hddy.hdczqllb == '所有权' && val.qllb == '所有权' && val.module == 'jd_gr') {
							this.jdStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '抵押权' && val.qllb == '抵押权' && val.module == 'jd_gr') {
							this.jdStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '用益权' && val.qllb == '用益权' && val.module == 'jd_gr') {
							this.jdStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '限制权' && val.qllb == '限制权' && val.module == 'jd_gr') {
							this.jdStr = val.showName;
						}
						if (this.jdStr == '') {
							this.jdStr = '将登';
						}

						if (this.ywdy.hddy.hdczqllb == '所有权' && val.qllb == '所有权' && val.module == 'yd_gr') {
							this.ydStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '抵押权' && val.qllb == '抵押权' && val.module == 'yd_gr') {
							this.ydStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '用益权' && val.qllb == '用益权' && val.module == 'yd_gr') {
							this.ydStr = val.showName;
						} else if (this.ywdy.hddy.hdczqllb == '限制权' && val.qllb == '限制权' && val.module == 'yd_gr') {
							this.ydStr = val.showName;
						}
						if (this.jdStr == '') {
							this.jdStr = '已登';
						}
					});
					if (callback) {
						callback();
					}
				} else {
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [{ text: '知道了' }]);
				}
			});
		},
		//获取保证企业
		async getBzjgList(callback) {
			await this.$api.getZjjgjgList().then(async res => {
				this.bzjgList = res;
				if (callback) {
					callback();
				}
			});
		},
		//保证企业change
		async bzjgChangeFn(e) {
			this.bzjgList.forEach(val => {
				if (val.dwqch == e) {
					this.bzjgListChild = val.list;
				}
			});
			this.bzjgListChangeFn(this.bzjgData.khyh);
		},
		//保证企业listchange
		async bzjgListChangeFn(e) {
			this.bzjgListChild.forEach(val => {
				if (val.khyh == e) {
					this.bzjgData.xh = val.dwxh;
					this.bzjgData.qc = val.dwqch;
					this.bzjgData.zjlb = val.zjlb;
					this.bzjgData.zjhm = val.zjhm;
					this.bzjgData.khyh = val.khyh;
					this.bzjgData.yhzh = val.yhzh;
					this.bzjgData.zjrlb = val.zhlb;
				}
			});
			this.$forceUpdate();
		},
		//skf change
		async skfChangeFn(e) {
			this.skfOpts.forEach(val => {
				if (val.zjhm == e) {
					this.skfData.grqch = val.grqch;
				}
			});
		},
		
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api
				.getYwdy({ ywmcxh: this.ywxh })
				.then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					//获取上下手业务编号
					console.log(2)
					await this.getSSYWBH(async () => {
						console.log(1)
						await this.getXSYWBH(async () => {
							if (callback) {
								callback();
							}
						});
					});
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据ywbh获取详情
		async getDetailDataFn(callback) {
			await this.$api
				.queryDetailData({ ywbh: this.ywbh })
				.then(async res => {
					this.modulesData = await this.$bit.modulesDataFn(res);
					//初始赋值

					console.log("this.modulesData",this.modulesData);

					this.qlDefaultData.jd.syq = this.modulesData.jd_ql.syq[0] ? this.modulesData.jd_ql.syq[0] : {};
					this.qlDefaultData.jd.dyq = this.modulesData.jd_ql.dyq[0] ? this.modulesData.jd_ql.dyq[0] : {};
					this.qlDefaultData.jd.yyq = this.modulesData.jd_ql.yyq[0] ? this.modulesData.jd_ql.yyq[0] : {};
					this.qlDefaultData.jd.xzq = this.modulesData.jd_ql.xzq[0] ? this.modulesData.jd_ql.xzq[0] : {};
					this.qlDefaultData.yd.syq = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0] : {};
					this.qlDefaultData.yd.dyq = this.modulesData.yd_ql.dyq[0] ? this.modulesData.yd_ql.dyq[0] : {};
					this.qlDefaultData.yd.yyq = this.modulesData.yd_ql.yyq[0] ? this.modulesData.yd_ql.yyq[0] : {};
					this.qlDefaultData.yd.xzq = this.modulesData.yd_ql.xzq[0] ? this.modulesData.yd_ql.xzq[0] : {};

					this.qlDefaultData.jd.syq.qlqsrq = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].qlqsrq : '';
					this.qlDefaultData.jd.syq.qljsrq = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].qljsrq : '';
					this.qlDefaultData.jd.syq.qllx = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].qllx : '';
					this.qlDefaultData.jd.syq.qlxz = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].qlxz : '';
					//所有权
					if (this.ywdy.hddy.hdczqllb.indexOf('所有权') != -1 && this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1) {
						if (!this.modulesData.yd_ql.syq[0].cjjg) {
							if (this.modulesData.jd_ql.syq && this.modulesData.jd_ql.syq[0]) {
								this.modulesData.yd_ql.syq[0].cjjg = this.modulesData.jd_ql.syq[0].cjjg;
							}
						}
						if (!this.modulesData.yd_ql.syq[0].htsxrq) {
							if (this.modulesData.jd_ql.syq && this.modulesData.jd_ql.syq[0]) {
								this.modulesData.yd_ql.syq[0].htsxrq = this.modulesData.jd_ql.syq[0].htsxrq;
							}
						}
						if (this.modulesData.jd_gr.length == 0) {
							this.qlDefaultData.jd.syq.cjjg = this.modulesData.yd_ql.syq ? this.modulesData.yd_ql.syq[0].cjjg : '';
							this.qlDefaultData.jd.syq.htsxrq = this.modulesData.yd_ql.syq ? this.modulesData.yd_ql.syq[0].htsxrq : '';
							this.qlDefaultData.jd.syq.fkfs = this.modulesData.yd_ql.syq ? this.modulesData.yd_ql.syq[0].fkfs : '';
							this.qlDefaultData.jd.syq.sfkje = this.modulesData.yd_ql.syq ? this.modulesData.yd_ql.syq[0].sfkje : '';
						} else {
							this.qlDefaultData.jd.syq.cjjg = this.modulesData.jd_ql.syq ? this.modulesData.jd_ql.syq[0].cjjg : '';
							this.qlDefaultData.jd.syq.htsxrq = this.modulesData.jd_ql.syq ? this.modulesData.jd_ql.syq[0].htsxrq : '';
							this.qlDefaultData.jd.syq.djywzmzshm = this.modulesData.jd_ql.syq[0].djywzmzshm;
							this.qlDefaultData.jd.syq.jyywzmzshm = this.modulesData.jd_ql.syq[0].jyywzmzshm;
						}
					} else {
						this.qlDefaultData.jd.syq.djywzmzshm = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].djywzmzshm : '';
						this.qlDefaultData.jd.syq.jyywzmzshm = this.modulesData.yd_ql.syq[0] ? this.modulesData.yd_ql.syq[0].jyywzmzshm : '';
					}
					console.log("this.qlDefaultData",this.qlDefaultData);
					//用益权
					if (this.ywdy.hddy.hdczqllb.indexOf('用益权') != -1 && this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1) {
						if (this.modulesData.jd_gr.length == 0) {
							this.qlDefaultData.jd.yyq.cjjg = this.modulesData.yd_ql.yyq ? this.modulesData.yd_ql.yyq[0].cjjg : '';
							this.qlDefaultData.jd.yyq.htsxrq = this.modulesData.yd_ql.yyq ? this.modulesData.yd_ql.yyq[0].htsxrq : '';
						} else {
							this.qlDefaultData.jd.yyq.cjjg = this.modulesData.jd_ql.yyq ? this.modulesData.jd_ql.yyq[0].cjjg : '';
							this.qlDefaultData.jd.yyq.htsxrq = this.modulesData.jd_ql.yyq ? this.modulesData.jd_ql.yyq[0].htsxrq : '';
						}
					}
					//付款方式页面字段显示判断
					if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1){//期房买卖或者期房买卖抵业务
						let fkfs=this.modulesData.yd_ql.syq[0].fkfs;
						console.log("付款方式",fkfs);
						if(fkfs=="一次性付款"){
							this.isappear=false;
						}else if(fkfs=="分期付款"){
							this.fkmc="首期款";
							this.isappear=true;
						}else if(fkfs=="按揭贷款"){
							this.fkmc="首付款";
							this.isappear=true;
						}else{
							this.isappear=false;
						}
					}
					
					//付款方选项
					this.modulesData.yd_gr.forEach(val => {
						if (val.grlb == '出让方' || val.grlb == '抵押人' || val.grlb == '承租方' || val.grlb == '被限制方') {
							this.skfOpts.push(val);
						}
						if ((val.grlb == '出让方' || val.grlb == '抵押人' || val.grlb == '承租方' || val.grlb == '被限制方') && val.khyh && val.yhzh) {
							this.skfData = {
								grqch: val.grqch,
								zjhm: val.zjhm,
								khyh: val.khyh,
								yhzh: val.yhzh
							};
						}
					});
					//zjr
					this.modulesData.zjr.forEach(val => {
						if (val.zjrlb == '资金托管') {
							this.bzjgData = val;
						}
						if (val.zjrlb == '经纪企业') {
							this.jjjgData = val;
						}
					});
					this.bzjgChangeFn(this.bzjgData.qc);
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback) {
			await this.$api
				.getRightHolderConfirmData({ ywbh: `${this.ywbh}` })
				.then(async res => {
					this.confirmData = res;
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//角色判断
		async roleType(callback) {
			//20200928 新需求：要新增发起人的判断
			//根据业务编号获取业务详情并判断发起人 非限制权 已登修改人，限制权法院、住建/房管、资规
			if (this.ywdy.hddy.hdczqllb == '限制权') {
				//限制权发起业务的权限是法院、住建/房管、资规
				if (this.grInfo.dwinfo && (this.grInfo.dwlb == '法院' || this.grInfo.dwlb == '住建/房管' || this.grInfo.dwlb == '资规')) {
					this.roleTypeData.isFQR = '是';
				}
			} else {
				if (this.modulesData.xgr && this.modulesData.xgr.yd_xgr) {
					if (this.modulesData.xgr.yd_xgr.grqch == this.grInfo.grqch && this.modulesData.xgr.yd_xgr.zjhm == this.grInfo.zjhm) {
						this.roleTypeData.isFQR = '是';
					}
				}
			}

			if (this.modulesData.hd.cjrxh + '' == this.grInfo.grxh + '') {
				this.roleTypeData.isCjr = '是';
			}
			//将登
			let jd_gr_arr = [];
			this.modulesData.jd_gr.forEach(val => {
				if (this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
					if (this.grInfo.dwinfo.dwqch == val.grqch && this.ywdy.hddy.hdczqllb == val.qllb) {
						this.roleTypeData.isJd = '是';
						console.log(8888, val.grlb);
						this.roleTypeData.roleJd = val.grlb;
					}
				} else {
					if (this.grInfo.zjhm == val.zjhm && this.grInfo.grqch == val.grqch && this.ywdy.hddy.hdczqllb == val.qllb) {
						this.roleTypeData.isJd = '是';
						console.log(8888, val.grlb);
						this.roleTypeData.roleJd = val.grlb;
					}
				}
				if (val.grlb == '抵押权人' && this.ywdy.hddy.hdczqllb == '抵押权') {
					this.roleTypeData.hasDyqr = '是';
				}
				if (!jd_gr_arr.includes(`${val.grqch}_${val.zjhm}`) && val.qllb == this.ywdy.hddy.hdczqllb && val.grlb.indexOf('代理') == -1) {
					jd_gr_arr.push(`${val.grqch}_${val.zjhm}`);
				}
			});
			//已登
			let yd_gr_arr = [];
			this.modulesData.yd_gr.forEach(val => {
				if (this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
					if (this.grInfo.dwinfo.dwqch == val.grqch && this.ywdy.hddy.hdczqllb == val.qllb) {
						this.roleTypeData.isYd = '是';
						console.log(8888, val.grlb);
						this.roleTypeData.roleYd = val.grlb;
					}
				} else {
					if (this.grInfo.zjhm == val.zjhm && this.grInfo.grqch == val.grqch && this.ywdy.hddy.hdczqllb == val.qllb) {
						this.roleTypeData.isYd = '是';
						console.log(8888, val.grlb);
						this.roleTypeData.roleYd = val.grlb;
					}
				}

				if (!yd_gr_arr.includes(`${val.grqch}_${val.zjhm}`) && val.qllb == this.ywdy.hddy.hdczqllb && val.grlb.indexOf('代理') == -1) {
					yd_gr_arr.push(`${val.grqch}_${val.zjhm}`);
				}
			});
			if (yd_gr_arr.length > 0) {
				this.roleTypeData.hasYd = '是';
				this.roleTypeData.ydLen = yd_gr_arr.length;
			} else {
				this.roleTypeData.ydLen = 0;
			}
			if (jd_gr_arr.length > 0) {
				this.roleTypeData.hasJd = '是';
				this.roleTypeData.jdLen = jd_gr_arr.length;
			} else {
				this.roleTypeData.jdLen = 0;
			}
			//将登修改人
			// if (this.modulesData.xgr && this.modulesData.xgr.jd_xgr) {
			// 	if (this.grInfo.grxh == this.modulesData.xgr.jd_xgr.grxh) {
			// 		this.roleTypeData.isJdXgr = '是';
			// 	}
			// }
			if (this.ywdy.hddy.hdczqllb == '所有权') {
				this.modulesData.jd_ql.syq.forEach(val => {
					if (val.xgrmc == this.grInfo.grqch && val.xgrzjhm == this.grInfo.zjhm) {
						this.roleTypeData.isJdXgr = '是';
					}
				});
			} else if (this.ywdy.hddy.hdczqllb == '抵押权') {
				this.modulesData.jd_ql.dyq.forEach(val => {
					if (val.xgrmc == this.grInfo.grqch && val.xgrzjhm == this.grInfo.zjhm) {
						this.roleTypeData.isJdXgr = '是';
					}
				});
			} else if (this.ywdy.hddy.hdczqllb == '用益权') {
				this.modulesData.jd_ql.yyq.forEach(val => {
					if (val.xgrmc == this.grInfo.grqch && val.xgrzjhm == this.grInfo.zjhm) {
						this.roleTypeData.isJdXgr = '是';
					}
				});
			} else if (this.ywdy.hddy.hdczqllb == '限制权') {
				this.modulesData.jd_ql.xzq.forEach(val => {
					if (val.xgrmc == this.grInfo.grqch && val.xgrzjhm == this.grInfo.zjhm) {
						this.roleTypeData.isJdXgr = '是';
					}
				});
			}

			//已登修改人
			// if (this.modulesData.xgr && this.modulesData.xgr.yd_xgr) {
			// 	if (this.grInfo.grxh == this.modulesData.xgr.yd_xgr.grxh) {
			// 		this.roleTypeData.isYdXgr = '是';
			// 	}
			// }
			//已登修改人从ql取
			if (this.ywdy.hddy.hdczqllb == '所有权') {
				this.modulesData.yd_ql.syq.forEach(val => {
					if (val.xgrmc == this.grInfo.grqch && val.xgrzjhm == this.grInfo.zjhm) {
						this.roleTypeData.isYdXgr = '是';
					}
				});
			} else if (this.ywdy.hddy.hdczqllb == '抵押权') {
				this.modulesData.yd_ql.dyq.forEach(val => {
					if (val.xgrmc == this.grInfo.grqch && val.xgrzjhm == this.grInfo.zjhm) {
						this.roleTypeData.isYdXgr = '是';
					}
				});
			} else if (this.ywdy.hddy.hdczqllb == '用益权') {
				this.modulesData.yd_ql.yyq.forEach(val => {
					if (val.xgrmc == this.grInfo.grqch && val.xgrzjhm == this.grInfo.zjhm) {
						this.roleTypeData.isYdXgr = '是';
					}
				});
			} else if (this.ywdy.hddy.hdczqllb == '限制权') {
				this.modulesData.yd_ql.xzq.forEach(val => {
					if (val.xgrmc == this.grInfo.grqch && val.xgrzjhm == this.grInfo.zjhm) {
						this.roleTypeData.isYdXgr = '是';
					}
				});
			}

			if (callback) {
				callback();
			}
		},
		//获取上手业务编号
		async getSSYWBH(callback) {
			await this.$api.getSSYWBH({ ywbh: this.ywbh }).then(res => {
				if(res){
					this.ssywbhData = res?res:{};
					this.ssywbhData.ywbh = res.ssywbh;
				}
				if (callback) {
					callback();
				}
			});
		},
		//获取下手业务编号
		async getXSYWBH(callback) {
			await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(res => {
				this.xsywbhData = res?res:{};
				if (callback) {
					callback();
				}
			});
		},
		//判断按钮
		async btnTypeFn(callback) {
			let jdStr = '';
			let jdQl = '';
			let ydStr = '';
			let ydQl = '';
			this.pageConfig.sort.forEach(val => {
				if (this.ywdy.hddy.hdczqllb == '所有权' && val.qllb == '所有权' && val.module == 'jd_gr') {
					jdStr = val.showName;
					jdQl = 'jd_syq';
				} else if (this.ywdy.hddy.hdczqllb == '抵押权' && val.qllb == '抵押权' && val.module == 'jd_gr') {
					jdStr = val.showName;
					jdQl = 'jd_dyq';
				} else if (this.ywdy.hddy.hdczqllb == '用益权' && val.qllb == '用益权' && val.module == 'jd_gr') {
					jdStr = val.showName;
					jdQl = 'jd_yyq';
				} else if (this.ywdy.hddy.hdczqllb == '限制权' && val.qllb == '限制权' && val.module == 'jd_gr') {
					jdStr = val.showName;
					jdQl = 'jd_xzq';
				}
				if (this.ywdy.hddy.hdczqllb == '所有权' && val.qllb == '所有权' && val.module == 'yd_gr') {
					ydStr = val.showName;
					ydQl = 'yd_syq';
				} else if (this.ywdy.hddy.hdczqllb == '抵押权' && val.qllb == '抵押权' && val.module == 'yd_gr') {
					ydStr = val.showName;
					ydQl = 'yd_dyq';
				} else if (this.ywdy.hddy.hdczqllb == '用益权' && val.qllb == '用益权' && val.module == 'yd_gr') {
					ydStr = val.showName;
					ydQl = 'yd_yyq';
				} else if (this.ywdy.hddy.hdczqllb == '限制权' && val.qllb == '限制权' && val.module == 'yd_gr') {
					ydStr = val.showName;
					ydQl = 'yd_xzq';
				}
			});
			this.roleTypeData.btyData = null;
			//已登 本人是否确认
			// if (this.grInfo.dwinfo&&this.grInfo.dwinfo.dwlb.indexOf('有房家庭')==-1) {
			// 	this.confirmData.items.forEach(val => {
			// 		if (val.sfyd && val.sfyd.indexOf('已登') != -1 &&val.qllb == this.ywdy.hddy.hdczqllb  && val.grqch == this.grInfo.dwinfo.dwqch) {
			// 			this.roleTypeData.yd_brsfty = val.qlrsfty;
			// 		}
			// 	});
			// } else {
			// 	this.confirmData.items.forEach(val => {
			// 		if (val.sfyd && val.sfyd.indexOf('已登') != -1 &&val.qllb == this.ywdy.hddy.hdczqllb  && val.grqch == this.grInfo.grqch && val.zjhm == this.grInfo.zjhm) {
			// 			this.roleTypeData.yd_brsfty = val.qlrsfty;
			// 		}
			// 	});
			// }
			this.confirmData.items.forEach(val => {
				if (val.sfyd && val.sfyd.indexOf('已登') != -1 && val.qllb == this.ywdy.hddy.hdczqllb && val.grqch == this.grInfo.grqch && val.zjhm == this.grInfo.zjhm) {
					this.roleTypeData.yd_brsfty = val.qlrsfty;
				}
			});
			//将登 本人是否确认
			// if (this.grInfo.dwinfo&&this.grInfo.dwinfo.dwlb.indexOf('有房家庭')==-1) {
			// 	this.confirmData.items.forEach(val => {
			// 		if (val.sfyd && val.sfyd.indexOf('将登') != -1 &&val.qllb == this.ywdy.hddy.hdczqllb  && val.grqch == this.grInfo.dwinfo.dwqch) {
			// 			this.roleTypeData.jd_brsfty = val.qlrsfty;
			// 		}
			// 	});
			// } else {
			// 	this.confirmData.items.forEach(val => {
			// 		if (val.sfyd && val.sfyd.indexOf('将登') != -1 &&val.qllb == this.ywdy.hddy.hdczqllb  && val.grqch == this.grInfo.grqch && val.zjhm == this.grInfo.zjhm) {
			// 			this.roleTypeData.jd_brsfty = val.qlrsfty;
			// 		}
			// 	});
			// }
			this.confirmData.items.forEach(val => {
				if (val.sfyd && val.sfyd.indexOf('将登') != -1 && val.qllb == this.ywdy.hddy.hdczqllb && val.grqch == this.grInfo.grqch && val.zjhm == this.grInfo.zjhm) {
					this.roleTypeData.jd_brsfty = val.qlrsfty;
				}
			});

			//不同意
			this.confirmData.items.forEach(val => {
				if (+val.qlrsfty == '不同意') {
					this.roleTypeData.btyData = val;
				}
			});
			//已登修改人是否确认
			if (this.modulesData.xgr && this.modulesData.xgr.yd_xgr) {
				this.confirmData.items.forEach(val => {
					if (val.qllb == this.ywdy.hddy.hdczqllb && val.grqch == this.modulesData.xgr.yd_xgr.grqch && val.zjhm == this.modulesData.xgr.yd_xgr.zjhm) {
						this.roleTypeData.ydxgr_sfty = val.qlrsfty;
					}
				});
			}
			if (this.confirmData.yd_qlrsfty == '同意') {
				this.roleTypeData.ydxgr_sfty = '同意';
			}

			console.log('确认的状态：', this.confirmData);

			//20200921最新需求  已登都同意发将登 将登都同意 发抵押人 有一人不同意都是发
			//20200925 改成一个业务编号 一个权利 所有权抵押权也是2个业务编号了…… 用 HDJGX=='串案'来判断是否是串案
			//20200928 新需求：要新增发起人的判断。。。
			//判断发起人 非限制权 已登修改人，限制权法院、住建/房管、资规
			//建议限制权单独提出来判断

			//登录人 已登
			if (this.roleTypeData.isYd == '是') {
				this.btnType = { btns: [], tip: '' };
				let sfyd, qllb, grlb;
				grlb = this.roleTypeData.roleYd;
				if (this.ywdy.hddy.hdczqllb == '所有权') {
					sfyd = '已登';
					qllb = '所有权';
				} else if (this.ywdy.hddy.hdczqllb == '抵押权') {
					sfyd = '已登';
					qllb = '抵押权';
				} else if (this.ywdy.hddy.hdczqllb == '用益权') {
					sfyd = '已登';
					qllb = '用益权';
				} else if (this.ywdy.hddy.hdczqllb == '限制权') {
					sfyd = '已登';
					qllb = '限制权';
				}

				//发起人（非限制权取自已登修改人） 才有按钮
				if (this.roleTypeData.isFQR == '是') {
					if (this.confirmData.yd_qlrsfty == '同意' && this.confirmData.jd_qlrsfty == '同意') {
						//将登 已登 都同意
						//触发合同
						updateContractContent(this.ywbh);
						//不是抵押权 开发商/存量房住提交
						if (this.ywdy.hddy.hdczqllb != '抵押权') {
							if (this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案') {
								this.btnType = {
									tip: `确认所有${jdStr}都扫码完成,再点击下一步。`,
									btns: [
										{
											str: `下一步`,
											color: 'primary',
											fn: async () => {
												await this.submitFn();
											}
										}
									]
								};
							} else {
								this.btnType = {
									tip: `确认以上信息如实有效`,
									btns: [
										{
											str: `提交管理部门受理`,
											color: 'primary',
											fn: async () => {
												await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
													await this.submitFn();
												})
											}
										}
									]
								};
							}
						}
					} else if (this.confirmData.yd_qlrsfty == '同意') {
						//已登 都同意 没有将登
						this.btnType = {
							tip: `确认以上信息如实有效`,
							btns: [
								{
									str: `分享二维码给${jdStr}`,
									color: 'primary',
									fn: async () => {
										await this.shareFn(jdStr, '/validatecode', 'autofill=' + jdQl);
									}
								}
							]
						};
					} else if (this.confirmData.yd_qlrsfty != '同意') {
						//已登有不同意
						if (this.roleTypeData.ydLen == 1) {
							//只有一个共有人
							if (this.ywdy.hddy.hdczqllb != '抵押权' || (this.ywdy.hddy.hdczqllb == '抵押权' && this.roleTypeData.hasDyqr != '是')) {
								this.btnType = {
									tip: `确认以上信息如实有效`,
									btns: [
										{
											str: `分享二维码给${jdStr}`,
											color: 'primary',
											fn: async () => {
												await this.bitKycFn(async () => {
													await this.signature(async () => {
														await this.saveFn(async () => {
															await this.ywConfirm(
																async () => {
																	await this.shareFn(jdStr, '/validatecode', 'autofill=' + jdQl);
																},
																{ sfyd, qllb, grlb }
															);
														});
													});
												});
											}
										}
									]
								};
							}
						} else {
							//有共有人
							if (this.ywdy.hddy.hdczqllb != '抵押权' || (this.ywdy.hddy.hdczqllb == '抵押权' && this.roleTypeData.hasDyqr != '是')) {
								this.btnType = {
									tip: `确认以上信息如实有效`,
									btns: [
										{
											str: `分享二维码给共有人`,
											color: 'primary',
											fn: async () => {
												if (this.roleTypeData.yd_brsfty == '同意') {
													await this.shareFn(ydStr, '/validatecode', 'autofill=' + ydQl);
												} else {
													await this.bitKycFn(async () => {
														await this.signature(async () => {
															await this.saveFn(async () => {
																await this.ywConfirm(
																	async () => {
																		await this.shareFn(ydStr, '/validatecode', 'autofill=' + ydQl);
																	},
																	{ sfyd, qllb, grlb }
																);
															});
														});
													});
												}
											}
										}
									]
								};
							}
						}
					}
				}
			}

			//登录人 将登
			if (this.roleTypeData.isJd == '是') {
				let sfyd, qllb, grlb;
				grlb = this.roleTypeData.roleJd;
				if (this.ywdy.hddy.hdczqllb == '所有权') {
					sfyd = '将登';
					qllb = '所有权';
				} else if (this.ywdy.hddy.hdczqllb == '抵押权') {
					sfyd = '将登';
					qllb = '抵押权';
				} else if (this.ywdy.hddy.hdczqllb == '用益权') {
					sfyd = '将登';
					qllb = '用益权';
				} else if (this.ywdy.hddy.hdczqllb == '限制权') {
					sfyd = '将登';
					qllb = '限制权';
				}
				//将登有按钮的前提是已登都同意 抵押权 除外
				if (this.confirmData.yd_qlrsfty == '同意') {
					//已登同意
					if (this.confirmData.jd_qlrsfty == '同意') {
            //触发合同
            updateContractContent(this.ywbh);
						if (this.ywdy.hddy.hdczqllb == '抵押权' && this.roleTypeData.hasDyqr == '是' && this.roleTypeData.roleJd == '抵押权人') {
							//将登已登都同意 抵押权 抵押权人提交
							this.btnType = {
								tip: `确认以上信息如实有效!`,
								btns: [
									{
										str: `提交管理部门受理`,
										color: 'primary',
										fn: async () => {
											await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
												await this.submitFn();
											})
										}
									}
								]
							};
						}
					} else {
						//抵押权 已登同意 将登未同意 因为银行新增了一个保存的按钮
						if (this.ywdy.hddy.hdczqllb == '抵押权' && this.roleTypeData.hasDyqr == '是' && this.roleTypeData.roleJd == '抵押权人') {
							this.btnType = {
								tip: `确认以上信息如实有效!`,
								btns: [
									{
										str: `保存`,
										color: 'primary',
										fn: async () => {
											await this.$loading.show();
											await this.saveFn(async () => {
												await this.$loading.hide();
												await this.$confirm('保存成功!', [{ text: '知道了' }]);
											}, true);
										}
									},
									{
										str: `分享二维码给${ydStr}`,
										color: 'primary',
										fn: async () => {
											if (this.roleTypeData.jd_brsfty == '同意') {
												await this.shareFn(ydStr, '/validatecode', 'autofill=' + ydQl);
											} else {
												await this.bitKycFn(async () => {
													await this.signature(async () => {
														await this.saveFn(async () => {
															await this.ywConfirm(
																async () => {
																	await this.shareFn(ydStr, '/validatecode', 'autofill=' + ydQl);
																},
																{ sfyd, qllb, grlb }
															);
														});
													});
												});
											}
										}
									}
								]
							};
						}
					}
				} else {
					//已登不同意 有抵押权人
					if (this.ywdy.hddy.hdczqllb == '抵押权' && this.roleTypeData.hasDyqr == '是' && this.roleTypeData.roleJd == '抵押权人') {
						//分享给已登同意
						this.btnType = {
							tip: `确认以上信息如实有效`,
							btns: [
								{
									str: `分享二维码给${ydStr}`,
									color: 'primary',
									fn: async () => {
										if (this.roleTypeData.jd_brsfty == '同意') {
											await this.shareFn(ydStr, '/validatecode', 'autofill=' + ydQl);
										} else {
											await this.bitKycFn(async () => {
												await this.signature(async () => {
													await this.saveFn(async () => {
														await this.ywConfirm(
															async () => {
																await this.shareFn(ydStr, '/validatecode', 'autofill=' + ydQl);
															},
															{ sfyd, qllb, grlb }
														);
													});
												});
											});
										}
									}
								}
							]
						};
					}
				}
			}

			//现房 //创建人
			if (this.ywdy.hddy.llywmc.indexOf('现房') != -1&&+this.modulesData.hd.ywxlxh==18297) {
				if (this.roleTypeData.isJd == '是' && this.roleTypeData.hasJd == '是' && this.roleTypeData.hasYd == '是') {
					//已网签 是买方发起  未网签 开发商发起
					if (this.modulesData.hd.cjrdwxh == this.grInfo.dwinfo.dwxh && this.modulesData.hd.cjrxh == this.grInfo.grxh) {
						this.btnType = {
							tip: `请确认所有买方录入后，再提交管理部门`,
							btns:[
								{
									str: `分享二维码给${this.jdStr}`,
									color: '#FF9652',
									fn: async () => {
										await this.bitKycFn(async () => {
											await this.signature(async () => {
												await this.saveFn(async () => {
													await this.ywConfirm(
														async () => {
															await this.shareFn(this.jdStr, '/validatecode', 'autofill=' + jdQl);
														});
												});
											});
										});
									}
								},
								{
									str: `提交管理部门审核`,
									color: '#FF9652',
									fn: async () => {
										await this.bitKycFn(async () => {
											await this.signature(async () => {
												await this.saveFn(async () => {
													await this.submitFn(true);
												});
											});
										});
									}
								}
							]
						}
					}
				}
			}

			console.log(this.roleTypeData);
			console.log(JSON.stringify(this.btnType));
			if (callback) {
				callback();
			}
		},
		//签名确认
		async signature(callback) {
			//签名前 表单验证要通过
			if (this.$refs.form.validate()) {
				await this.$loading.hide();
				await this.$bit.signature(this.ywbh, this.grInfo).then(async res2 => {
						if (callback) {
							callback();
						}
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//确认 20200922 修改
		async ywConfirm(callback, opt) {
			if(opt == void 0){opt={}}
			await this.$loading.show();
			await this.$api
				.ywConfirm({ ywbh: this.ywbh, sfty: '同意', ...opt })
				.then(async res => {
					if (callback) {
						callback();
					} else {
						await this.$loading.hide();
						await this.$confirm('确认成功', [
							{
								text: '知道了',
								onPress: async () => {
									await this.init();
								}
							}
						]);
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//不同意 重置所有 无效
		async ywDisagree() {
			await document.activeElement.blur();
			if (this.yjData.yjnr != '' && this.yjData.yjnr != ' ' && this.yjData.yjnr != null && this.yjData.yjnr != undefined) {
				await this.$loading.show();
				this.yjData.show = false;
				await this.saveFn(async () => {
					await this.$api
						.ywDisagree({ ywbh: this.ywbh, sfty: '不同意’', optType: 'clearAll' })
						.then(async res => {
							await this.$api
								.ywDisagree({ ywbh: this.ywbh, sfty: '不同意', yjnr: this.yjData.yjnr })
								.then(async res1 => {
									await this.$loading.hide();
									await this.$confirm('提交成功', [
										{
											text: '知道了',
											onPress: async () => {
												await this.init();
											}
										}
									]);
								})
								.catch(async err => {
									await this.$loading.hide();
								});
						})
						.catch(async err => {
							await this.$loading.hide();
						});
				});
			} else {
				await this.$message.warning('请输入不同意的原因!');
			}
		},

		//不同意 不重置所有 无效
		async ywDisagree1() {
			await document.activeElement.blur();
			if (this.yjData.yjnr != '' && this.yjData.yjnr != ' ' && this.yjData.yjnr != null && this.yjData.yjnr != undefined) {
				await this.$loading.show();
				this.yjData.show = false;
				await this.saveFn(async () => {
					await this.$api
						.ywDisagree({ ywbh: this.ywbh, sfty: '不同意', yjnr: this.yjData.yjnr })
						.then(async res1 => {
							await this.$loading.hide();
							await this.$confirm('提交成功', [
								{
									text: '知道了',
									onPress: async () => {
										await this.init();
									}
								}
							]);
						})
						.catch(async err => {
							await this.$loading.hide();
						});
				});
			} else {
				await this.$message.warning('请输入不同意的原因!');
			}
		},

		//不同意弹框
		async disagreeDialogShow() {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				this.yjData.show = true;
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback) {
			let dqwqlb = '';
			dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
			if (this.roleTypeData.isYd == '是') {
				ydjd = '已登';
			}
			if (this.roleTypeData.isJd == '是') {
				ydjd = '将登';
			}
			if (this.roleTypeData.isJd == '是' && this.roleTypeData.isYd == '是') {
				if (this.confirmData.yd_qlrsfty != '同意') {
					ydjd = '已登';
				}
			}
			let sfkbj = 0;
			if (this.roleTypeData.isYdXgr == '是' && this.roleTypeData.yd_brsfty != '同意') {
				sfkbj = 1;
			}
			if (this.confirmData.yd_qlrsfty == '同意' && this.roleTypeData.isJdXgr == '是' && this.roleTypeData.yd_brsfty != '同意') {
				sfkbj = 1;
			}
			if (this.roleTypeData.roleJd == '抵押权人' && this.confirmData.jd_qlrsfty != '同意') {
				dqwqlb = '抵押权';
				ydjd = '将登';
				sfkbj = 1;
			}
			await this.$api
				.queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb, ydjd, sfkbj })
				.then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : null;
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : null;
					}
					if (callback) {
						callback();
					} else {
						console.log(
							8888,
							(this.roleTypeData.isYdXgr == '是' && this.roleTypeData.yd_brsfty != '同意') ||
								(this.roleTypeData.roleJd != '抵押权人' && this.roleTypeData.isJdXgr == '是' && this.roleTypeData.jd_brsfty != '同意') ||
								(this.roleTypeData.roleJd == '抵押权人' && this.roleTypeData.jd_brsfty != '同意')
						);
						if (
							(this.roleTypeData.isYdXgr == '是' && this.roleTypeData.yd_brsfty != '同意') ||
							(this.roleTypeData.roleJd != '抵押权人' && this.roleTypeData.isJdXgr == '是' && this.roleTypeData.jd_brsfty != '同意') ||
							(this.roleTypeData.roleJd == '抵押权人' && this.roleTypeData.jd_brsfty != '同意')
						) {
							//初始化EMS 默认值为空
							let yd_kdxx_exist = false;
							let jd_kdxx_exist = false;
							this.modulesData.kdxx.forEach(val => {
								if (val.lb == '已登快递信息') {
									yd_kdxx_exist = true;
								}
								if (val.lb == '将登快递信息') {
									jd_kdxx_exist = true;
								}
							});
							if (!yd_kdxx_exist) {
								this.modulesData.kdxx.push({
									grqch: '',
									yzbm: '',
									yddhhm: '',
									lxs: '',
									lxshi: '',
									lxqx: '',
									lxxxdz: '',
									lb: '已登快递信息'
								});
							}
							if (!jd_kdxx_exist) {
								this.modulesData.kdxx.push({
									grqch: '',
									yzbm: '',
									yddhhm: '',
									lxs: '',
									lxshi: '',
									lxqx: '',
									lxxxdz: '',
									lb: '将登快递信息'
								});
							}
						}

						this.isLoad = false;
						await this.$loading.hide();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			await this.$loading.show();
			this.zjlbData = [];
			this.zjlbLoadSt = '';
			await this.$api
				.getZjList({ ywbh: `${this.ywbh}` })
				.then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadStr = 'success';
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//合同
		async goContractFn(ht) {
			if (ht.lj.indexOf('editContract') != -1) {
				await this.$bit.router.push(`${ht.lj}`);
			} else {
				await this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + ht.lj) });
			}
		},
		//保存业务
		async saveFn(callback, validate) {
			//validate false表示要验证 true不验证
			await document.activeElement.blur();
			await this.$loading.show();
			if (validate == void 0) {
				validate = false;
			}
			if (validate || this.$refs.form.validate()) {
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				//修改过 所有权
				if (this.roleTypeData.hasJd == '是' && this.modulesData.jd_ql.syq.length > 0) {
					if (this.roleTypeData.isYdXgr == '是' && this.roleTypeData.yd_brsfty != '同意') {
						this.modulesData.jd_ql.syq.forEach(val => {
							val.cjjg = this.modulesData.yd_ql.syq[0].cjjg;
							val.htsxrq = this.modulesData.yd_ql.syq[0].htsxrq;
						});
					}
				}
				//如果快递信息未填 全称 地址 电话
				this.modulesData.kdxx.forEach(val => {
					if (!val.grqch && !val.lxxxdz && !val.yddhhm) {
						val.lxs = '';
						val.lxshi = '';
						val.lxqx = '';
						val.lb = '';
					}
				});
				if (this.modulesData.yd_gr.length > 0) {
					this.modulesData.yd_gr.forEach(val => {
						if (val.zjhm == this.skfData.zjhm) {
							val.khyh = this.skfData.khyh;
							val.yhzh = this.skfData.yhzh;
						} else {
							delete val.khyh;
							delete val.yhzh;
						}
					});
				}
				this.modulesData.zjr = [];
				this.modulesData.zjr.push(this.bzjgData);
				await this.$api
					.saveData(this.modulesData)
					.then(async res => {
						this.ywbh = res;
						if (callback) {
							callback();
						} else {
							await this.$loading.hide();
							await this.$confirm('保存成功', [
								{
									text: '知道了',
									onPress: async () => {
										await this.init();
									}
								}
							]);
						}
					})
					.catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
		},
		//分享二维码
		async shareFn(str, path, param) {
			if (str && path) {
				let shareConfig = {
					config1: '坐落:',
					config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
					config11: '业务编号:',
					config22: this.ywbh,
					config3: `请${str}使用${this.$bit.setAppName('APP应用')}扫描此二维码`
				};
				let sessionId = 'shareConfig_' + this.$bit.uuid();
				await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
				await this.$loading.hide();
				this.$bit.router.push('/share', {
					share: encodeURIComponent(`bitscan${path}?ywbh=${this.ywbh}&ywxh=${this.ywxh}&${param}`),
					shareType: sessionId
				});
			}
		},
		//提交审核
		async submitFn(validate) {
			//validate true 不需要同意验证 validate 默认需要同意验证
			if (!validate) {
				validate = false;
			}
			await this.$loading.show();
			//验证数据 必须要有权利人
			let canSave1 = false;
			this.modulesData.jd_gr.forEach(val => {
				if (this.ywdy.hddy.hdczqllb == '所有权' && val.grlb == '受让方') {
					canSave1 = true;
				} else if (this.ywdy.hddy.hdczqllb == '抵押权' && val.grlb == '抵押权人') {
					canSave1 = true;
				} else if (this.ywdy.hddy.hdczqllb == '用益权' && val.grlb == '承租方') {
					canSave1 = true;
				} else if (this.ywdy.hddy.hdczqllb == '限制权' && val.grlb == '限制方') {
					canSave1 = true;
				}
			});
			let canSave2 = false;
			this.modulesData.yd_gr.forEach(val => {
				if (this.ywdy.hddy.hdczqllb == '所有权' && val.grlb == '出让方') {
					canSave2 = true;
				} else if (this.ywdy.hddy.hdczqllb == '抵押权' && val.grlb == '抵押人') {
					canSave2 = true;
				} else if (this.ywdy.hddy.hdczqllb == '用益权' && val.grlb == '出租方') {
					canSave2 = true;
				} else if (this.ywdy.hddy.hdczqllb == '限制权' && val.grlb == '被限制方') {
					canSave2 = true;
				}
			});
			//提交审核
			if (canSave1 && canSave2) {
				if ((this.confirmData.yd_qlrsfty == '同意' && this.confirmData.jd_qlrsfty == '同意') || validate) {
					if(this.modulesData.jd_ql.syq.length>0&&this.ywdy.hddy.hdczqllb=='所有权'){
						this.modulesData.jd_ql.syq.forEach(val=>{
							val.htsxrq = val.htsxrq?val.htsxrq:this.$bit.returnTodayFn().dateStr;
						})
					}
					await this.saveFn(async()=>{
						await this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res => {
								//根据ywdy.hddy.hdjgx=='串案'来判断是否还有下一手
								if (this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案') {
									await this.getXSYWBH(async () => {
										if (this.xsywbhData&&this.xsywbhData.ywbh) {
											await this.$loading.hide();
											await this.$confirm(`提交成功！请${this.jdStr}继续完成抵押业务`, [
												{
													text: '知道了',
													onPress: async () => {
														await this.$bit.router.replace('/detail', { ywbh: this.ywbh, ywxh: this.ywxh });
														this.refreshCurrentPageFn();
													}
												}
											]);
										} else {
											await this.$loading.hide();
											await this.$confirm('提交成功!', [
												{
													text: '知道了',
													onPress: async () => {
														await this.$bit.router.replace('/list_history');
													}
												}
											]);
										}
									});
								} else {
									await this.$loading.hide();
									await this.$confirm('提交成功!', [
										{
											text: '知道了',
											onPress: async () => {
												await this.$bit.router.replace('/list_history');
											}
										}
									]);
								}
							})
							.catch(async err => {
								await this.$loading.hide();
							});
					})
				} else {
					await this.$loading.hide();
					await this.$confirm(`权利人未全部确认!`, [{ text: '知道了' }]);
				}
			} else {
				await this.$loading.hide();
				await this.$confirm(`缺少权利人!`, [{ text: '知道了' }]);
			}
		},
		//根据ywbh获取登记费和工本费
		async getBdcFeiYongFn(callback) {
			if (callback) {
				callback();
			}
			// await this.$http.post('/sfzj/getBdcFeiYong',{ywbh:this.ywbh},{bitload:false}).then(async res=>{
			// 	this.fyData = res;
			// 	if(callback){callback()}
			// }).catch(async err=>{
			// 	await this.$loading.hide();
			// })
		},
		//保存登记费和工本费
		async saveBdcFeiYongFn(callback) {
			await this.$http
				.post('/sfzj/saveBdcFeiYong', { ywbh: this.ywbh, bdcfy: this.fyData }, { bitload: false })
				.then(async res => {
					if (callback) {
						callback();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//页面跳转
		routerFn(data) {
			this.$bit.session.clear();
			this.ywbh = data.ywbh;
			this.ywxh = data.ywxh;
			this.$bit.router.replace('/detail', { ywbh: data.ywbh, ywxh: data.ywxh });
			this.refreshCurrentPageFn();
		},
		//人脸识别
		async bitKycFn(callback) {
			//根据业务定义的sfsmrz 来判断是否要人脸识别 1需要
			if (this.ywdy.hddy.sfsmrz == 1) {
				if (this.$bit.deviceType == 'Mobile') {
					window.bitPlugins.bitKyc({ grqch: this.grInfo.grqch, zjhm: this.grInfo.zjhm }).then(async res1 => {
						if (res1.msg == '活体核验成功') {
							if (callback) {
								callback();
							}
						} else {
							await this.$loading.hide();
							this.$message.error(res1.msg);
						}
					});
				} else {
					await this.$loading.hide();
					this.$bit.router.replace('/index');
				}
			} else {
				if (callback) {
					callback();
				}
			}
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
}
.del-btn {
	position: absolute;
	right: 0;
	top: 0;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
