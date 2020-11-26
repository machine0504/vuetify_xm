<template>
	<div>
		<v-card flat>
			<!-- 所有权 -->
			<template v-if="config.qllb == '所有权' && syqrOpts.length > 0">
				<div class="modules-div">
					<div v-if="!notitle" class="bit-title">
						<bit-title :title="title">
							<template slot="btn" v-if="config.hdwzh == '首活动' && editAble && canAdd">
								<v-btn title="添加" class="add-btn" depressed text color="primary" @click="addQlFn('syq')"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
							</template>
						</bit-title>
					</div>
					<div class="modules-content" v-if="qlData.syq.length == 0"></div>
					<div v-else v-for="(ql, index) in qlData.syq" :key="index">
						<div class="modules-content">
							<v-card outlined>
								<v-btn title="移除" class="del-btn" depressed text color="error" @click="delQlFn('syq', ql)" v-if="config.hdwzh == '首活动' && editAble && canDel">
									<v-icon size="36">mdi-minus-circle</v-icon>
								</v-btn>
								<v-card-text class="pa-2 pb-3">
									<!-- 限制权 -->
									<v-row class="pa-0 ma-0" v-if="config.hdczqllb == '限制权'">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.llywmc.indexOf('存量房') != -1">
												<bit-input disabled auto-grow label="权证号" v-model="ql.djywzmzshm"></bit-input>
											</template>
											<template v-if="config.llywmc.indexOf('现房') != -1 || config.llywmc.indexOf('期房') != -1">
												<bit-input disabled auto-grow label="权证号" v-model="ql.jyywzmzshm"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-input auto-grow label="权利类别" v-model="ql.qllb"></bit-input>
											</template>
											<template v-else>
												<bit-input disabled auto-grow label="权利类别" v-model="ql.qllb"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-input auto-grow label="权利类型" v-model="ql.qllx"></bit-input>
											</template>
											<template v-else>
												<bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-input auto-grow label="权利性质" v-model="ql.qlxz"></bit-input>
											</template>
											<template v-else>
												<bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="房屋代码" v-model="ql.fwdm"></bit-input></v-col>
									</v-row>
									<v-row class="pa-0 ma-0" v-else>
										<!-- hdczqllb：所有权 -->
										<template v-if="config.hdczqllb.indexOf('所有权') != -1">
											<!-- 更人 -->
											<template v-if="config.hdbgdnr.indexOf('转移') != -1">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<template v-if="config.llywmc.indexOf('存量房') != -1">
														<bit-input disabled auto-grow label="将登所有权证号" v-model="ql.djywzmzshm"></bit-input>
													</template>
													<template v-if="config.llywmc.indexOf('现房') != -1 || config.llywmc.indexOf('期房') != -1">
														<bit-input disabled auto-grow label="将登所有权证号" v-model="ql.jyywzmzshm"></bit-input>
													</template>
												</v-col>
											</template>
											<!-- 其他 -->
											<template v-else>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<template v-if="config.llywmc.indexOf('存量房') != -1">
														<bit-input disabled auto-grow label="权证号" v-model="ql.djywzmzshm"></bit-input>
													</template>
													<template v-if="config.llywmc.indexOf('现房') != -1 || config.llywmc.indexOf('期房') != -1">
														<bit-input disabled auto-grow label="权证号" v-model="ql.jyywzmzshm"></bit-input>
													</template>
												</v-col>
											</template>
										</template>
										<!-- hdczqllb：用益权 -->
										<template v-else-if="config.hdczqllb.indexOf('用益权') != -1 && config.hdbgdnr.indexOf('转移') != -1">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<template v-if="config.llywmc.indexOf('存量房') != -1">
													<bit-input disabled auto-grow label="原权证号" v-model="ql.djywzmzshm"></bit-input>
												</template>
												<template v-if="config.llywmc.indexOf('现房') != -1 || config.llywmc.indexOf('期房') != -1">
													<bit-input disabled auto-grow label="原权证号" v-model="ql.jyywzmzshm"></bit-input>
												</template>
											</v-col>
										</template>

										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-select
													required
													auto-grow
													label="全称"
													v-model="ql.zjhm"
													@change="qlrChange($event, 'syq', ql)"
													:items="syqrOpts"
													itemValue="zjhm"
													itemText="grqch"
												></bit-select>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow label="全称" v-model="ql.grqch"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-select required auto-grow label="共有情况" v-model="ql.gyqk" :items="tempSelectList.gyqk" itemValue="dicvalue" itemText="dickey"></bit-select>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow label="共有情况" v-model="ql.gyqk"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ql.gyqk == '按份共有'">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-input required auto-grow label="共有份额" v-model="ql.gyfe" suffix="%" :rules="formRules.gyfeRules"></bit-input>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow label="共有份额" v-model="ql.gyfe" suffix="%"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow date label="合同生效日期" v-model="ql.htsxrq"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow date label="土地使用起始日期" v-model="ql.qlqsrq"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow date label="土地使用结束日期" v-model="ql.qljsrq"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled uppercase auto-grow label="成交价格" v-model="ql.cjjg" suffix="元"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
				</div>
			</template>

			<!-- 抵押权 -->
			<template v-if="config.qllb == '抵押权' && dyqrOpts.length > 0">
				<div class="modules-div">
					<div v-if="!notitle" class="bit-title">
						<bit-title :title="title">
							<template slot="btn" v-if="config.hdwzh == '首活动' && editAble && canAdd">
								<v-btn title="添加" class="add-btn" depressed text color="primary" @click="addQlFn('dyq')"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
							</template>
						</bit-title>
					</div>
					<div class="modules-content" v-if="qlData.dyq.length == 0"></div>
					<div v-else v-for="(ql, index) in qlData.dyq" :key="index">
						<div class="modules-content">
							<v-card outlined>
								<v-btn title="移除" class="del-btn" depressed text color="error" @click="delQlFn('dyq', ql)" v-if="config.hdwzh == '首活动' && editAble && canDel">
									<v-icon size="36">mdi-minus-circle</v-icon>
								</v-btn>
								<v-card-text class="pa-2 pb-3">
									<v-row class="pa-0 ma-0">
										<!-- hdczqllb：抵押权 -->
										<template v-if="config.hdczqllb.indexOf('抵押权') != -1">
											<!-- 更人 并案 -->
											<template v-if="config.hdczqllb == '所有权抵押权' && config.hdbgdnr.indexOf('转移') != -1">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<template v-if="config.llywmc.indexOf('存量房') != -1">
														<bit-input disabled auto-grow label="将登抵押权号" v-model="ql.djywzmzshm"></bit-input>
													</template>
													<template v-if="config.llywmc.indexOf('现房') != -1 || config.llywmc.indexOf('期房') != -1">
														<bit-input disabled auto-grow label="将登抵押权号" v-model="ql.jyywzmzshm"></bit-input>
													</template>
												</v-col>
											</template>
											<!-- 其他 -->
											<template v-else>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<template v-if="config.llywmc.indexOf('存量房') != -1">
														<bit-input disabled auto-grow label="权证号" v-model="ql.djywzmzshm"></bit-input>
													</template>
													<template v-if="config.llywmc.indexOf('现房') != -1 || config.llywmc.indexOf('期房') != -1">
														<bit-input disabled auto-grow label="权证号" v-model="ql.jyywzmzshm"></bit-input>
													</template>
												</v-col>
											</template>
										</template>

										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-select
													required
													auto-grow
													label="全称"
													v-model="ql.zjhm"
													@change="qlrChange($event, 'dyq', ql)"
													:items="dyqrOpts"
													itemValue="zjhm"
													itemText="grqch"
												></bit-select>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow label="全称" v-model="ql.grqch"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-select
													required
													auto-grow
													label="贷款类别"
													v-model="ql.dklb"
													:items="[{ text: '商业贷款', value: '商业贷款' }, { text: '公积金贷款', value: '公积金贷款' }]"
												></bit-select>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow label="贷款类别" v-model="ql.dklb"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-date required auto-grow date label="合同生效日期" v-model="ql.htsxrq" :max="ql.htzzrq" :rules="formRules.NOEmpty"></bit-date>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow date label="合同生效日期" v-model="ql.htsxrq"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-date required auto-grow date label="合同终止日期" v-model="ql.htzzrq" :min="ql.htsxrq" :rules="formRules.NOEmpty"></bit-date>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow date label="合同终止日期" v-model="ql.htzzrq"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-date required auto-grow date label="权利起始日期" v-model="ql.qlqsrq" :max="ql.qljsrq" :rules="formRules.NOEmpty"></bit-date>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow date label="权利起始日期" v-model="ql.qlqsrq"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-date required auto-grow date label="权利结束日期" v-model="ql.qljsrq" :min="ql.qlqsrq" :rules="formRules.NOEmpty"></bit-date>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow date label="权利结束日期" v-model="ql.qljsrq"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-input required auto-grow uppercase label="被担保债权数额" v-model="ql.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow uppercase label="被担保债权数额" v-model="ql.cjjg" suffix="元"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-input required uppercase auto-grow label="抵押物价值" v-model="ql.pgjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow uppercase label="抵押物价值" v-model="ql.pgjg" suffix="元"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-input auto-grow label="担保范围" v-model="ql.wqqk"></bit-input>
											</template>
											<template v-else>
												<bit-input disabled auto-grow label="担保范围" v-model="ql.wqqk"></bit-input>
											</template>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
				</div>
			</template>

			<!-- 用益权 -->
			<template v-if="config.qllb == '用益权' && yyqrOpts.length > 0">
				<div class="modules-div">
					<div v-if="!notitle" class="bit-title">
						<bit-title :title="title">
							<template slot="btn" v-if="config.hdwzh == '首活动' && editAble && canAdd">
								<!-- <v-btn title="添加" class="add-btn" depressed text color="primary" @click="addQlFn('yyq')"><v-icon size="36">mdi-plus-circle</v-icon></v-btn> -->
							</template>
						</bit-title>
					</div>
					<div class="modules-content" v-if="qlData.yyq.length == 0"></div>
					<div v-else v-for="(ql, index) in qlData.yyq" :key="index">
						<div class="modules-content">
							<v-card outlined>
								<!-- <v-btn title="移除" class="del-btn" depressed text color="error" @click="delQlFn('yyq', ql)" v-if="config.hdwzh == '首活动' && editAble && canDel">
									<v-icon size="36">mdi-minus-circle</v-icon>
								</v-btn> -->
								<v-card-text class="pa-2 pb-3">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.llywmc.indexOf('存量房') != -1">
												<bit-input disabled auto-grow label="权证号" v-model="ql.djywzmzshm"></bit-input>
											</template>
											<template v-if="config.llywmc.indexOf('现房') != -1 || config.llywmc.indexOf('期房') != -1">
												<bit-input disabled auto-grow label="权证号" v-model="ql.jyywzmzshm"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-select
													required
													auto-grow
													label="全称"
													v-model="ql.zjhm"
													@change="qlrChange($event, 'yyq', ql)"
													:items="yyqrOpts"
													itemValue="zjhm"
													itemText="grqch"
												></bit-select>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow label="全称" v-model="ql.grqch"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-date disabled required auto-grow date label="合同生效日期" v-model="ql.htsxrq" :max="ql.htzzrq" :rules="formRules.NOEmpty"></bit-date>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow date label="合同生效日期" v-model="ql.htsxrq"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-date disabled required auto-grow date label="权利起始日期" v-model="ql.qlqsrq" :max="ql.qljsrq" :rules="formRules.NOEmpty"></bit-date>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow date label="权利起始日期" v-model="ql.qlqsrq"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-date  disabled required auto-grow date label="权利结束日期" v-model="ql.qljsrq" :min="ql.qlqsrq" :rules="formRules.NOEmpty"></bit-date>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow date label="权利结束日期" v-model="ql.qljsrq"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-input disabled required auto-grow uppercase label="出租价格" v-model="ql.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow label="出租价格" v-model="ql.cjjg" suffix="元"></bit-input>
											</template>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
				</div>
			</template>

			<!-- 限制权 -->
			<template v-if="config.qllb == '限制权' && xzqrOpts.length > 0">
				<div class="modules-div">
					<div v-if="!notitle" class="bit-title">
						<bit-title :title="title">
							<template slot="btn" v-if="config.hdwzh == '首活动' && editAble && canAdd">
								<v-btn title="添加" class="add-btn" depressed text color="primary" @click="addQlFn('xzq')"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
							</template>
						</bit-title>
					</div>
					<div class="modules-content" v-if="qlData.xzq.length == 0"></div>
					<div v-else v-for="(ql, index) in qlData.xzq" :key="index">
						<div class="modules-content">
							<v-card outlined>
								<v-btn title="移除" class="del-btn" depressed text color="error" @click="delQlFn('xzq', ql)" v-if="config.hdwzh == '首活动' && editAble && canDel">
									<v-icon size="36">mdi-minus-circle</v-icon>
								</v-btn>
								<v-card-text class="pa-2 pb-3">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.llywmc.indexOf('存量房') != -1">
												<bit-input disabled auto-grow label="权证号" v-model="ql.djywzmzshm"></bit-input>
											</template>
											<template v-if="config.llywmc.indexOf('现房') != -1 || config.llywmc.indexOf('期房') != -1">
												<bit-input disabled auto-grow label="权证号" v-model="ql.jyywzmzshm"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-select
													required
													auto-grow
													label="全称"
													v-model="ql.zjhm"
													@change="qlrChange($event, 'xzq', ql)"
													:items="xzqrOpts"
													itemValue="zjhm"
													itemText="grqch"
												></bit-select>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow label="全称" v-model="ql.grqch"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-date required auto-grow date label="权利起始日期" v-model="ql.qlqsrq" :max="ql.qljsrq" :rules="formRules.NOEmpty"></bit-date>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow date label="权利起始日期" v-model="ql.qlqsrq"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-date required auto-grow date label="权利结束日期" v-model="ql.qljsrq" :min="ql.qlqsrq" :rules="formRules.NOEmpty"></bit-date>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow date label="权利结束日期" v-model="ql.qljsrq"></bit-input>
											</template>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<template v-if="config.hdwzh == '首活动' && editAble">
												<bit-input required auto-grow label="物权情况" v-model="ql.wqqk" :rules="formRules.NOEmpty"></bit-input>
											</template>
											<template v-else>
												<bit-input disabled required auto-grow label="物权情况" v-model="ql.wqqk"></bit-input>
											</template>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
				</div>
			</template>
		</v-card>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'jd-ql',
	props: {
		config: {
			type: Object,
			default: () => {
				return {};
			}
		},
		data: {
			type: Object,
			default: () => {
				return {
					syq: [],
					dyq: [],
					yyq: [],
					xzq: []
				};
			}
		},
		qlDefaultData: {
			type: Object,
			default: () => {
				return {
					syq: {},
					dyq: {},
					yyq: {},
					xzq: {}
				};
			}
		},
		title: {
			type: String,
			default: ''
		},
		grData: {
			type: Array,
			default: () => {
				return [];
			}
		},
		watchhd: {
			type: Object,
			default: () => {
				return {};
			}
		},
		editAble: {
			type: Boolean,
			default: true
		},
		notitle: {
			type: Boolean,
			default: false
		},
		canAdd: {
			type: Boolean,
			default: true
		},
		canDel: {
			type: Boolean,
			default: true
		}
	},
	data() {
		return {
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			formRules,
			qlData: {},
			syqrOpts: [],
			dyqrOpts: [],
			yyqrOpts: [],
			xzqrOpts: []
		};
	},
	async created() {
		if (JSON.stringify(this.config) == '{}') {
			this.$confirm('config错误!');
			return false;
		}
		this.qlData = this.data;
		if (this.config.qllb == '所有权') {
			this.syqrOpts = this.grData.filter(item => {
				if (item.qllb == '所有权' && item.grlb == '受让方') {
					return item;
				}
			});
			this.syqrOpts.forEach(val => {
				let syqrExist = false;
				this.qlData.syq.forEach(val1 => {
					if (val.zjhm == val1.zjhm && val.grqch == val1.grqch) {
						syqrExist = true;
					}
				});
				if (!syqrExist) {
					this.addQlFn('syq', false);
				}
			});
		} else if (this.config.qllb == '抵押权') {
			this.dyqrOpts = this.grData.filter(item => {
				if (item.qllb == '抵押权' && item.grlb == '抵押权人') {
					return item;
				}
			});
			this.dyqrOpts.forEach(val => {
				let dyqrExist = false;
				this.qlData.dyq.forEach(val1 => {
					if (val.zjhm == val1.zjhm && val.grqch == val1.grqch) {
						dyqrExist = true;
					}
				});
				if (!dyqrExist) {
					this.addQlFn('dyq', false);
				}
			});
		} else if (this.config.qllb == '用益权') {
			this.yyqrOpts = this.grData.filter(item => {
				if (item.qllb == '用益权' && item.grlb == '承租方') {
					return item;
				}
			});
			this.yyqrOpts.forEach(val => {
				let yyqrExist = false;
				this.qlData.yyq.forEach(val1 => {
					if (val.zjhm == val1.zjhm && val.grqch == val1.grqch) {
						yyqrExist = true;
					}
				});
				if (!yyqrExist) {
					this.addQlFn('yyq', false);
				}
			});
		} else if (this.config.qllb == '限制权') {
			this.xzqrOpts = this.grData.filter(item => {
				if (item.qllb == '限制权' && item.grlb == '被限制方') {
					return item;
				}
			});
			this.xzqrOpts.forEach(val => {
				let xzqrExist = false;
				this.qlData.xzq.forEach(val1 => {
					if (val.zjhm == val1.zjhm && val.grqch == val1.grqch) {
						xzqrExist = true;
					}
				});
				if (!xzqrExist) {
					this.addQlFn('xzq', false);
				}
			});
		}
		//初始赋值
		if (JSON.stringify(this.watchhd) !== '{}') {
			this.qlDefaultData.syq.cjjg = this.watchhd.jd_cjjg;
			this.qlDefaultData.syq.htsxrq = this.watchhd.jd_htsxrq;
		}
	},
	watch: {
		data(nVal, oVal) {
			this.qlData = nVal;
		},
		grData: {
			deep: true,
			handler(nVal, oVal) {
				this.grData = nVal;
				if (this.config.qllb == '所有权') {
					this.syqrOpts = this.grData.filter(item => {
						if (item.qllb == '所有权' && item.grlb == '受让方' && item.zjhm) {
							return item;
						}
					});
					if (this.syqrOpts.length == 0) {
						this.qlData.syq = [];
					} else {
						let lsData = [];
						this.qlData.syq.forEach(val => {
							let syqrExist = false;
							this.syqrOpts.forEach(val1 => {
								if (val.zjhm == val1.zjhm && val.grqch == val1.grqch) {
									lsData.push(val);
								}
							});
						});
						this.qlData.syq = lsData;
					}
				} else if (this.config.qllb == '抵押权') {
					this.dyqrOpts = this.grData.filter(item => {
						if (item.qllb == '抵押权' && item.grlb == '抵押权人' && item.zjhm) {
							return item;
						}
					});
					if (this.dyqrOpts.length == 0) {
						this.qlData.dyq = [];
					} else {
						let lsData = [];
						this.qlData.dyq.forEach(val => {
							let dyqrExist = false;
							this.dyqrOpts.forEach(val1 => {
								if (val.zjhm == val1.zjhm && val.grqch == val1.grqch) {
									lsData.push(val);
								}
							});
						});
						this.qlData.dyq = lsData;
					}
				} else if (this.config.qllb == '用益权') {
					this.yyqrOpts = this.grData.filter(item => {
						if (item.qllb == '用益权' && item.grlb == '承租方' && item.zjhm) {
							return item;
						}
					});
					if (this.yyqrOpts.length == 0) {
						this.qlData.yyq = [];
					} else {
						let lsData = [];
						this.qlData.yyq.forEach(val => {
							let yyqrExist = false;
							this.yyqrOpts.forEach(val1 => {
								if (val.zjhm == val1.zjhm && val.grqch == val1.grqch) {
									lsData.push(val);
								}
							});
						});
						this.qlData.yyq = lsData;
					}
				} else if (this.config.qllb == '限制权') {
					this.xzqrOpts = this.grData.filter(item => {
						if (item.qllb == '限制权' && item.grlb == '被限制方' && item.zjhm) {
							return item;
						}
					});
					if (this.xzqrOpts.length == 0) {
						this.qlData.xzq = [];
					} else {
						let lsData = [];
						this.qlData.xzq.forEach(val => {
							let xzqrExist = false;
							this.xzqrOpts.forEach(val1 => {
								if (val.zjhm == val1.zjhm && val.grqch == val1.grqch) {
									lsData.push(val);
								}
							});
						});
						this.qlData.xzq = lsData;
					}
				}
			}
		},
		watchhd: {
			deep: true,
			handler(nVal, oVal) {
				if (JSON.stringify(nVal) !== '{}') {
					this.qlDefaultData.syq.cjjg = this.watchhd.jd_cjjg;
					this.qlDefaultData.syq.htsxrq = this.watchhd.jd_htsxrq;
					this.qlData.syq.forEach(val => {
						val.cjjg = nVal.jd_cjjg;
						val.htsxrq = nVal.jd_htsxrq;
					});
				}
			}
		}
	},
	methods: {
		//添加权利
		addQlFn(type, isTip) {
			if (isTip == void 0) {
				isTip = true;
			}
			if (type == 'syq') {
				let canAddSyq = false;
				this.syqrOpts.forEach(val => {
					if (val.grqch && val.zjhm && val.zjlb && val.grlb == '受让方') {
						canAddSyq = true;
					}
				});
				if (canAddSyq) {
					this.qlData.syq.unshift({
						fwdm: this.qlDefaultData.syq.fwdm,
						djdydm: this.qlDefaultData.syq.djdydm,
						cjjg: this.qlDefaultData.syq.cjjg,
						htsxrq: this.qlDefaultData.syq.htsxrq,
						htzzrq: this.qlDefaultData.syq.htzzrq,
						qlqsrq: this.qlDefaultData.syq.qlqsrq,
						qljsrq: this.qlDefaultData.syq.qljsrq,
						djywzmzshm: this.qlDefaultData.syq.djywzmzshm,
						qllx: this.qlDefaultData.syq.qllx,
						qlxz: this.qlDefaultData.syq.qlxz
					});
				} else {
					if (isTip) {
						this.$message.warning('请先完善权利人信息!');
					}
				}
			} else if (type == 'dyq') {
				let canAddDyq = false;
				this.dyqrOpts.forEach(val => {
					if (val.grqch && val.zjhm && val.zjlb && val.grlb == '抵押权人') {
						canAddDyq = true;
					}
				});
				if (canAddDyq) {
					this.qlData.dyq.unshift({
						qllx: this.qlDefaultData.dyq.qllx,
						qlxz: this.qlDefaultData.dyq.qlxz
					});
				} else {
					if (isTip) {
						this.$message.warning('请先完善权利人信息!');
					}
				}
			} else if (type == 'yyq') {
				let canAddYyq = false;
				this.yyqrOpts.forEach(val => {
					if (val.grqch && val.zjhm && val.zjlb && val.grlb == '承租方') {
						canAddYyq = true;
					}
				});
				if (canAddYyq) {
					console.log('添加用益权:',this.qlDefaultData)
					this.qlData.yyq.unshift({
						cjjg: this.qlDefaultData.yyq.cjjg,
						htsxrq: this.qlDefaultData.yyq.htsxrq,
						htzzrq: this.qlDefaultData.yyq.htzzrq,
						qlqsrq: this.qlDefaultData.yyq.qlqsrq,
						qljsrq: this.qlDefaultData.yyq.qljsrq,
						djywzmzshm: this.qlDefaultData.yyq.djywzmzshm
					});
				} else {
					if (isTip) {
						this.$message.warning('请先完善权利人信息!');
					}
				}
			} else if (type == 'xzq') {
				let canAddXzq = false;
				this.xzqrOpts.forEach(val => {
					if (val.grqch && val.zjhm && val.zjlb && val.grlb == '被限制方') {
						canAddXzq = true;
					}
				});
				if (canAddXzq) {
					this.qlData.xzq.unshift({});
				} else {
					if (isTip) {
						this.$message.warning('请先完善权利人信息!');
					}
				}
			}
		},
		//删除权利
		delQlFn(type, ql) {
			if (type == 'syq') {
				ql.sfyx = '0';
				this.qlData.syq.splice(this.qlData.syq.findIndex(val => val.sfyx && val.sfyx === '0'), 1);
			} else if (type == 'dyq') {
				ql.sfyx = '0';
				this.qlData.dyq.splice(this.qlData.dyq.findIndex(val => val.sfyx && val.sfyx === '0'), 1);
			} else if (type == 'yyq') {
				ql.sfyx = '0';
				this.qlData.yyq.splice(this.qlData.yyq.findIndex(val => val.sfyx && val.sfyx === '0'), 1);
			}
		},
		//qlrChange
		qlrChange(e, type, ql) {
			if (type == 'syq') {
				this.syqrOpts.forEach(val => {
					if (val.zjhm == e) {
						ql.grqch = val.grqch;
						ql.zjhm = val.zjhm;
						ql.zjlb = val.zjlb;
						ql.lxdh = val.lxdh;
						ql.grxh = val.grxh ? val.grxh : '';
					}
				});
			} else if (type == 'dyq') {
				this.dyqrOpts.forEach(val => {
					if (val.zjhm == e) {
						ql.grqch = val.grqch;
						ql.zjhm = val.zjhm;
						ql.zjlb = val.zjlb;
						ql.lxdh = val.lxdh;
						ql.grxh = val.grxh ? val.grxh : '';
					}
				});
			} else if (type == 'yyq') {
				this.yyqrOpts.forEach(val => {
					if (val.zjhm == e) {
						ql.grqch = val.grqch;
						ql.zjhm = val.zjhm;
						ql.zjlb = val.zjlb;
						ql.lxdh = val.lxdh;
						ql.grxh = val.grxh ? val.grxh : '';
					}
				});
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
	margin-right: 4px;
}
.del-btn {
	position: absolute;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
