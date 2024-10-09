<template>
	<div  class="page-zjjg" ref="pageZjjg" v-if="!isLoad" :style="versionType.indexOf('汉中')!=-1?'	position:relative;top:0':''">
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			:class="{ vertical: $bit.deviceType == 'PC'&&versionType.indexOf('汉中')==-1 }"
			dark
			center-active
			:centered="false"
			:vertical="$bit.deviceType == 'PC'&&versionType.indexOf('汉中')==-1 ? true : false"
			:grow="$bit.deviceType == 'PC' ? false : true"
			:prev-icon="undefined"
			:next-icon="undefined"
		>
			<!-- 业务 -->
			<template>
				<v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
					<span>业务</span>
					<span class="bit-hidden">{{ initTabFn(`tab_hd_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_hd_1" key="index_hd_1">
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select disabled label="业务名称" v-model="ywData.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="isBlsc">
												<bit-input disabled auto-grow label="数据来源" v-model="ywData.hd.sjly"></bit-input>
											</v-col>
											<v-col v-if="ywdy.hddy.llywmc.indexOf('注销')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input required :disabled="!canEditFn('zxyy')" auto-grow label="注销原因" v-model="ywData.hd.zxyy" :rules="formRules.NOEmpty"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 单位和个人 -->
			<template>
				<v-tab href="#tab_gr_1" key="tab_gr_1" title="单位/个人">
					<span>单位/个人</span>
					<span class="bit-hidden">{{ initTabFn(`tab_gr_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_gr_1" key="tab_gr_1">
					<div class="modules-div">
						<v-form ref="tab_gr_1" lazy-validation>
							<template v-for="(gr, index) in ywData.jd_gr">
								<!-- 开发企业 -->
								<div v-if="gr.js === '开发企业'" :key="index">
									<div class="bit-title"><bit-title title="开发企业"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn()" auto-grow label="开发企业名称" v-model="gr.dwqch"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn()" auto-grow label="开发企业信用代码" v-model="gr.zjhm"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn()" auto-grow label="开发企业地址" v-model="gr.dz"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn()" auto-grow label="开发企业电话" v-model="gr.lxdh"></bit-input>
													</v-col>
													<!-- 法定代表人 -->
													<template v-for="(fd, index2) in gr.grxx">
														<template v-if="fd.grlb === '法定代表人'">
															<v-col :key="index2 + '1'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input :disabled="!canEditFn()" auto-grow label="法定代表人全称" v-model="fd.grqch"></bit-input>
															</v-col>
															<v-col :key="index2 + '2'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input :disabled="!canEditFn()" auto-grow label="法定代表人身份证号码" v-model="fd.zjhm"></bit-input>
															</v-col>
															<v-col :key="index2 + '3'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input :disabled="!canEditFn()" auto-grow label="法定代表人电话" v-model="fd.lxdh"></bit-input>
															</v-col>
														</template>
													</template>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<!-- 代理人 -->
									<template v-for="(dl, index1) in gr.grxx">
										<div class="modules-content mt-2" :key="index1" v-if="dl.grlb === '代理人'">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditFn()" auto-grow label="代理人全称" v-model="dl.grqch"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditFn()" auto-grow label="代理人身份证号码" v-model="dl.zjhm"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditFn()" auto-grow label="代理人电话" v-model="dl.lxdh"></bit-input>
														</v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
								</div>
								<!-- 监管银行 -->
								<div v-if="gr.js === '监管银行'" :key="index">
									<div class="bit-title"><bit-title title="监管银行"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input v-if="versionType.indexOf('北海')<0" :disabled="!canEditYHFn()" auto-grow label="监管银行名称" v-model="gr.dwqch"></bit-input>
														<v-autocomplete
														    class="autocomplete"
														    v-else
															:disabled="!canEditFn()"
															:required="canEditFn()"
															label="监管银行名称"
															v-model="gr.dwqch"
															auto-grow
															dense
											                chips
															@change="changeFnjgyh(gr)"
															:items="jgyhlist"
															itemText="dwqch"
															itemValue="dwqch"
															no-data-text='搜索不到相关数据'
															:rules="canEditFn()?formRules.NOEmpty:[]"
														></v-autocomplete>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditYHFn()" auto-grow label="监管银行信用代码" v-model="gr.zjhm"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditYHFn()" auto-grow label="监管银行地址" v-model="gr.dz"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditYHFn()" auto-grow label="监管银行电话" v-model="gr.lxdh"></bit-input>
													</v-col>
													<!-- 法定代表人 -->
													<template v-for="(fd, index2) in gr.grxx">
														<template v-if="fd.grlb === '法定代表人'&&versionType.indexOf('北海')<0">
															<v-col :key="index2 + '1'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input :disabled="!canEditYHFn()" auto-grow label="法定代表人全称" v-model="fd.grqch"></bit-input>
															</v-col>
															<v-col :key="index2 + '2'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input :disabled="!canEditYHFn()" auto-grow label="法定代表人身份证号码" v-model="fd.zjhm"></bit-input>
															</v-col>
															<v-col :key="index2 + '3'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
																<bit-input :disabled="!canEditYHFn()" auto-grow label="法定代表人电话" v-model="fd.lxdh"></bit-input>
															</v-col>
														</template>
													</template>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<!-- 代理人 -->
									<template v-for="(dl, index1) in gr.grxx">
										<div class="modules-content mt-2" :key="index1" v-if="dl.grlb === '代理人'">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditYHFn()" auto-grow label="代理人全称" v-model="dl.grqch"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditYHFn()" auto-grow label="代理人身份证号码" v-model="dl.zjhm"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditYHFn()" auto-grow label="代理人电话" v-model="dl.lxdh"></bit-input>
														</v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
								</div>
								<!-- 监理企业 -->
								<div v-if="gr.js === '监理企业'" :key="index">
									<div class="bit-title"><bit-title title="监理企业"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-autocomplete
															:disabled="!canEditFn('jljg')"
															label="监理企业全称"
															v-model="gr.dwqch"
															auto-grow
															@change="changeFn(arguments, gr)"
															:items="jldwList"
															itemText="dwqch"
															itemValue="dwqch"
															returnItem
														></bit-autocomplete>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn('jljg')" auto-grow label="监理企业信用代码" v-model="gr.zjhm"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn('jljg')" auto-grow label="监理企业地址" v-model="gr.dz"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn('jljg')" auto-grow label="监理企业电话" v-model="gr.lxdh"></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</div>
								<!-- 施工企业 -->
								<div v-if="gr.js === '施工企业'" :key="index">
									<div class="bit-title"><bit-title title="施工企业"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-autocomplete
															:disabled="!canEditFn('sgjg')"
															label="施工企业全称"
															v-model="gr.dwqch"
															auto-grow
															@change="changeFn(arguments, gr)"
															:items="sgdwList"
															itemText="dwqch"
															itemValue="dwqch"
															returnItem
														></bit-autocomplete>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn('sgjg')" auto-grow label="施工企业信用代码" v-model="gr.zjhm"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn('sgjg')" auto-grow label="施工企业地址" v-model="gr.dz"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn('sgjg')" auto-grow label="施工企业电话" v-model="gr.lxdh"></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</div>
								<!-- 监管机构 -->
								<div v-if="gr.js === '监管机构'" :key="index">
									<div class="bit-title"><bit-title title="监管机构"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<!-- 济源资金监管备案 20240812 刘圆圆 要求半路上车能够修改监管机构信息 -->
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn('jgjg')" auto-grow label="监管机构名称" v-model="gr.dwqch"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn('jgjg')" auto-grow label="监管机构信用代码" v-model="gr.zjhm"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn('jgjg')" auto-grow label="监管机构地址" v-model="gr.dz"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn('jgjg')" auto-grow label="监管机构电话" v-model="gr.lxdh"></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<!-- 代理人 -->
									<template v-for="(dl, index1) in gr.grxx">
										<div class="modules-content mt-2" :key="index1" v-if="dl.grlb === '代理人'">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditFn('jgjg')" auto-grow label="代理人全称" v-model="dl.grqch"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditFn('jgjg')" auto-grow label="代理人身份证号码" v-model="dl.zjhm"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input :disabled="!canEditFn('jgjg')" auto-grow label="代理人电话" v-model="dl.lxdh"></bit-input>
														</v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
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
							<!-- 项目数据 -->
							<div class="modules-content">
								<div class="bit-title"><bit-title title="基本信息"></bit-title></div>
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<add-ress default :edit="canEditFn()" :area="{ sheng: ywData.yd_f.sheng, shi: ywData.yd_f.shi, qx: ywData.yd_f.qx }" @areaChange="areaChangeFn"></add-ress>
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEditFn()" :required="canEditFn()" auto-grow label="项目名称" v-model="ywData.yd_f.xmmc" :rules="canEditFn()?formRules.NOEmpty:[]"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEditFn()" :required="canEditFn()" auto-grow label="项目坐落" v-model="ywData.yd_f.xmzl" :rules="canEditFn()?formRules.NOEmpty:[]"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEditFn()" :required="canEditFn()" auto-grow label="项目监管协议编号" v-model="ywData.yd_f.jgxybh" :rules="canEditFn()?formRules.NOEmpty:[]"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEditFn()" :required="canEditFn()" auto-grow label="项目监管资金账户名称" v-model="ywData.yd_f.jgzhmc" :rules="canEditFn()?formRules.NOEmpty:[]"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('盐城')!=-1||versionType.indexOf('济源')!=-1||versionType.indexOf('北海')!=-1">
												<bit-input :disabled="!canEditFn('jgzhkhh')" :required="canEditFn('jgzhkhh')" auto-grow label="项目监管账户开户行" v-model="ywData.yd_f.jgzhkhh" :rules="canEditFn('jgzhkhh')?formRules.NOEmpty:[]"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEditFn()" :required="canEditFn()" auto-grow label="项目监管资金账号" v-model="ywData.yd_f.jgzjzh" :rules="canEditFn()?formRules.NOEmpty:[]"></bit-input>
											</v-col>
											<v-col v-if="versionType.indexOf('济源')!=-1&&hjlb.indexOf('测试')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select
                                                        :disabled="!canEditFn()"
														:required="canEditFn()"
                                                        label="监管方式"
                                                        :items="jgfsArr"
                                                        itemText="text"
                                                        itemValue="value"
                                                        returnItem
                                                        noDefault
														:rules="formRules.NOEmpty"
														v-model='ywData.hd.jgfs'
                                                    ></bit-select>
												</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<template v-if="versionType.indexOf('北海')!=-1">
													<bit-input :disabled="!canEditFn()" :required="canEditFn()" uppercase auto-grow label="项目监管资金" suffix="元" v-model="ywData.yd_f.jgzjzje" :rules="canEditFn()?formRules.NOEmpty:[]"></bit-input>
												</template>
												<template v-if="versionType.indexOf('北海')==-1">
													<bit-input disabled uppercase auto-grow label="项目监管资金" suffix="元" v-model="ywData.yd_f.jgzjzje"></bit-input>
												</template>
												
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
								
								<div class="bit-title">
									<bit-title title="开发贷款银行">
										<template slot="btn" v-if="canEditFn('kfdk')">
											<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="kfdkyhAddFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
										</template>
									</bit-title>
								</div>
								<template v-for="(dkyh,index) in ywData.yd_f.kfdkyh">
									<v-card outlined :key="'kfdkyhindex_'+index">
										<div class="del-btn-div" v-if="canEditFn()">
											<v-btn title="移除" class="del-btn" depressed text color="error" @click="kfdkyhDelFn(dkyh)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
										</div>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<!-- <bit-select
														:disabled="!canEditFn()"
														label="开发贷款银行全称"
														v-model="dkyh.dwqch"
														@change="kfdkyhChangeFn(arguments,dkyh)"
														:items="yhList"
														itemText="dwqch"
														itemValue="dwqch"
														returnItem
														noDefault
													></bit-select> -->
													<bit-autocomplete
														:disabled="!canEditFn('kfdk')"
														label="开发贷款银行全称"
														auto-grow
														v-model="dkyh.dwqch"
														@change="kfdkyhChangeFn(arguments,dkyh)"
														:items="yhList"
														itemText="dwqch"
														itemValue="dwqch"
														></bit-autocomplete>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEditFn('kfdk')" uppercase auto-grow label="开发贷款金额" suffix="元" v-model="dkyh.cjjg"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date
														:disabled="!canEditFn('kfdk')"
														date
														:today="false"
														auto-grow
														label="开发贷款起始日期"
														placeholder="请选择日期"
														v-model="dkyh.qlqsrq"
													></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date
														:disabled="!canEditFn('kfdk')"
														date
														:today="false"
														auto-grow
														label="开发贷款结束日期"
														placeholder="请选择日期"
														v-model="dkyh.qljsrq"
													></bit-date>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</template>
								
								<div class="bit-title">
									<bit-title title="按揭贷款银行">
										<template slot="btn" v-if="canEditFn('ajdk')">
											<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="ajdkyhAddFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
										</template>
									</bit-title>
								</div>
								<template v-for="(dkyh,index) in ywData.yd_f.ajdkyh">
									<v-card outlined :key="'ajdkyhindex_'+index">
										<div class="del-btn-div" v-if="canEditFn()">
											<v-btn title="移除" class="del-btn" depressed text color="error" @click="ajdkyhDelFn(dkyh)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
										</div>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
													<!-- <bit-select
														:disabled="!canEditFn()"
														label="按揭贷款银行全称"
														v-model="dkyh.dwqch"
														@change="ajdkyhChangeFn(arguments,dkyh)"
														:items="yhList"
														itemText="dwqch"
														itemValue="dwqch"
														returnItem
														noDefault
													></bit-select> -->
													<bit-autocomplete
														:disabled="!canEditFn('ajdk')"
														label="按揭贷款银行全称"
														auto-grow
														v-model="dkyh.dwqch"
														@change="ajdkyhChangeFn(arguments,dkyh)"
														:items="yhList"
														itemText="dwqch"
														itemValue="dwqch"
														></bit-autocomplete>
												</v-col>

											</v-row>
										</v-card-text>
									</v-card>
								</template>
							</div>
							<!-- 幢数据 -->
							<div class="bit-title"><bit-title title="楼盘信息"></bit-title></div>
							<template v-for="(zh, index) in ywData.yd_f.zhlist">
								<div class="modules-content mt-2" :key="index">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="!canEditFn()" auto-grow label="幢号" v-model="zh.lh"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="幢坐落" v-model="zh.zl"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<template v-if="versionType.indexOf('北海')!=-1||versionType.indexOf('息县')!=-1">
														<bit-input :disabled="!canEditFn('jgzjzje')" :required="canEditFn('jgzjzje')" @change="jgzjzjeChangeFn1" uppercase auto-grow label="幢重点监管资金" suffix="元" v-model="zh.jgzjzje" :rules="canEditFn('jgzjzje')?formRules.NOEmpty:[]"></bit-input>
													</template>
													<template v-if="versionType.indexOf('北海')==-1&&versionType.indexOf('息县')==-1">
														<bit-input disabled uppercase auto-grow label="幢重点监管资金" suffix="元" v-model="zh.jgzjzje"></bit-input>
													</template>
												</v-col>
												<!-- <v-col v-if="ywData.hd&&ywData.hd.sjly&&ywData.hd.sjly.indexOf('第三方')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
															:disabled="!canEditFn()"
															:required="canEditFn()"
															uppercase
															auto-grow
															label="幢监管面积"
															v-model="zh.dytdmj"
															@input="jy_jgzijin"
															:rules="canEditFn()?formRules.NOEmpty:[]"
														></bit-input>
												</v-col> -->
												<template v-if="versionType.indexOf('北海')==-1">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input
															:disabled="!canEditFn()"
															:required="canEditFn()"
															uppercase
															auto-grow
															label="地上监管资金"
															suffix="元/平米"
															v-model="zh.dsjgzj"
															@change="jgzjzjeChangeFn"
															:rules="canEditFn()?formRules.NOEmpty:[]"
														></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input
															:disabled="!canEditFn()"
															:required="canEditFn()"
															uppercase
															auto-grow
															label="地下监管资金"
															suffix="元/平米"
															v-model="zh.dxjgzj"
															@change="jgzjzjeChangeFn"
															:rules="canEditFn()?formRules.NOEmpty:[]"
														></bit-input>
													</v-col>
													<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEditFn()" uppercase auto-grow label="监管资金总金额" suffix="元" v-model="zh.jgzjzje2"></bit-input>
													</v-col> -->
												</template>
												<!-- 户数据 楼盘表 -->
												<template>
													<div v-if="versionType.indexOf('北海')<0||grInfo.dwinfo.dwlb!='银行'" class="modules-content ma-1">
														<div class="bit-title">
															<bit-title title="楼盘表:">
																<template slot="btn">
																	<span v-if="!zh.lpbShow" class="lpb-show-span" title="点击展开" @click="zh.lpbShow = true">点击展开<v-icon color="#f0ad4e">mdi-chevron-down</v-icon></span>
																	<span v-else  class="lpb-show-span" title="点击收起" @click="zh.lpbShow = false">点击收起<v-icon color="#f0ad4e">mdi-chevron-up</v-icon></span>
																</template>
															</bit-title>
														</div>
														<div :style="{height:zh.lpbShow?'':'0 !important',overflow:zh.lpbShow?'':'hidden',opacity:zh.lpbShow?'1':'0'}">
															<v-card v-if="zh.lpbShow" outlined>
																<v-card-text class="pa-1 pb-3 pt-1">
																	<v-row class="pa-0 ma-0">
																		<lpb :multipleChoice="false" :zl="zh.zl" :jgfs="ywData.hd.jgfs" :data="$bit.housesGroupFn(zh.hlist)" :hddy="ywdy.hddy" ref="lpb"></lpb>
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
						</v-form>
					</div>
				</v-tab-item>
			</template>
			
			<!-- 合同维护 -->					
			<template v-if="versionType.indexOf('盐城')!=-1 || versionType.indexOf('济源')!=-1 ">
				<template v-if="!isBlsc">
					<template v-for="(ht, index) in htwh">
						<v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
							<span>{{ht.mc}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_htwh_${index}`)}}</span>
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
			<template v-if="versionType.indexOf('盐城')!=-1 || versionType.indexOf('济源')!=-1">
				<template v-if="!isBlsc">
					<template v-for="(ht, index) in htyl">
						<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
							<span>{{ht.mc}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_htyl_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
						</v-tab-item>
					</template>
				</template>
			</template>
			<!-- 附件 -->
			<template v-if="!isBlsc">
				<v-tab href="#tab_fj_1" key="tab_fj_1" title="附件">
					<span>附件</span>
					<span class="bit-hidden">{{ initTabFn(`tab_fj_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
					<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动' && ywData.hd.hdwzh == '首活动'"></up-load>
				</v-tab-item>
			</template>
		</v-tabs>

		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
	</div>
</template>

<script>
import addRess from '@/components/address/index.vue';
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	components: { btn, lpb, addRess,htcol,htwh,htyl, upLoad },
	data() {
		return {
			nameExit,
			formRules,
			isLoad: true,
			tabArr: [],
			tab: '',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			hjlb:window.baseConfig.lb,
			btnType: {},
			ywxh: '',
			hddy: {},
			ywbh: '',
			ywData: {
				hd: {},
				jd_gr: [],
				yd_f: {}
			},
			zjlbData: [],
			confirmDataResItems: [],
			confirmData: {
				isFQR: '',
				isJGYH: ''
			},
			htwh:[],
			htyl:[],
			type: null,
			dwinfoData: {},
			jldwList: [],
			sgdwList: [],
			yhList: [],
			jgyhlist:[],
			isBlsc:false,
			jgfsArr:[
				{text:'按幢',value:'azh'},
				{text:'按户',value:'ah'},
			]
		};
	},
	async mounted() {
		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			if (this.$route.query.type) {
				this.type = this.$route.query.type;
			}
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
		//初始化tab
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		//初始化
		async init() {
			await this.$loading.show();
			this.hiddenLoadFn(true);
			await this.getYwdyFn(async () => {
				await this.getDwInfo(async () => {
					await this.queryDwListInfoByDwlb(async () => {
						await this.getDetailDataFn(async () => {
							await this.xzqhByBdcdyh(async () => {
								await this.getRightHolderConfirmData(async () => {
									await this.getHtFn(async ()=>{
										await this.getZjlbFn(async () => {
											this.btnTypeFn();
										});
									});
								});
							});
						});
					});
				});
			});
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
		//根据ywbh获取合同
		async getHtFn(callback) {
			this.htwh = [];
			this.htyl = [];
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
			if(this.$bit.isYDFn(this.ywData,this.ywdy.hddy)=='是'){
				ydjd += '已登';
			}
			if(this.$bit.isJDFn(this.ywData,this.ywdy.hddy)=='是'){
				ydjd += '将登';
			}
			let sfkbj;
			if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
				if(this.confirmData.isFQR=='是'){
					sfkbj=1;
				}else{
					sfkbj=0;
				}
			}else{
				sfkbj=0;
			}
			//let sfkbj = this.$bit.canEditYDFn(this.ywData,this.confirmData)?1:0;
			await this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj}).then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : [];
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : [];
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//获取单位列表
		async queryDwListInfoByDwlb(callback) {
			//  await this.$api.queryDwListInfoByDwlb({ dwlb: '监理企业' }).then(async res1 => {
			// 	res1.forEach(async val => {
			// 		await this.$api.getDwInfo({ dwqch: val.dwqch, zjhm: val.zjhm ? val.zjhm : '' }, { errorHandle: false }).then(res2 => {
			// 			this.jldwList.push({ ...val, ...res2 });
			// 		});
			// 	});
			// 	await this.$api.queryDwListInfoByDwlb({ dwlb: '施工企业' }).then(async res3 => {
			// 		res3.forEach(async val => {
			// 			await this.$api.getDwInfo({ dwqch: val.dwqch, zjhm: val.zjhm ? val.zjhm : '' }, { errorHandle: false }).then(res4 => {
			// 				this.sgdwList.push({ ...val, ...res4 });
			// 			});
			// 		});
			// 		await this.$api.queryDwListInfoByDwlb({ dwlb: '银行' }).then(async res5 => {
			// 			res5.forEach(async val => {
			// 				await this.$api.getDwInfo({ dwqch: val.dwqch, zjhm: val.zjhm ? val.zjhm : '' }, { errorHandle: false }).then(res6 => {
			// 					this.yhList.push({ ...val, ...res6 });
			// 				});
			// 			});
			// 			if (callback) {
			// 				callback();
			// 			}
			// 		});
			// 	});
			// });
			this.jldwList =  await this.$api.queryDwListInfoByDwlb({ dwlb: '监理企业' })
			this.sgdwList = await this.$api.queryDwListInfoByDwlb({ dwlb: '施工企业' })
			this.yhList = await this.$api.queryDwListInfoByDwlb({ dwlb: '银行' })
			this.jgyhlist = await this.$api.queryDwListInfoByDwlb({ dwlb: '监管银行',js:"预售房监管银行" })
			if (callback) {
				callback();
			}
		},
		//不动产单元号查询省/市/区县
		async xzqhByBdcdyh(callback) {
			if (this.ywData.yd_f.qx && this.ywData.yd_f.qx.length == 6) {
				this.ywData.yd_f.sheng = this.ywData.yd_f.qx.substring(0, 2) + '0000';
				this.ywData.yd_f.shi = this.ywData.yd_f.qx.substring(0, 4) + '00';
				this.ywData.yd_f.qx = this.ywData.yd_f.qx.substring(0, 6) + '';
			}
			await this.$api.xzqhByBdcdyh({ bdcdyh: this.ywData.yd_f.zhlist[0].hlist[0].hdjdydm }).then(res => {
					if (this.ywData.yd_f.qx && this.ywData.yd_f.qx.length == 6 ) {
						this.ywData.yd_f.sheng = this.ywData.yd_f.qx.substring(0, 2) + '0000';
						this.ywData.yd_f.shi = this.ywData.yd_f.qx.substring(0, 4) + '00';
						this.ywData.yd_f.qx = this.ywData.yd_f.qx.substring(0, 6) + '';
					} else {
						this.ywData.yd_f.sheng = res.sh1dm ? res.sh1dm : '';
						this.ywData.yd_f.shi = res.sh2dm ? res.sh2dm : '';
						this.ywData.yd_f.qx = res.qxdm ? res.qxdm : '';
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
		//获取业务详情
		async getDetailDataFn(callback) {
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res => {
				if(!res.yd_f.kfdkyh){
					res.kfdkyh = [];
				}
				if(!res.yd_f.ajdkyh){
					res.ajdkyh = [];
				}
				//计算已选的幢的地上面积、地下面积
				//用起始层来判断，小于0的，加起来就是地下面积，大于0的加起来就是地上面积
				//20210828 不计算了 直接从幢上面取值 不管是否是整幢 地上面积dsmj 地下面积dxmj
				
				res.yd_f.zhlist.forEach(zh=>{
					zh.lpbShow = false;
				})
				this.ywData = res;
				if(this.versionType.indexOf('济源')!=-1&&this.ywData.hd.sjly&&this.ywData.hd.sjly.indexOf('济源-住建-第三方')!=-1){
					//济源资金监管半路上车
					this.isBlsc = true
				}
				//触发一次 计算监管总金额 北海不触发
				if(this.versionType.indexOf('北海')==-1&&this.versionType.indexOf('息县')==-1){
					this.jgzjzjeChangeFn();
				}else{
					this.jgzjzjeChangeFn1();
				}
				this.qypx()
			});
			if (callback) {
				callback();
			}
		}, 
		//获取同意状态
		async getRightHolderConfirmData(callback) {
			if (this.ywbh) {
				await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
						this.confirmDataResItems = res.items ? res.items : [];
						if (this.ywData.xgr && this.ywData.xgr.jd_xgr) {
							if (
								this.grInfo.grqch == this.ywData.xgr.jd_xgr.grqch &&
								this.grInfo.zjhm == this.ywData.xgr.jd_xgr.zjhm &&
								this.grInfo.dwinfo.dwqch == this.ywData.xgr.jd_xgr.dwqch
							) {
								this.confirmData.isFQR = '是';
							}
						}

						this.ywData = this.addDwJdFn(this.ywData);

						if (this.ywData.jd_gr && this.ywData.jd_gr.length > 0) {
							this.ywData.jd_gr.forEach(val => {
								if (val.js === '监管银行') {
									this.confirmData.hasJGYH = '是';
									if (val.grxx && val.grxx.length > 0) {
										let hasDLR = false;
										val.grxx.forEach(gr => {
											if (gr.grlb == '代理人') {
												hasDLR = true;
												if (val.dwqch == this.grInfo.dwinfo.dwqch && gr.grqch == this.grInfo.grqch && gr.zjhm == this.grInfo.zjhm) {
													this.confirmData.isJGYH = '是';
												}
												this.confirmDataResItems.forEach(item => {
													console.log(1);
													if (gr.grqch == item.grqch && gr.zjhm == item.zjhm) {
														this.confirmData.sfty_JGYH = item.qlrsfty;
													}
												});
											}
										});
										if(!hasDLR){
											if(val.dwqch == this.grInfo.dwinfo.dwqch){
												this.confirmData.isJGYH = '是';
												val.grxx.push(
													{
														grlb: '代理人',
														dwlb: this.grInfo.dwinfo.dwlb,
														dwqch: this.grInfo.dwinfo.dwqch,
														grqch: this.grInfo.grqch,
														zjhm: this.grInfo.zjhm,
														zjlb: this.grInfo.zjlb,
														lxdh: this.grInfo.lxdh,
														wxno: this.grInfo.wxno,
													}
												)
											}
										}
									}
								}
							});
						}
						if (callback) {
							callback();
						}
					})
					.catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$confirm('缺少业务编号', [
					{
						text: '知道了'
					}
				]);
			}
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
		//添加开发企业 监管银行 监理企业 施工企业 开发贷款银行  按揭贷款银行
		addDwJdFn(data) {
			let returnData = data;
			//添加开发企业 监管银行 监理企业 施工企业
			let existJgyh = false,
				existJlqy = false,
				existSgqy = false,
				existJgjg = false;
			data.jd_gr.forEach(val => {
				if (val.js === '监管银行') {
					existJgyh = true;
				}
				if (val.js === '监理企业') {
					existJlqy = true;
				}
				if (val.js === '施工企业') {
					existSgqy = true;
				}
				if (val.js === '监管机构') {
					existJgjg = true;
				}
			});
			if (this.type === 'validatecode_jgyh'||(this.confirmData.isFQR === '是'&&(this.versionType.indexOf('北海')!=-1||this.versionType.indexOf('汉中')!=-1))) {
				//添加监管银行
				if (!existJgyh) {
					data.jd_gr.push({
						dwlb: '监管银行',
						js: '监管银行',
						dwqch: this.type === 'validatecode_jgyh'?this.dwinfoData.dwqch:'',
						zjlb: this.type === 'validatecode_jgyh'?this.dwinfoData.zjlb:'',
						zjhm: this.type === 'validatecode_jgyh'?this.dwinfoData.zjhm:'',
						lxdh: this.type === 'validatecode_jgyh'?this.dwinfoData.lxdh:'',
						dz: this.type === 'validatecode_jgyh'?this.dwinfoData.dz:'',
						grxx: [
							{
								grlb: '法定代表人',
								grqch: this.type === 'validatecode_jgyh'?(this.dwinfoData.fddbr?this.dwinfoData.fddbr.grqch:''):'',
								zjhm: this.type === 'validatecode_jgyh'?(this.dwinfoData.fddbr?this.dwinfoData.fddbr.zjhm:''):'',
								zjlb: this.type === 'validatecode_jgyh'?(this.dwinfoData.fddbr?this.dwinfoData.fddbr.zjlb:''):'',
								lxdh: this.type === 'validatecode_jgyh'?(this.dwinfoData.fddbr?this.dwinfoData.fddbr.lxdh:''):'',
								wxno: this.type === 'validatecode_jgyh'?(this.dwinfoData.fddbr?this.dwinfoData.fddbr.wxno:''):'',
							},
							{
								grlb: '代理人',
								dwlb: this.type === 'validatecode_jgyh'?this.grInfo.dwinfo.dwlb:'',
								dwqch: this.type === 'validatecode_jgyh'?this.grInfo.dwinfo.dwqch:'',
								grqch: this.type === 'validatecode_jgyh'?this.grInfo.grqch:'',
								zjhm: this.type === 'validatecode_jgyh'?this.grInfo.zjhm:'',
								zjlb: this.type === 'validatecode_jgyh'?this.grInfo.zjlb:'',
								lxdh: this.type === 'validatecode_jgyh'?this.grInfo.lxdh:'',
								wxno: this.type === 'validatecode_jgyh'?this.grInfo.wxno:'',
							}
						]
					});
				}
			}
			
			if (this.confirmData.isFQR === '是') {
				//添加监理企业
				if (!existJlqy) {
					data.jd_gr.push({
						dwlb: '监理企业',
						js: '监理企业',
						dwqch: '',
						zjlb: '',
						zjhm: '',
						grxx: []
					});
				}
				//添加施工企业
				if (!existSgqy) {
					data.jd_gr.push({
						dwlb: '施工企业',
						js: '施工企业',
						dwqch: '',
						zjlb: '',
						zjhm: '',
						grxx: []
					});
				}
				if(this.versionType.indexOf('济源')!=-1){
					if (!existJgjg) {
						data.jd_gr.push({
							dwlb: '监管机构',
							js: '监管机构',
							dwqch: '',
							zjlb: '',
							zjhm: '',
							grxx: []
						});
					}
				}
				
			}
			//添加法定代表人
			data.jd_gr.forEach(val => {
				if (val.js === '开发企业' || val.js === '监管银行') {
					let existFddbr = false;
					if (val.grxx && val.grxx.length > 0) {
						val.grxx.forEach(val1 => {
							if (val1.grlb === '法定代表人') {
								existFddbr = true;
							}
						});
					}
					if (!existFddbr) {
						if (!val.grxx) {
							val.grxx = [];
						}
						val.grxx.push({
							grlb: '法定代表人',
							grqch: '',
							zjhm: '',
							zjlb: '居民身份证',
							lxdh: '',
							wxno: ''
						});
					}
				}
			});
			console.log(111222,data)
			//开发贷款银行
			if(data.yd_f.kfdkyh.length==0){
				data.yd_f.kfdkyh.push({
					dwqch:'',
					dwxh:'',
					zjlb:'',
					zjhm:'',
					cjjg:'',
					qlqsrq:'',
					qljsrq:''
				})
			}
			
			//按揭贷款银行
			if(data.yd_f.ajdkyh.length==0){
				data.yd_f.ajdkyh.push({
					dwqch:'',
					dwxh:'',
					zjlb:'',
					zjhm:''
				})
			}
			
			return returnData;
		},
		//按钮判断
		btnTypeFn() {
			console.log('业务数据:', this.ywData);
			console.log('确认:',this.confirmData);
			if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
				if(false){
					if (this.confirmData.isFQR === '是'){
						this.btnType = {
							tip: '请确认以上信息,如实无误!',
							btns: [
								{
									str: `保存`,
									color: '#FF9652',
									fn: async () => {
										await this.saveDataFn(async () => {
											await this.$loading.hide();
											await this.$confirm('保存成功', [
												{
													text: '知道了',
													onPress: async () => {
														await this.init();
														this.refreshCurrentPageFn();
													}
												}
											]);
										});
									}
								},
								{
									str: `提交管理部门`,
									color: '#FF9652',
									fn: async () => {
										if(this.formValidateFn()){
											await this.$loading.show();
											await this.$api.saveData(this.ywData).then(async res1 => {
												await this.$api.submitData({hdxh: this.ywxh,ywbh: this.ywbh,yijian: '同意'}).then(async res => {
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
										}
									}
								}
							]
						};
					}
				}else {
					if (this.confirmData.isJGYH === '是' && this.type === 'validatecode_jgyh') {
						this.btnType = {
							tip: '请确认以上信息,如实无误!',
							btns: [
								{
									str: '不同意',
									color: 'error',
									fn: async () => {
										await this.$bit.router.back();
									}
								},
								{
									str: `同意`,
									color: 'primary',
									fn: async () => {
										console.log(this.ywData);
										await this.$loading.show();
										await this.$api.saveData(this.ywData).then(async res => {
											this.$api
												.ywConfirm({
													ywbh: this.ywbh,
													sfty: '同意',
													sfyd: '将登',
													qllb: '准所有权',
													grlb: ''
												})
												.then(async res1 => {
													await this.$loading.hide();
													await this.$confirm('意见提交成功', [
														{
															text: '知道了',
															onPress: async () => {
																await this.$bit.router.replace('/list_history');
															}
														}
													]);
												});
										});
									}
								}
							]
						};
					}
					if (this.confirmData.isFQR === '是') {
						if((this.versionType.indexOf('北海')!=-1||this.versionType.indexOf('汉中')!=-1)){
							this.btnType = {
								tip: '请确认以上信息,如实无误!',
								btns: [
									{
										str: `保存`,
										color: '#FF9652',
										fn: async () => {
											if(this.formValidateFn()){
												this.saveHtcol();//保存合同字段
												await this.saveDataFn(async () => {
													await this.$loading.hide();
													await this.$confirm('保存成功', [
														{
															text: '知道了',
															onPress: async () => {
																await this.init();
																this.refreshCurrentPageFn();
															}
														}
													]);
												});
											}	
										}
									},
									{
										str: `提交管理部门`,
										color: '#FF9652',
										fn: async () => {
											if(this.formValidateFn()){
												await this.$loading.show();
												await this.$api.saveData(this.ywData).then(async res1 => {
													if(this.versionType.indexOf('北海')>=0){
                                                        //北海添加校验接口
														let checkJgzh = {
															hjVersion:'北海',
															ywbh:this.ywbh,
															jgxyh:this.ywData.yd_f.jgxybh,
															jgyh:'',
															jgzh:this.ywData.yd_f.jgzjzh,
															kfqymc: '',
															kfqyzjlx:  "统一社会信用代码",
															jgyhbm:'',
															kfqyzjhm: '',
															xmxq: this.ywData.yd_f.xmmc,
															sm: '',
															bzzhh: "",
															bzzhmc: "",
															jgzjze:this.ywData.yd_f.jgzjzje ,
															zdjgzjze: "",
															yhmc: '',
														}
														this.ywData.jd_gr.forEach(item=>{
															if(item.js === '开发企业'){
																checkJgzh.kfqymc = item.dwqch
																checkJgzh.kfqyzjhm = item.zjhm
															}
															if(item.js === '监管银行'){
																checkJgzh.yhmc = item.dwqch
																checkJgzh.jgyh = item.dwqch
															}
														})
														if(this.ywdy.hddy.llywmc.indexOf('注销')==-1){
															await this.$http.post('/spfzjjg/checkJgzh',{...checkJgzh})
														}
														// await this.$http.post('/spfzjjg/getXnzzhBatch',{hjVersion:'北海',ywbh:this.ywbh,jgyh:checkJgzh.jgyh})
													}
													
													await this.$api
														.submitData({
															hdxh: this.ywxh,
															ywbh: this.ywbh,
															yijian: '同意'
														})
														.then(async res => {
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
											}	
										}
									}
								]
							};
						}else if (this.confirmData.hasJGYH != '是' || this.confirmData.sfty_JGYH != '同意') {
							this.btnType = {
								tip: '请确认以上信息,如实无误!',
								btns: [
									{
										str: `保存`,
										color: '#FF9652',
										fn: async () => {
											if(this.formValidateFn()){
												this.saveHtcol();//保存合同字段
												await this.saveDataFn(async () => {
													await this.$loading.hide();
													await this.$confirm('保存成功', [
														{
															text: '知道了',
															onPress: async () => {
																await this.init();
																this.refreshCurrentPageFn();
															}
														}
													]);
												});
											}	
										}
									},
									{
										str: `分享二维码给监管银行`,
										color: '#FF9652',
										fn: async () => {
											if(this.formValidateFn()){
												this.saveHtcol();//保存合同字段
												await this.saveDataFn(async () => {
													await this.$loading.hide();
													this.$bit.shareCodeFn(
														{
															config1: '业务名称:',
															config2: this.ywData.hd.sjywmc,
															config11: '业务编号:',
															config22: this.ywbh,
															config3: `请监管银行使用${this.$bit.setAppName('APP应用')}扫描此二维码`
														},
														'/zjjg_create',
														`ywbh=${this.ywbh}&ywxh=${this.ywxh}&type=validatecode_jgyh`
													);
												});
											}	
										}
									}
								]
							};
						} else if (this.confirmData.hasJGYH == '是' && this.confirmData.sfty_JGYH == '同意') {
							this.btnType = {
								tip: '请确认以上信息,如实无误!',
								btns: [
									{
										str: `提交管理部门`,
										color: '#FF9652',
										fn: async () => {
											await this.$loading.show();
											await this.$api.saveData(this.ywData).then(async res1 => {
												if(this.versionType.indexOf('北海')>=0){
                                                        //北海添加校验接口
														let checkJgzh = {
															hjVersion:'北海',
															ywbh:this.ywbh,
															jgxyh:this.ywData.yd_f.jgxybh,
															jgyh:'',
															jgzh:this.ywData.yd_f.jgzjzh,
															kfqymc: '',
															kfqyzjlx:  "统一社会信用代码",
															jgyhbm:'',
															kfqyzjhm: '',
															xmxq: this.ywData.yd_f.xmmc,
															sm: '',
															bzzhh: "",
															bzzhmc: "",
															jgzjze:this.ywData.yd_f.jgzjzje ,
															zdjgzjze: "",
															yhmc: '',
														}
														this.ywData.jd_gr.forEach(item=>{
															if(item.js === '开发企业'){
																checkJgzh.kfqymc = item.dwqch
																checkJgzh.kfqyzjhm = item.zjhm
															}
															if(item.js === '监管银行'){
																checkJgzh.yhmc = item.dwqch
																checkJgzh.jgyh = item.dwqch
															}
														})
														if(this.ywdy.hddy.llywmc.indexOf('注销')==-1){
															await this.$http.post('/spfzjjg/checkJgzh',{...checkJgzh})
														}
														// await this.$http.post('/spfzjjg/getXnzzhBatch',{hjVersion:'北海',ywbh:this.ywbh,jgyh:checkJgzh.jgyh})
												}
												await this.$api
													.submitData({
														hdxh: this.ywxh,
														ywbh: this.ywbh,
														yijian: '同意'
													})
													.then(async res => {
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
										}
									}
								]
							};
						}
					}
				}
				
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
			for (let j = 0, len = saveDataObj.jd_gr.length; j < len; j++) {
				console.log(saveDataObj.jd_gr[j]);
				if (!saveDataObj.jd_gr[j].dwqch || saveDataObj.jd_gr[j].dwqch == '') {
					saveDataObj.jd_gr.splice(j, 1);
					len--;
					j--;
				} else {
					if (saveDataObj.jd_gr[j].grxx) {
						for (let k = 0, len = saveDataObj.jd_gr[j].grxx.length; k < len; k++) {
							if (!saveDataObj.jd_gr[j].grxx[k] || !saveDataObj.jd_gr[j].grxx[k].grqch || !saveDataObj.jd_gr[j].grxx[k].zjhm) {
								saveDataObj.jd_gr[j].grxx.splice(k, 1);
								len--;
								k--;
							}
						}
					} else {
						saveDataObj.jd_gr[j].grxx = [];
					}
				}
			}
			console.log(saveDataObj);
			await this.$api.saveData(saveDataObj).then(async res => {
				if (callback) {
					callback();
				}
			});
		},
		async saveHtcol(){
			try {
				if(this.$refs['tab_htwh_0']){
					this.$refs['tab_htwh_0'][0].saveHtNolog()
				}
			}catch (err){
		
			}
		},
		//验证
		formValidateFn(validate){
			if(!this.$refs.form_hd_1.validate()){
				this.tab = 'tab_hd_1';
			}
			if(!this.$refs.form_xm_1.validate()){
				this.tab = 'tab_xm_1';
			}
			if(!this.$refs.tab_gr_1.validate()){
				this.tab = 'tab_gr_1';
			}
			return this.$refs.form_hd_1.validate()&&this.$refs.form_xm_1.validate()&&this.$refs.tab_gr_1.validate();
		},
		//是否可编辑
		canEditFn(zd) {
			if(this.isBlsc&&zd!='jgjg'){
				return false;
			}else if(this.ywdy.hddy.llywmc.indexOf('变更')!=-1){
				 
				if(this.versionType.indexOf('北海')>=0&&zd&&(zd=='jgzhkhh'||zd=='ajdk'||zd=='jgzjzje'||'kfdk'||'jljg'||'sgjg')){
					if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动'){
						return true;
					}else{
						return false;
					}
				}else{
					return false;
				}
              
			}else if(this.ywdy.hddy.llywmc.indexOf('注销')!=-1){
				if(zd&&zd=='zxyy'){
					if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动'){
						return true;
					}else{
						return false;
					}
				}else{
					return false;
				}
				
			}else if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
				if (this.confirmData.isFQR === '是' && this.confirmData.sfty_JGYH != '同意') {
					return true;
				} else {
					return false;
				}
			} else {
				return false;
			}
		},
		canEditYHFn() {
			if((this.versionType.indexOf('北海')!=-1||this.versionType.indexOf('汉中')!=-1)){
				return this.canEditFn();
			}else if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
				if (this.confirmData.isJGYH === '是' && this.type === 'validatecode_jgyh'&&this.ywdy.hddy.llywmc.indexOf('注销')==-1) {
					return true;
				} else {
					return false;
				}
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
			this.ywData.yd_f.sheng = data.sheng;
			this.ywData.yd_f.shi = data.shi;
			this.ywData.yd_f.qx = data.qx;
		},
		//监理企业 施工企业changeFn
		changeFn(arg, gr) {
			this.$api.getDwInfo({ dwqch: arg[1].dwqch, zjhm: arg[1].zjhm ? arg.zjhm : '' }, { errorHandle: false }).then(res=>{
				gr.dwqch = res.dwqch;
				gr.dwxh = res.dwxh;
				gr.zjlb = res.zjlb;
				gr.zjhm = res.zjhm;
				gr.lxdh = res.lxdh;
				gr.dz = res.dz;
				gr.grxx = [];
			})
			
		},
		changeFnjgyh(gr) {
			let dw = {}
			this.jgyhlist.forEach(item=>{
				if(item.dwqch == gr.dwqch){
                    dw = item
				}
			})
			this.$api.getDwInfo({ dwqch: dw.dwqch, zjhm: dw.zjhm ? dw.zjhm : '' }, { errorHandle: false }).then(res=>{
				gr.dwqch = res.dwqch;
				gr.dwxh = res.dwxh;
				gr.zjlb = res.zjlb;
				gr.zjhm = res.zjhm;
				gr.lxdh = res.lxdh;
				gr.dz = res.dz;
				gr.grxx = [];
			})
			
		},
		//监管银行选择
		//开发贷款银行
		kfdkyhChangeFn(arg,dkyh) {
			console.log(arg,dkyh)
			// dkyh.dwxh = arg[1].dwxh;
			// dkyh.zjlb = arg[1].zjlb;
			// dkyh.zjhm = arg[1].zjhm;
		},
		kfdkyhAddFn(){
			this.ywData.yd_f.kfdkyh.push({
				dwqch:'',
				dwxh:'',
				zjlb:'',
				zjhm:'',
				cjjg:'',
				qlqsrq:'',
				qljsrq:''
			})
		},
		kfdkyhDelFn(dkyh){
			dkyh.sfyx = '0';
			let delIndex = this.ywData.yd_f.kfdkyh.findIndex(val => val.sfyx && val.sfyx == '0');
			this.ywData.yd_f.kfdkyh.splice(delIndex, delIndex>-1?1:0);	
		},
		//按揭贷款银行
		ajdkyhChangeFn(arg,dkyh) {
			// dkyh.dwxh = arg[1].dwxh;
			// dkyh.zjlb = arg[1].zjlb;
			// dkyh.zjhm = arg[1].zjhm;
		},
		ajdkyhAddFn(){
			this.ywData.yd_f.ajdkyh.push({
				dwqch:'',
				dwxh:'',
				zjlb:'',
				zjhm:''
			})
		},
		ajdkyhDelFn(dkyh){
			dkyh.sfyx = '0';
			let delIndex = this.ywData.yd_f.ajdkyh.findIndex(val => val.sfyx && val.sfyx == '0');
			this.ywData.yd_f.ajdkyh.splice(delIndex, delIndex>-1?1:0);	
		},
		//幢 资金监管金额jgzjzjeChangeFn
		//执行-研发-采集到设计-所有用户-商品房资金监管v20210708-1
		//1.幢的监管资金金额 录入
		//2.项目监管资金额  自动汇总：幢的监管资金金额之和
		//3.幢监管资金账号 自动生成：项目账号-幢号（后台返回）
		//4.户监管资金额  幢按面积分摊到户
		//20210712 幢上资金汇总，不分摊到户
		//1请在幢表里增加二个字段：地上监管资金；地下监管资金。
		//2监管资金总金额=地上监管资金（界面录）*地上面积（后台测绘成果）+地下监管资金（界面录）*地下面积（后台测绘成果）。
		//3请把界面改成：31地上监管资金（录入）；32地下监管资金（录入）；33监管资金总金额（合计）。
		//地上监管资金、地下监管资金是录入的，录入什么就存什么。幢监管资金、项目监管资金四舍五入到个位数 单位：万元 。
		//20210722 地上监管资金、地下监管资金单位改为元 。
		//20210723 地上监管资金、地下监管资金 项目 幢  监管金额 单位都改为元 。
		jgzjzjeChangeFn() {
			if(this.ywData.hd.sjly == null|| this.ywData.hd.sjly == undefined){
				this.ywData.hd.sjly = ''
			}
			if(this.versionType.indexOf('济源')>=0&&this.ywData.hd.sjly&&this.ywData.hd.sjly.indexOf('第三方')>=0){
				//20240729 资金显示异常修改
				return false
			}
			let xmjgzjzje = 0;
			this.ywData.yd_f.zhlist.forEach(zh => {
				let zhdsjgzjzje = 0;
				let zhdxjgzjzje = 0;
				zhdsjgzjzje += zh.dsjgzj ? +zh.dsjgzj * (zh.dsmj ? +zh.dsmj : 0) : 0;
				zhdsjgzjzje = (Math.ceil(zhdsjgzjzje*100))/100;
				zhdxjgzjzje += zh.dxjgzj ? +zh.dxjgzj * (zh.dxmj ? +zh.dxmj : 0) : 0;
				zhdxjgzjzje = (Math.ceil(zhdxjgzjzje*100))/100;
				zh.jgzjzje = Math.round(+(zhdsjgzjzje + zhdxjgzjzje));
				xmjgzjzje += zh.jgzjzje;
				console.log(zhdsjgzjzje,zhdxjgzjzje,zh.jgzjzje,xmjgzjzje)
			});
			this.ywData.yd_f.jgzjzje = xmjgzjzje;
		},
		//20230508 北海 项目监管资金计算
		jgzjzjeChangeFn1(){
			let xmjgzjzje = 0;
			this.ywData.yd_f.zhlist.forEach(zh => {
				xmjgzjzje +=  +zh.jgzjzje;
			});
			this.ywData.yd_f.jgzjzje = xmjgzjzje;
		},

		jy_jgzijin(){
            try {
				let xmjgzjzje = 0;
				this.ywData.yd_f.zhlist.forEach(zh=>{
					zh.jgzjzje = zh.dytdmj*zh.dsjgzj*1000/1000 
					if(this.ywData.yd_f.jgzjzje==Infinity|| this.ywData.yd_f.jgzjzje==undefined||this.ywData.yd_f.jgzjzje==null){
						zh.jgzjzje = null
					}else{
						xmjgzjzje = xmjgzjzje + zh.jgzjzje
					}
					console.log(zh.jgzjzje)
				})
				this.ywData.yd_f.jgzjzje = xmjgzjzje;
				
				
				
			} catch (error) {
				
			}
		},
		//开发企业放到第一位
		qypx(){
			let qy = {}
			this.ywData.jd_gr.forEach((item,index)=>{
				if(item.dwlb=='开发企业'){
					qy = item
					this.ywData.jd_gr.splice(index,1)
					return 
				}
			})
			this.ywData.jd_gr.unshift(qy)
		},
	}
};
</script>
<style lang="scss" scoped>
@media screen and (min-width: 1264px) {
    .hanzhong{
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
.lpb-show-span{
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
.autocomplete::v-deep .v-label{
    transform: none !important;
    margin-top: 3px;
    color: #777778 !important;
	font-size: 16px;
	margin-left: 4px;

}
.autocomplete::v-deep .v-select__selections{
    margin-left: 105px;
}
.autocomplete::v-deep .v-messages__message{
    text-align: left !important;
    font-size: 12px;
}
.autocomplete::v-deep .v-chip{
    background: none !important;
} 
</style>
