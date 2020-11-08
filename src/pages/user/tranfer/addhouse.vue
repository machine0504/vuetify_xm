<template>
    <div class="page-add-houses  pa-4">
			<v-form ref="form" lazy-validation >
				<!-- 活动 -->
				<template>
					<div class="modules-div">
						<div class="bit-title"><bit-title title="活动"></bit-title></div>
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="理论业务名称" v-model="modulesData.hd.llywmc"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="实际业务名称" v-model="modulesData.hd.sjywmc"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
				</template >
				
				<!-- 将登人 -->
				<template>
					<div class="modules-div">
						<div class="bit-title">
							<bit-title title="将登人">
								<template slot="btn">
									<v-btn class="add-btn" depressed text color="primary" @click="addGrFn">
										<v-icon size="36">mdi-plus-circle</v-icon>
									</v-btn>
								</template>
							</bit-title>
						</div>
						<template v-if="modulesData.jd_gr.length==0">
							<div class="modules-content"></div>
						</template>
						<template v-if="modulesData.jd_gr.length>0">
							<div class="modules-content" v-for="(gr, index) in modulesData.jd_gr" :key="'index2_' + index">
								<v-card class="pt-6" outlined>
									<v-btn class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
									<v-card-text class="pa-2 pb-3">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" @change="grlbChangeFn($event,gr)" itemValue="dicKey" itemText="dicValue"></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="全称" v-model="gr.grqch"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="联系电话" v-model="gr.lxdh"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="户籍" v-model="gr.hj"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="QQ号"  v-model="gr.qqh"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="微信号"  v-model="gr.wxno"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="地址" v-model="gr.dz"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="民族" v-model="gr.mz"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="国籍" v-model="gr.gj"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="所属行业" v-model="gr.sshy"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="发证机关" v-model="gr.fzjg"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</template>
					</div>
				</template>
				
				<!-- 已登人 -->
				<template>
					<div class="modules-div">
						<div class="bit-title">
							<bit-title title="已登人">
								<template slot="btn">
									<v-btn class="add-btn" depressed text color="primary" @click="addGrFn1">
										<v-icon size="36">mdi-plus-circle</v-icon>
									</v-btn>
								</template>
							</bit-title>
						</div>
						<template v-if="modulesData.yd_gr.length==0">
							<div class="modules-content"></div>
						</template>
						<template v-if="modulesData.yd_gr.length>0">
							<div class="modules-content" v-for="(gr, index) in modulesData.yd_gr" :key="'index22_' + index">
								<v-card class="pt-6" outlined>
									<v-btn class="del-btn" depressed text color="error" @click="delGrFn1(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
									<v-card-text class="pa-2 pb-3">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts1" @change="grlbChangeFn1($event,gr)" itemValue="dicKey" itemText="dicValue"></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="全称" v-model="gr.grqch"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="联系电话" v-model="gr.lxdh"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="户籍" v-model="gr.hj"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="QQ号"  v-model="gr.qqh"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="微信号"  v-model="gr.wxno"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="地址" v-model="gr.dz"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="民族" v-model="gr.mz"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="国籍" v-model="gr.gj"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="所属行业" v-model="gr.sshy"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="发证机关" v-model="gr.fzjg"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</template>
					</div>
				</template>
				
				<!-- 将登房 -->
				<template>
					<div class="modules-div">
						<div class="bit-title"><bit-title title="将登房"></bit-title></div>
						<!-- 地 -->
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="宗地面积" v-model="modulesData.jd_f.zdmj" suffix="㎡"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="宗地用途" v-model="modulesData.jd_f.tdyt"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="宗地等级" v-model="modulesData.jd_f.tddj"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						<!-- 幢 -->
						<template v-for="(zh,index) in modulesData.jd_f.zhlist">
							<div :key="'index_zh'+index">
								<!-- 房 -->
								<div class="modules-content" v-for="(f,index) in zh.hlist" :key="'index_f'+index">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="不动产单元号" v-model="f.hdjdydm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="区县"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="路街巷" v-model="f.ljx"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="小区/院号" v-model="f.xqyh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="楼号" v-model="f.lh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="所在起始层" v-model="f.qsc"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="所在终止层" v-model="f.zhzhc"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="房号" v-model="f.fh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="房屋坐落" v-model="f.zl"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="建筑结构" v-model="f.jzjg"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="房屋性质" v-model="f.fwxz"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="规划用途" v-model="f.ghyt"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="房屋类型" v-model="f.fwlx"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="户型结构" v-model="f.fwjg"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="建筑面积" v-model="f.jzmj" suffix="㎡"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="套内建筑面积" v-model="f.tnjzmj" suffix="㎡"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="房屋总层数" v-model="f.zcs"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</template>
					</div>
				</template>
				
				<!-- 已登房 -->
				<template>
					<div class="modules-div">
						<div class="bit-title"><bit-title title="已登房"></bit-title></div>
						<!-- 地 -->
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="宗地面积" v-model="modulesData.yd_f.zdmj" suffix="㎡"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="宗地用途" v-model="modulesData.yd_f.tdyt"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="宗地等级" v-model="modulesData.yd_f.tddj"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						<!-- 幢 -->
						<template v-for="(zh,index) in modulesData.yd_f.zhlist">
							<div :key="'index_zh'+index">
								<!-- 房 -->
								<div class="modules-content" v-for="(f,index) in zh.hlist" :key="'index_f'+index">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="不动产单元号" v-model="f.hdjdydm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="区县"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="路街巷" v-model="f.ljx"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="小区/院号" v-model="f.xqyh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="楼号" v-model="f.lh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="所在起始层" v-model="f.qsc"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="所在终止层" v-model="f.zhzhc"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="房号" v-model="f.fh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="房屋坐落" v-model="f.zl"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="建筑结构" v-model="f.jzjg"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="房屋性质" v-model="f.fwxz"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="规划用途" v-model="f.ghyt"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="房屋类型" v-model="f.fwlx"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="户型结构" v-model="f.fwjg"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="建筑面积" v-model="f.jzmj" suffix="㎡"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="套内建筑面积" v-model="f.tnjzmj" suffix="㎡"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="房屋总层数" v-model="f.zcs"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</template>
					</div>
				</template>
					
				<!-- 将登权 -->
				<template>
					<div class="modules-div">
						<div class="bit-title"><bit-title title="将登权"></bit-title></div>
						<template v-if="modulesData.jd_gr.length==0"><div class="modules-content"></div></template>
						<template v-if="modulesData.jd_gr.length>0">
							<div v-for="(gr,index) in modulesData.jd_gr" :key="index">
								<!-- 抵押权 -->
								<div class="modules-content" v-if="gr.qllb=='抵押权'&&(gr.grlb=='抵押人'||gr.grlb=='抵押权人')">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利类别" value="抵押权"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利类型" :items="qllxData" v-model="modulesData.jd_ql.dyq.qllx" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利性质" :items="qlxzData" v-model="modulesData.jd_ql.dyq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="不动产单元号" v-model="modulesData.jd_ql.dyq.hdjdydm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="抵押证明证书号" v-model="gr.djywzmzsh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select auto-grow label="共有情况" v-model="modulesData.jd_ql.dyq.gyqk" :items="gyqkOpts"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同生效日期" v-model="modulesData.jd_ql.dyq.htsxrq" :max="modulesData.jd_ql.dyq.htzzrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同终止日期" v-model="modulesData.jd_ql.dyq.htzzrq" :min="modulesData.jd_ql.dyq.htsxrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利起始日期" v-model="modulesData.jd_ql.dyq.qlqsrq" :max="modulesData.jd_ql.dyq.qljsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利结束日期" v-model="modulesData.jd_ql.dyq.qljsrq" :min="modulesData.jd_ql.dyq.qlqsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="评估价格" v-model="modulesData.jd_ql.dyq.pgjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="债权数额" v-model="modulesData.jd_ql.dyq.cjjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="担保范围" v-model="modulesData.jd_ql.dyq.wqqk"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<!-- 所有权 -->
								<div class="modules-content" v-if="gr.qllb=='所有权'&&(gr.grlb=='出让方'||gr.grlb=='受让方')">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利类别" value="所有权"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利类型" :items="qllxData" v-model="modulesData.jd_ql.syq.qllx" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利性质" :items="qlxzData" v-model="modulesData.jd_ql.syq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="不动产单元号" v-model="modulesData.jd_ql.syq.hdjdydm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="产权证号" v-model="gr.djywzmzsh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select auto-grow label="共有情况" v-model="modulesData.jd_ql.syq.gyqk" :items="gyqkOpts"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同生效日期" v-model="modulesData.jd_ql.syq.htsxrq" :max="modulesData.jd_ql.syq.htzzrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同终止日期" v-model="modulesData.jd_ql.syq.htzzrq" :min="modulesData.jd_ql.syq.htsxrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利起始日期" v-model="modulesData.jd_ql.syq.qlqsrq" :max="modulesData.jd_ql.syq.qljsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利结束日期" v-model="modulesData.jd_ql.syq.qljsrq" :min="modulesData.jd_ql.syq.qlqsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="评估价格" v-model="modulesData.jd_ql.syq.pgjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="成交价格" v-model="modulesData.jd_ql.syq.cjjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="物权情况" v-model="modulesData.jd_ql.syq.wqqk"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<!-- 用益权 -->
								<div class="modules-content" v-if="gr.qllb=='用益权'&&(gr.grlb=='出租方'||gr.grlb=='承租方')">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利类别" value="用益权"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利类型" :items="qllxData" v-model="modulesData.jd_ql.yyq.qllx" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利性质" :items="qlxzData" v-model="modulesData.jd_ql.yyq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="不动产单元号" v-model="modulesData.jd_ql.yyq.hdjdydm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select auto-grow label="共有情况" v-model="modulesData.jd_ql.yyq.gyqk" :items="gyqkOpts"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同生效日期" v-model="modulesData.jd_ql.yyq.htsxrq" :max="modulesData.jd_ql.yyq.htzzrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同终止日期" v-model="modulesData.jd_ql.yyq.htzzrq" :min="modulesData.jd_ql.yyq.htsxrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利起始日期" v-model="modulesData.jd_ql.yyq.qlqsrq" :max="modulesData.jd_ql.yyq.qljsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利结束日期" v-model="modulesData.jd_ql.yyq.qljsrq" :min="modulesData.jd_ql.yyq.qlqsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="评估价格" v-model="modulesData.jd_ql.yyq.pgjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="出租价格" v-model="modulesData.jd_ql.yyq.cjjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="物权情况" v-model="modulesData.jd_ql.yyq.wqqk"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<!-- 限制权 -->
								<div class="modules-content" v-if="gr.qllb=='限制权'&&(gr.grlb=='限制方'||gr.grlb=='被限制方')">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利类别" value="限制权"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利类型" :items="qllxData" v-model="modulesData.jd_ql.xzq.qllx" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利性质" :items="qlxzData" v-model="modulesData.jd_ql.xzq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="不动产单元号" v-model="modulesData.jd_ql.xzq.hdjdydm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="查封号" v-model="gr.djywzmzsh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select auto-grow label="共有情况" v-model="modulesData.jd_ql.xzq.gyqk" :items="gyqkOpts"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同生效日期" v-model="modulesData.jd_ql.xzq.htsxrq" :max="modulesData.jd_ql.xzq.htzzrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同终止日期" v-model="modulesData.jd_ql.xzq.htzzrq" :min="modulesData.jd_ql.xzq.htsxrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利起始日期" v-model="modulesData.jd_ql.xzq.qlqsrq" :max="modulesData.jd_ql.xzq.qljsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利结束日期" v-model="modulesData.jd_ql.xzq.qljsrq" :min="modulesData.jd_ql.xzq.qlqsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="评估价格" v-model="modulesData.jd_ql.xzq.pgjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="成交价格" v-model="modulesData.jd_ql.xzq.cjjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="物权情况" v-model="modulesData.jd_ql.xzq.wqqk"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</template>
					</div>
				</template>
				
				<!-- 已登权 -->
				<template>
					<div class="modules-div">
						<div class="bit-title"><bit-title title="已登权"></bit-title></div>
						<template v-if="modulesData.yd_gr.length==0"><div class="modules-content"></div></template>
						<template v-if="modulesData.yd_gr.length>0">
							<div v-for="(gr,index) in modulesData.yd_gr" :key="index">
								<!-- 抵押权 -->
								<div class="modules-content" v-if="gr.qllb=='抵押权'&&(gr.grlb=='抵押人'||gr.grlb=='抵押权人')">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利类别" value="抵押权"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利类型" :items="qllxData" v-model="modulesData.yd_ql.dyq.qllx" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利性质" :items="qlxzData" v-model="modulesData.yd_ql.dyq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="不动产单元号" v-model="modulesData.yd_ql.dyq.hdjdydm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="抵押证明证书号" v-model="gr.djywzmzsh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select auto-grow label="共有情况" v-model="modulesData.yd_ql.dyq.gyqk" :items="gyqkOpts"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同生效日期" v-model="modulesData.yd_ql.dyq.htsxrq" :max="modulesData.yd_ql.dyq.htzzrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同终止日期" v-model="modulesData.yd_ql.dyq.htzzrq" :min="modulesData.yd_ql.dyq.htsxrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利起始日期" v-model="modulesData.yd_ql.dyq.qlqsrq" :max="modulesData.yd_ql.dyq.qljsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利结束日期" v-model="modulesData.yd_ql.dyq.qljsrq" :min="modulesData.yd_ql.dyq.qlqsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="评估价格" v-model="modulesData.yd_ql.dyq.pgjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="债权数额" v-model="modulesData.yd_ql.dyq.cjjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="担保范围" v-model="modulesData.yd_ql.dyq.wqqk"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<!-- 所有权 -->
								<div class="modules-content" v-if="gr.qllb=='所有权'&&(gr.grlb=='出让方'||gr.grlb=='受让方')">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利类别" value="所有权"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利类型" :items="qllxData" v-model="modulesData.yd_ql.syq.qllx" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利性质" :items="qlxzData" v-model="modulesData.yd_ql.syq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="不动产单元号" v-model="modulesData.yd_ql.syq.hdjdydm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="产权证号" v-model="gr.djywzmzsh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select auto-grow label="共有情况" v-model="modulesData.yd_ql.syq.gyqk" :items="gyqkOpts"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同生效日期" v-model="modulesData.yd_ql.syq.htsxrq" :max="modulesData.yd_ql.syq.htzzrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同终止日期" v-model="modulesData.yd_ql.syq.htzzrq" :min="modulesData.yd_ql.syq.htsxrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利起始日期" v-model="modulesData.yd_ql.syq.qlqsrq" :max="modulesData.yd_ql.syq.qljsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利结束日期" v-model="modulesData.yd_ql.syq.qljsrq" :min="modulesData.yd_ql.syq.qlqsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="评估价格" v-model="modulesData.yd_ql.syq.pgjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="成交价格" v-model="modulesData.yd_ql.syq.cjjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="物权情况" v-model="modulesData.yd_ql.syq.wqqk"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<!-- 用益权 -->
								<div class="modules-content" v-if="gr.qllb=='用益权'&&(gr.grlb=='出租方'||gr.grlb=='承租方')">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利类别" value="用益权"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利类型" :items="qllxData" v-model="modulesData.yd_ql.yyq.qllx" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利性质" :items="qlxzData" v-model="modulesData.yd_ql.yyq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="不动产单元号" v-model="modulesData.yd_ql.yyq.hdjdydm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select auto-grow label="共有情况" v-model="modulesData.yd_ql.yyq.gyqk" :items="gyqkOpts"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同生效日期" v-model="modulesData.yd_ql.yyq.htsxrq" :max="modulesData.yd_ql.yyq.htzzrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同终止日期" v-model="modulesData.yd_ql.yyq.htzzrq" :min="modulesData.yd_ql.yyq.htsxrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利起始日期" v-model="modulesData.yd_ql.yyq.qlqsrq" :max="modulesData.yd_ql.yyq.qljsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利结束日期" v-model="modulesData.yd_ql.yyq.qljsrq" :min="modulesData.yd_ql.yyq.qlqsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="评估价格" v-model="modulesData.yd_ql.yyq.pgjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="出租价格" v-model="modulesData.yd_ql.yyq.cjjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="物权情况" v-model="modulesData.yd_ql.yyq.wqqk"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
								<!-- 限制权 -->
								<div class="modules-content" v-if="gr.qllb=='限制权'&&(gr.grlb=='限制方'||gr.grlb=='被限制方')">
									<v-card outlined>
										<v-card-text class="pa-2 pb-3">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="权利类别" value="限制权"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利类型" :items="qllxData" v-model="modulesData.yd_ql.xzq.qllx" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="权利性质" :items="qlxzData" v-model="modulesData.yd_ql.xzq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="不动产单元号" v-model="modulesData.yd_ql.xzq.hdjdydm"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="查封号" v-model="gr.djywzmzsh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select auto-grow label="共有情况" v-model="modulesData.yd_ql.xzq.gyqk" :items="gyqkOpts"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="共有份额" v-model="gr.qlfe" suffix="%"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同生效日期" v-model="modulesData.yd_ql.xzq.htsxrq" :max="modulesData.yd_ql.xzq.htzzrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="合同终止日期" v-model="modulesData.yd_ql.xzq.htzzrq" :min="modulesData.yd_ql.xzq.htsxrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利起始日期" v-model="modulesData.yd_ql.xzq.qlqsrq" :max="modulesData.yd_ql.xzq.qljsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-date auto-grow label="权利结束日期" v-model="modulesData.yd_ql.xzq.qljsrq" :min="modulesData.yd_ql.xzq.qlqsrq"></bit-date>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="评估价格" v-model="modulesData.yd_ql.xzq.pgjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="成交价格" v-model="modulesData.yd_ql.xzq.cjjg" suffix="元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow label="物权情况" v-model="modulesData.yd_ql.xzq.wqqk"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</template>
					</div>
				</template>
				
				<!-- 水电气有线电视 -->
				<template>
					<div class="modules-div">
						<div class="bit-title">
							<bit-title title="水、电、气、有线电视户号"></bit-title>
						</div>
						<div class="modules-content">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="自来水公司名称"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="水户号"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="电户号"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="天然气公司名称"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="天然气户号"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="有线电视户号"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</div>
				</template>
				
				<!-- 按钮 -->
				<template>
					<div class="modules-div">
						<div class="btn-div">
							<v-row justify="center">
								<v-col cols="12" sm="8" md="5" lg="3">
									<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="saveFn">保存</v-btn>
								</v-col>
							</v-row>
						</div>
					</div>
				</template>
				
			</v-form>
		</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
  components:{},
	data(){
	    return{
				formRules,
				modulesData:{
					hd:{llywmc:'房屋录入',sjywmc:'房屋录入'},
					jd_gr:[],
					yd_gr:[],
					jd_f:{zhlist:[{hlist:[{}]}]},
					yd_f:{zhlist:[{hlist:[{}]}]},
					jd_ql:{
						syq:{},
						dyq:{},
						yyq:{},
						xzq:{}
					},
					yd_ql:{
						syq:{},
						dyq:{},
						yyq:{},
						xzq:{}
					}
				},
				gyqkOpts:[{text:'单独所有',value:'单独所有'},{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}],
				grlbOpts:[
					{dicKey:'受让方',dicValue:'受让方'},
					{dicKey:'抵押权人',dicValue:'抵押权人'},
					{dicKey:'承租方',dicValue:'承租方'},
					{dicKey:'限制方',dicValue:'限制方'}
				],
				grlbOpts1:[
					{dicKey:'出让方',dicValue:'出让方'},
					{dicKey:'抵押人',dicValue:'抵押人'},
					{dicKey:'出租方',dicValue:'出租方'},
					{dicKey:'被限制方',dicValue:'被限制方'}
				],
				qllxData:[],
				qlxzData:[]
	    }
	},
	mounted() {
		this.addGrFn();
		this.addGrFn1();
		let tempSelectList = JSON.parse(this.$bit.storage.getItem('tempSelectList'));
		if(tempSelectList){
			this.qllxData = tempSelectList.qllx;
			this.qlxzData = tempSelectList.qlxz;
		}
	},
	methods:{
		//人
		//添加人
		async addGrFn(){
			await this.$loading.show();
			let rObj = {
				qllb:'所有权',
				grlb:'',
				grqch:'',
				zjlb:'',
				zjhm:'',
				lxdh:'',
				hj:'',
				wxno:'',
				dz:'',
				mz:'',
				gj:'',
				sshy:'',
				fzjg:'',
				sfyx:'1'
			}
			this.modulesData.jd_gr.unshift(rObj);
			await this.$loading.hide();
		},
		async addGrFn1(){
			await this.$loading.show();
			let rObj = {
				qllb:'所有权',
				grlb:'',
				grqch:'',
				zjlb:'',
				zjhm:'',
				lxdh:'',
				hj:'',
				wxno:'',
				dz:'',
				mz:'',
				gj:'',
				sshy:'',
				fzjg:'',
				sfyx:'1'
			}
			this.modulesData.yd_gr.unshift(rObj);
			await this.$loading.hide();
		},
		//删除人
		async delGrFn(gr){
			await this.$loading.show();
			gr.sfyx = '0';
			this.modulesData.jd_gr.splice(this.modulesData.jd_gr.findIndex(val => val.sfyx&&val.sfyx==='0'), 1);
			await this.$loading.hide();
		},
		async delGrFn1(gr){
			await this.$loading.show();
			gr.sfyx = '0';
			this.modulesData.yd_gr.splice(this.modulesData.yd_gr.findIndex(val => val.sfyx&&val.sfyx==='0'), 1);
			await this.$loading.hide();
		},
		//权力改变
		async grlbChangeFn(e,gr){
			if(e=='受让方'){gr.qllb = '所有权';}
			if(e=='抵押权人'){gr.qllb = '抵押权';}
			if(e=='承租方'){gr.qllb = '用益权';}
			if(e=='限制方'){gr.qllb = '限制权';}
			gr.grlb = e;
		},
		async grlbChangeFn1(e,gr){
			if(e=='出让方'){gr.qllb = '所有权';}
			if(e=='抵押人'){gr.qllb = '抵押权';}
			if(e=='出租方'){gr.qllb = '用益权';}
			if(e=='被限制方'){gr.qllb = '限制权';}
			gr.grlb = e;
		},
		//保存
		async saveFn(){
			console.log(this.modulesData)
			await document.activeElement.blur();
			await this.$loading.show();
			if (this.$refs.form.validate()) {
				//验证数据
				let canSave = true;
				if(canSave){
					await this.$http.post('/houseInput/saveData',this.modulesData,{bitload:false}).then(async res=>{
						await this.$loading.hide();
						await this.$confirm(`添加成功!`,[{text:'知道了',onPress:async()=>{
							await this.$bit.router.back();
						}}]);
					}).catch(async err=>{
						await this.$loading.hide();
					})
				}else{
					await this.$loading.hide();
					await this.$confirm(`至少有一个受让方!`,[{text:'知道了'}]);
				}
			}else{
				await this.$loading.hide();
				await this.$bit.scrollToErr();
			}
		}
	}
	
}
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
    .add-btn{
    	min-width: initial !important;
    	padding: 0 !important;
    }
    .del-btn{
    	position: absolute;
    	right: 5px;
    	top: 2px;
    	z-index: 1;
    	min-width: initial !important;
    	padding: 0 !important;
    }
</style>
