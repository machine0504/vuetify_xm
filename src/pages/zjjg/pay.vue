<template>
	<div class="page-zjjg" ref="pageZjjg" v-if="!isLoad">
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			:class="{ vertical: $bit.deviceType == 'PC' }"
			dark
			center-active
			:centered="false"
			:vertical="$bit.deviceType == 'PC' ? true : false"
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
						<v-form lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务名称" v-model="ywData.hd.llywmc"></bit-input></v-col>
											<v-col class="pa-0 px-2" @click='enterJIndu' cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywData.ywbh"></bit-input></v-col>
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
						<v-form ref="form_hd_1" lazy-validation>
							<!-- 开发企业 -->
							<template v-for="(gr, index) in ywData.jd_gr">
								<div v-if="gr.js === '开发企业'" :key="'index1_'+index">
									<div class="bit-title"><bit-title title="开发企业"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="开发企业名称" v-model="gr.dwqch" disabled></bit-input></v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<template v-for="(dl, index1) in gr.grxx">
										<div class="modules-content mt-2" v-if="dl.grlb=='代理人'" :key="'index1_'+index1">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人全称" v-model="dl.grqch" disabled></bit-input></v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人电话" v-model="dl.lxdh" disabled></bit-input></v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
								</div>
								<!-- 监管银行 -->
								<div v-if="gr.js === '监管银行'" :key="'index2_'+index">
									<div class="bit-title"><bit-title title="监管银行"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col v-if="versionType.indexOf('济源')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监管银行名称" v-model="gr.dwqch" disabled></bit-input></v-col>
												    <v-col v-if="versionType.indexOf('济源')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监管银行名称" v-model="ywData.yd_f.jgzhkhh" disabled></bit-input></v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
									<template v-for="(dl, index2) in gr.grxx">
										<div class="modules-content mt-2" v-if="dl.grlb=='代理人'" :key="'index2_'+index2">
											<v-card outlined>
												<v-card-text class="pa-1 pb-3 pt-1">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人全称" v-model="dl.grqch" disabled></bit-input></v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人电话" v-model="dl.lxdh" disabled></bit-input></v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</div>
									</template>
								</div>
								<!-- 监理企业 -->
								<div v-if="gr.js === '监理企业'" :key="'index3_'+index">
									<div class="bit-title"><bit-title title="监理企业"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监理企业全称" v-model="gr.dwqch" disabled></bit-input></v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</div>
								<!-- 施工企业 -->
								<div v-if="gr.js === '施工企业'" :key="'index4_'+index">
									<div class="bit-title"><bit-title title="施工企业"></bit-title></div>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="施工企业全称" v-model="gr.dwqch" disabled></bit-input></v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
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
				<v-tab-item value="tab_xm_1" key="tab_xm_1" >
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<!-- 项目数据 -->
							<div class="select-title">
								<div class="select-icon"></div>
								<div class="select-text">
									项目信息
									<v-icon @click="show1=!show1" style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
								</div>
							</div>
							<div class="modules-content"  v-if="showXiangMu&&show1">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="省" disabled v-model="ywData.yd_f.sh1mc"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="市" v-model="ywData.yd_f.sh2mc" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="区县" v-model="ywData.yd_f.qxmc" disabled></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="项目名称" disabled v-model="ywData.yd_f.xmmc"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="项目坐落" disabled v-model="ywData.yd_f.xmzl"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="幢坐落" v-model="ywData.yd_f.zzl" disabled></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目监管协议编号" v-model="ywData.yd_f.jgxybh" disabled></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input auto-grow label="项目监管资金账号" v-model="ywData.yd_f.jgzjzh" disabled></bit-input>
											</v-col>
											<v-col v-if="versionType.indexOf('济源')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select
													disabled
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
                                                    <bit-select
                                                        :disabled="!canEditFn()"
                                                        label="付款幢"
                                                        :items="ywData.yd_f.zhlist"
                                                        itemText="lh"
                                                        itemValue="lh"
                                                        returnItem
                                                        noDefault
														@change='selectchangezhuang($event)'
														:rules="formRules.NOEmpty"
														v-model='showzhuang'
                                                    ></bit-select>
												</v-col>
												<template v-for="(zh, indext) in ywData.yd_f.zhlist" >
													<v-col :key="'indext1_'+indext" v-if="zh.lh==showzhuang&&versionType.indexOf('济源')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input auto-grow uppercase label="幢协议监管重点金额" v-model="jianguanzi[indext].zijin" disabled suffix="万元"></bit-input>
													</v-col>
												</template>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
							<!-- 幢数据 -->
							<template v-if="versionType.indexOf('济源')<0">
							<template v-for="(zh, indext) in ywData.yd_f.zhlist" >
								<div class="select-title" :key="'indext1_'+indext" v-if='zh.lh==showzhuang'>
									<div class="select-icon"></div>
									<div class="select-text">
										{{ zh.lh }}
										<v-icon style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
									</div>
								</div>
								<div class="modules-content mt-2" style='padding-bottom:100px' v-if='zh.lh==showzhuang' :key="'indext2_'+indext" >
									<v-card outlined>
										<v-card-text class="pa-1 pb-1 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model="zh.lh" label="幢号" disabled></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model="zh.zl" label="幢坐落" disabled></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select
                                                        :disabled="!canEditFn()"
                                                        label="资金类别"
                                                        :items="zjlbARR"
                                                        itemText="dickey"
                                                        itemValue="id"
														@change='selectchange($event,indext)'
                                                        returnItem
                                                        noDefault
														:rules="formRules.NOEmpty"
                                                        v-model='zh.zjlb'
                                                    ></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select
                                                        disabled
														v-if="zh.zjlb=='重点'"
                                                        label="付款节点"
                                                        :items="fkjdArr"
                                                        itemText="dickey"
                                                        itemValue="dicvalue"
                                                        returnItem
														:rules="formRules.NOEmpty"
                                                        noDefault
                                                        v-model='zh.fkjd'
														suffix="%"
                                                    ></bit-select>
													<bit-select
                                                        disabled
														v-else
                                                        label="付款节点"
                                                        :items="fkjdArr"
                                                        itemText="dickey"
                                                        itemValue="dicvalue"
                                                        returnItem
                                                        noDefault
                                                        v-model='zh.fkjd'
														suffix="%"
                                                    ></bit-select>
												</v-col>
                                                <v-col   class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												    <bit-input  disabled  v-model='zh.ssfkjdbl' auto-grow label="上次节点比例" suffix="%"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input v-if="zh.zjlb=='重点'"  disabled :rules="formRules.NOEmpty"  v-model='zh.fkjdbl' auto-grow label="节点比例" suffix="%"></bit-input>
												    <bit-input v-else  disabled   v-model='zh.fkjdbl' auto-grow label="节点比例" suffix="%"></bit-input>
												</v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input v-if="versionType.indexOf('北海')>=0&&zh.zjlb!='重点'" :disabled="!canEditFn()" label="付款用途" :rules="formRules.NOEmpty" auto-grow v-model='zh.fkyt'></bit-input>
                                                    <bit-select
													    v-else 
                                                        :disabled="!canEditFn()"
                                                        label="付款用途"
                                                        :items="fkytArr"
                                                        itemText="dickey"
                                                        itemValue="dicvalue"
                                                        returnItem
                                                        noDefault
														:rules="formRules.NOEmpty"
                                                        v-model='zh.fkyt'
                                                    ></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled v-model='zh.wqhtzje' auto-grow label="网签合同总金额" suffix="万元"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled v-model='zh.bqsrjy' auto-grow label="网签合同到账总金额" suffix="万元"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow uppercase label="协议确定幢监管金额" v-model="jianguanzi[indext].zijin" disabled suffix="万元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input  uppercase auto-grow label="已申请拨付总金额" v-model="zh.ybfzje" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input v-if="versionType.indexOf('北海')<0" uppercase auto-grow label="已申请拨付金额-重点" v-model="zh.zdybfje" suffix="万元" disabled></bit-input>
													<bit-input v-else uppercase auto-grow label="已申请拨付监管金额" v-model="zh.zdybfje" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input v-if="versionType.indexOf('北海')<0" uppercase auto-grow label="已申请拨付金额-非重点" v-model="zh.fzdybfje" suffix="万元" disabled></bit-input>
													<bit-input v-else uppercase auto-grow label="已申请拨付非监管金额" v-model="zh.fzdybfje" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input  uppercase auto-grow label="预售资金余额" v-model="zh.yszjye" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input v-if="versionType.indexOf('北海')<0"  uppercase auto-grow label="预售资金余额-重点" v-model="zh.zdyszjye" suffix="万元" disabled></bit-input>
													<bit-input v-else uppercase auto-grow label="预售监管资金余额" v-model="zh.zdyszjye" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input v-if="versionType.indexOf('北海')<0" uppercase auto-grow label="预售资金余额-非重点" v-model="zh.fzdyszjye" suffix="万元" disabled></bit-input>
													<bit-input v-else  uppercase auto-grow label="预售非监管资金余额" v-model="zh.fzdyszjye" disabled suffix="万元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input required uppercase auto-grow :label="versionType.indexOf('北海')<0?'本次可支付的重点监管资金额':'本次可支付的监管资金额'"  v-model="zh.zdSqzcjy" disabled suffix="万元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														v-model="zh.zdBqzcfs"
														:rules="formRules.moneyRules"
														auto-grow
														required
														uppercase
													    v-if='!canEditFn()'
														:label="versionType.indexOf('北海')<0?'本次支付的重点监管资金额':'本次支付的监管资金额'"
														disabled
														suffix="万元"
													></bit-input>
													<bit-input
														v-model="zh.zdBqzcfs"
														:rules="formRules.moneyRules"
														auto-grow
														required
														v-else
														uppercase
														@input="watchMoneyInput($event, indext)"
														:label="versionType.indexOf('北海')<0?'本次支付的重点监管资金额':'本次支付的监管资金额'"
														:disabled="zh.zjlb!='重点'"
														suffix="万元"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled required uppercase v-model="zh.zdBqzcjy" auto-grow :label="versionType.indexOf('北海')<0?'本次剩余重点监管资金额':'本次剩余监管资金额'"  suffix="万元"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input  required uppercase auto-grow :label="versionType.indexOf('北海')<0?'本次可支付的非重点监管资金额':'本次可支付的非监管资金额'" v-model="zh.fzdSqzcjy" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														:rules="formRules.moneyRules"
														v-model="zh.fzdBqzcfs"
														disabled
														required
														uppercase
														v-if='!canEditFn()'
														@input="watchfeiMoneyInput($event, indext)"
														auto-grow
														:label="versionType.indexOf('北海')<0?'本次支付的非重点监管资金额':'本次支付的非监管资金额'"
														suffix="万元"
													></bit-input>
													<bit-input
													    v-else
														:rules="formRules.moneyRules"
														v-model="zh.fzdBqzcfs"
														:disabled="zh.zjlb!='非重点'"
														required
														uppercase
														@input="watchfeiMoneyInput($event, indext)"
														auto-grow
														:label="versionType.indexOf('北海')<0?'本次支付的非重点监管资金额':'本次支付的非监管资金额'"
														suffix="万元"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input disabled required uppercase v-model="zh.fzdBqzcjy" auto-grow suffix="万元" :label="versionType.indexOf('北海')<0?'本次剩余非重点监管资金额':'本次剩余非监管资金额'" ></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input v-if="versionType.indexOf('北海')<0||zh.zjlb!='重点'" auto-grow label="收款企业全称"  v-model="zh.skdw[0].dwqch" :disabled="!canEditFn()" :rules="formRules.NOEmpty"></bit-input>
													<bit-select
													    v-else
                                                        :disabled="!canEditFn()"
                                                        label="收款企业全称"
                                                        :items="skqyxx[zh.zhdjdydm]"
                                                        itemText="dwqch"
                                                        itemValue="yhzh"
														@change="changesk(indext)"
                                                        noDefault
														:rules="formRules.NOEmpty"
														v-model="zh.skdw[0].yhzh"
                                                    ></bit-select>
												</v-col>
												<v-col v-if="versionType.indexOf('北海')>=0&&zh.zjlb!='重点'" @click="showbankdialogFn(indext)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input 
														auto-grow 
														label="收款企业开户行"
														v-model="zh.skdw[0].khh"
														readonly
														:rules="formRules.NOEmpty"
													>
												    </bit-input>
												</v-col>
												<v-col  v-else class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input 
													   v-if="versionType.indexOf('北海')>=0&&zh.zjlb=='重点'"
														auto-grow 
														label="收款企业开户行"
														v-model="zh.skdw[0].khh"
														readonly
														:rules="formRules.NOEmpty"
													>
													</bit-input>
													<bit-autocomplete
													    v-else
														:disabled="!canEditFn()"
														label="收款企业开户行"
														placeholder='请输入收款企业开户行'
														auto-grow
														v-model="zh.skdw[0].khh"
														:items="yinhang"
														itemText="dwqch"
														itemValue="dwqch"
														:listheight='150'
														></bit-autocomplete>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input readonly v-if="versionType.indexOf('北海')>=0&&zh.zjlb=='重点'" :rules="formRules.NOEmpty" :disabled="!canEditFn()" v-model="zh.skdw[0].yhzh" auto-grow label="收款企业账号"></bit-input>
												    <bit-input v-else :rules="formRules.NOEmpty" :disabled="!canEditFn()" v-model="zh.skdw[0].yhzh" auto-grow label="收款企业账号"></bit-input>
												</v-col>
												<!-- <v-card v-if="versionType.indexOf('北海')>=0&&zh.zjlb=='重点'">
													<v-orw>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input readonly disabled auto-grow label="合同编号"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input readonly  disabled auto-grow label="合同金额"></bit-input>
														</v-col>
													</v-orw>
												</v-card> -->
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</template>
						    </template>
							<template v-if="versionType.indexOf('济源')>=0">
								<template v-for="(zh, indext) in ywData.yd_f.zhlist" >
								<div class="select-title" :key="'indext1_'+indext" v-if='zh.lh==showzhuang'>
									<div class="select-icon"></div>
									<div class="select-text">
										{{ zh.lh }}
										<v-icon @click="show10=!show10" style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
									</div>
								</div>
								<div v-show="show10" class="modules-content mt-2" style='padding-bottom:100px' v-if='zh.lh==showzhuang' :key="'indext2_'+indext" >
									<v-card outlined >
										<v-card-text class="pa-1 pb-1 pt-1">
											<div class="select-title">
												<div class="select-icon"></div>
												<div class="select-text">
													业务信息<v-icon @click="show2=!show2" style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
												</div>
											</div>
											<v-row v-show="show2"  class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select :disabled="!canEditFn()" label="资金类别" required :items="zjlbARR" itemText="dickey" itemValue="id" @change='selectchange($event,indext)' returnItem noDefault :rules="formRules.NOEmpty" v-model='zh.zjlb'></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input v-if="zh.zjlb&&zh.zjlb.indexOf('调款')>=0" :disabled="!canEditFn()" label="付款用途" :rules="formRules.NOEmpty" auto-grow v-model='zh.fkyt'></bit-input>
                                                    <bit-select
													    v-else 
                                                        :disabled="!canEditFn()"
                                                        label="付款用途"
                                                        :items="fkytArr"
                                                        itemText="dickey"
                                                        itemValue="dicvalue"
                                                        returnItem
                                                        noDefault
														:rules="formRules.NOEmpty"
                                                        v-model='zh.fkyt'
                                                    ></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model="zh.bz" label="备注"   :disabled="!canEditFn()" ></bit-input></v-col>
											</v-row>
											<div v-if="zh.zjlb=='重点'" class="select-title">
												<div class="select-icon"></div>
												<div class="select-text">
													付款节点信息<v-icon @click="show3=!show3" style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
												</div>
											</div>
											<v-row v-if="zh.zjlb=='重点'&&show3" class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"> 
													<bit-select
													    :disabled="!canEditFn()"
                                                        label="付款节点"
                                                        :items="fkjdArr"
                                                        itemText="dickey"
                                                        itemValue="dicvalue"
                                                        returnItem
														required
														:rules="formRules.NOEmpty"
                                                        noDefault
														auto-grow
                                                        v-model='zh.fkjd'
                                                    ></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input  auto-grow v-model='zh.ssfkjdbl' label="上次付款节点比例"  suffix="%" disabled :rules="formRules.NOEmpty"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model='zh.fkjdbl' required label="本次付款节点比例"  suffix="%" @input="watchjidian($event, indext)" :disabled="!canEditFn()" :rules="formRules.NUMRules"></bit-input></v-col>
											</v-row>

											<div class="select-title">
												<div class="select-icon"></div>
												<div class="select-text">
													资金监管网签到账信息<v-icon @click="show4=!show4" style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
												</div>
											</div>
											<v-row v-show="show4"  class="pa-0 ma-0">
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled v-model='zh.bqsrjy' auto-grow label="网签到账总金额" suffix="万元"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled v-model='zh.wqhtzje' auto-grow label="网签合同备案总金额" suffix="万元"></bit-input></v-col>
											</v-row>

											<div class="select-title">
												<div class="select-icon"></div>
												<div class="select-text">
													监管资金拨付信息<v-icon @click="show5=!show5" style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
												</div>
											</div>
											<v-row v-show="show5"  class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input  uppercase auto-grow label="已申请拨付总金额" v-model="zh.ybfzje" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input uppercase auto-grow label="已申请拨付金额-重点" v-model="zh.zdybfje" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input uppercase auto-grow label="已申请拨付金额-非重点" v-model="zh.fzdybfje" suffix="万元" disabled></bit-input>
												</v-col>
											</v-row>

											<div class="select-title">
												<div class="select-icon"></div>
												<div class="select-text">
													网签监管资金余额信息<v-icon @click="show9=!show9" style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
												</div>
											</div>
											<v-row v-show="show9"  class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input  uppercase auto-grow label="网签监管资金总余额" v-model="zh.yszjye" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input  uppercase auto-grow label="网签监管资金余额-重点" v-model="zh.zdyszjye" suffix="万元" disabled></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input   uppercase auto-grow label="网签监管资金余额-非重点" v-model="zh.fzdyszjye" disabled suffix="万元"></bit-input>
												</v-col>
											</v-row>

											<div class="select-title">
												<div class="select-icon"></div>
												<div class="select-text">
													监管资金退款信息<v-icon @click="show8=!show8" style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
												</div>
											</div>
											<v-row v-show="show8"  class="pa-0 ma-0">
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input auto-grow uppercase label="幢协议监管重点金额" v-model="jianguanzi[indext].zijin" disabled suffix="万元"></bit-input>
												</v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model="zh.ythYbahtTkzje"  suffix="万元" label="退款总金额"  disabled :rules="formRules.NOEmpty"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model="zh.lxtYbahtTkzje" @input='watchAllMoney(indext)' required  suffix="万元" label="退款金额(老系统)"  :disabled="!canEditFn()" :rules="formRules.NOEmpty"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model="zh.ybahtTkzje"  suffix="万元" label="退款金额(一体化)"  disabled ></bit-input></v-col>
											</v-row>

											<div class="select-title">
												<div class="select-icon"></div>
												<div class="select-text">
													监管账户信息<v-icon @click="show6=!show6" style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
												</div>
											</div>
											<v-row v-show="show6"  class="pa-0 ma-0">
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model="zh.zhsjzdz"  required label="监管账户实际到账金额"  suffix="万元" :disabled="!canEditFn()" ></bit-input></v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model="zh.zhssye " label="监管账户实时余额"  disabled suffix="万元" ></bit-input></v-col>
											</v-row>

											<div class="select-title">
												<div class="select-icon"></div>
												<div class="select-text">
													本次付款信息<v-icon @click="show7=!show7" style="color:#000;font-size:17px">mdi-chevron-right</v-icon>
												</div>
											</div>
											<div v-show="show7">
												<v-row   class="pa-0 ma-0">
													<v-col v-if="zh.zjlb=='重点'||zh.zjlb=='调款-重点'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input required uppercase auto-grow :label="zh.zjlb.indexOf('调款')>=0?'本次可支付金额':'本次可支付的重点监管资金额'"  v-model="zh.zdSqzcjy" disabled suffix="万元"></bit-input>
													</v-col>
													<v-col v-if="zh.zjlb=='重点'||zh.zjlb=='调款-重点'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input
															v-model="zh.zdBqzcfs"
															:rules="formRules.moneyRules"
															auto-grow
															required
															uppercase
															v-if='!canEditFn()'
															:label="zh.zjlb.indexOf('调款')>=0?'本次支付金额':'本次支付重点金额'"
															disabled
															suffix="万元"
														></bit-input>
														<bit-input
															v-model="zh.zdBqzcfs"
															:rules="formRules.moneyRules"
															auto-grow
															required
															
															v-else
															uppercase
															@input="watchMoneyInput($event, indext)"
															:label="zh.zjlb.indexOf('调款')>=0?'本次支付金额':'本次支付重点金额'"
															suffix="万元"
														></bit-input>
													</v-col>
													<v-col v-if="zh.zjlb=='重点'||zh.zjlb=='调款-重点'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input disabled required uppercase v-model="zh.zdBqzcjy" auto-grow :label="zh.zjlb.indexOf('调款')>=0?'本次剩余金额':'本次剩余重点资金余额'"  suffix="万元"></bit-input>
													</v-col>

													<v-col v-if="zh.zjlb=='非重点'||zh.zjlb=='调款-非重点'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input  required uppercase auto-grow :label="zh.zjlb.indexOf('调款')>=0?'本次可支付金额':'本次可支付非重点金额'"  v-model="zh.fzdSqzcjy" suffix="万元" disabled></bit-input>
													</v-col>
													<v-col v-if="zh.zjlb=='非重点'||zh.zjlb=='调款-非重点'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input
															:rules="formRules.moneyRules"
															v-model="zh.fzdBqzcfs"
															disabled
															required
															uppercase
															v-if='!canEditFn()'
															@input="watchfeiMoneyInput($event, indext)"
															auto-grow
															:label="zh.zjlb.indexOf('调款')>=0?'本次支付金额':'本次支付非重点金额'"
															suffix="万元"
														></bit-input>
														<bit-input
															v-else
															:rules="formRules.moneyRules"
															v-model="zh.fzdBqzcfs"
															required
															uppercase
															@input="watchfeiMoneyInput($event, indext)"
															auto-grow
															:label="zh.zjlb.indexOf('调款')>=0?'本次支付金额':'本次支付非重点金额'"
															suffix="万元"
														></bit-input>
													</v-col>
													<v-col v-if="zh.zjlb=='非重点'||zh.zjlb=='调款-非重点'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input disabled required uppercase v-model="zh.fzdBqzcjy" auto-grow suffix="万元" 	:label="zh.zjlb.indexOf('调款')>=0?'本次剩余金额':'本次剩余非重点金余额'"  ></bit-input>
													</v-col>
												</v-row>
												<v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addskdw(zh)">
													<v-icon size="36">mdi-plus-circle</v-icon>
												</v-btn>
												<div  v-for="(item,index) in zh.skdw" :key="index+'kfqy'">
													<div style="margin-left: 20px;" class="tool-btn-div" v-if="canEditFn()">
														<v-btn title="移除" class="del-btn" depressed text color="error" @click="delskdw(zh,index)">
															<v-icon size="36">mdi-minus-circle</v-icon>
														</v-btn>
													</div>
													<v-row>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input  auto-grow label="收款企业全称"  v-model="item.dwqch" :disabled="!canEditFn()" :rules="formRules.NOEmpty"></bit-input>
														</v-col>
														<v-col   class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-autocomplete
																:disabled="!canEditFn()"
																label="收款企业开户行"
																placeholder='请输入收款企业开户行'
																auto-grow
																v-model="item.khh"
																:items="yinhang"
																itemText="dwqch"
																itemValue="dwqch"
																:listheight='150'
																></bit-autocomplete>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input  :rules="formRules.NOEmpty" :disabled="!canEditFn()" v-model="item.yhzh" auto-grow label="收款企业账号"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
															<bit-input suffix="万元"  :rules="formRules.moneyRules" :disabled="!canEditFn()" v-model="item.skje" auto-grow label="收款金额"></bit-input>
														</v-col>
													</v-row>
												</div>
											</div>
											
										</v-card-text>
									</v-card>
								</div>
							    </template>
							</template>
							
						</v-form>
						<div v-if="versionType.indexOf('北海')>=0" class="select-title-two" >
							<div class="select-icon"></div>
							<div class="select-text">
								大额支付请在法定工作日规定的受理时间内提交申请，具体信息请咨询监管银行!
							</div>
						</div>
						
					</div>
					
				</v-tab-item>
			</template>
			<!-- 附件 -->
			<template>
				<v-tab href="#tab_fj_1" key="tab_fj_1" title="附件">
					<span>附件</span>
					<span class="bit-hidden">{{ initTabFn(`tab_fj_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
					
					<div class="modules-div">
						<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动' && ywData.hd.hdwzh == '首活动'"></up-load>
					</div>
				</v-tab-item>
			</template>
		</v-tabs>
        <!-- 添加联航号选择 -->
		<bankselect :title='titleString' :showbank='showbankdialog' @bankid='khyhFn' @cancel='showbankdialog=false'></bankselect>
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
	
	</div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';

import upLoad from '@/components/uploads/zjdata';
import {http_no_response} from '@/common/http';
import bankselect from '@/pages/cq_clf/components/bankselect.vue'

import Decimal from 'decimal.js';
export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	components: { btn, upLoad,bankselect },
	data() {
		return {
			nameExit,
			formRules,
			isLoad: true,
			tabArr: [],
			tab: '',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isBeiHai: window.baseConfig.versionType.indexOf("北海") != -1,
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
			htyl:[],
			showXiangMu: true,
			showDong: [],

			LouPanBiaoHu: [
				{ zd: 'fh', text: '户号' },
				{ zd: 'zl', text: '户座落' },
				{ zd: 'jgzjzzh', text: '户监管资金账号' },
				{ zd: 'sqsrjy', text: '户上期支出结余（万元）', dw: '万元' },
				{ zd: 'bqsrfs', text: '户本期支出（万元）', dw: '万元' },
				{ zd: 'bqzcjy', text: '户本期支出结余（万元）', dw: '万元' }
			],

			isSubmit: false,

			peopleInfo: {
				kaifaqiye: {
					mc: '',
					dlr: '',
					dh: ''
				},
				yinhang: {
					mc: '',
					dlr: '',
					dh: ''
				},
				jianliqiyemc: '',
				shigongqiyemingc: ''
			},
			//资料上传列表数组
			zjlbData: [],
			//重点资金监管数组
			zdzj: [],
			//非重点资金监管数组
			fzzj: [],

			//付款节点数组
			fkjdArr: [],

			//付款用途数组
			fkytArr: [],

			//开户行数组
			yinhangarr: [],

			//判断对应幢里面选择的付款用途
			stateArr: [],

			//付款数组
			fukuanArr: [],

			//幢数组
			zhuang: null,


			testA: '请先选择付款用途',
			confirmDataResItems: [],
			confirmData:{},
			type: null,
   
            //付款资金类别数组
			zjlbARR:[{
				dickey: "重点",
                id: '重点'
			},{
				dickey: "非重点",
                id: '非重点'
			}],

			showzhuang:'',
			sfty_JGYH:'',

			jianguanzi:[],
			showbankdialog:false,
			lhhindex:0,
			titleString:'收款企业',

			skqyxx:{},

			//资金监管名录联动展示
			htsz:[],

			jgfsArr:[
				{text:'按幢',value:'azh'},
				{text:'按户',value:'ah'},
			],
			show1:true,
			show2:true,
			show3:true,
			show4:true,
			show5:true,
			show6:true,
			show7:true,
			show8:true,
			show9:true,
			show10:true,

			cacheZjlbList : []
		};
	},
	async mounted() {
		if(this.versionType.indexOf('北海')>=0){
			this.zjlbARR = [{dickey: "监管",id: '重点'},{dickey: "非监管",id: '非重点'}]
		}
		if(this.versionType.indexOf('济源')>=0){
			this.zjlbARR = [{dickey: "重点",id: '重点'},{dickey: "非重点",id: '非重点'},{dickey: "调款-重点",id: '调款-重点'},{dickey: "调款-非重点",id: '调款-非重点'}]
		}
		if (this.$route.query.ywbh) {
			this.ywbh = this.$route.query.ywbh;
			if (this.$route.query.type) {
				this.type = this.$route.query.type;
			}
			if(this.versionType.indexOf('北海')>=0){
                this.getzjjgml()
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
	watch: {},
	methods: {
		addskdw(zh){
			zh.skdw.push({
				khh:null,
				yhzh:'',
				dwqch:''
			})
		},
		delskdw(zh,index){
			zh.skdw.splice(index,1)
		},
		//获取资金监管名录
		getzjjgml(){
			this.$http.post('/getZjjgMlListByJgxyh',{ywbh:this.ywbh}).then(res=>{
				console.log(res)
				res[0].skmlList.forEach(item=>{
					if(this.skqyxx[item.zhdjdydm]){
						let add = true
						// this.skqyxx[item.zhdjdydm].forEach(dw=>{
						// 	if(dw.dwqch== item.zjmlList[0].dwqch){
						// 		add = false
						// 	}
						// })
						if(add){
							this.skqyxx[item.zhdjdydm].push({
								dwqch: item.zjmlList[0].dwqch,
								dwxh: item.zjmlList[0].dwxh,
								lhh:item.zjmlList[0].lhh,
								khh:item.zjmlList[0].khh,
								yhzh:item.zjmlList[0].yhzh,
							}) 
						}
                      
					}else{
                        this.skqyxx[item.zhdjdydm] = [
							{
								dwqch: item.zjmlList[0].dwqch,
                                dwxh: item.zjmlList[0].dwxh,
								lhh:item.zjmlList[0].lhh,
								khh:item.zjmlList[0].khh,
								yhzh:item.zjmlList[0].yhzh,
							}
						]
					}
				})
			})
		},
		enterJIndu(){
			  this.$router.push(`/process?ywxh=${this.$route.query.ywxh}&ywbh=${this.$route.query.ywbh}`)
		},
		//初始化tab
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		//改变幢的方法
		selectchangezhuang(v){
			this.ywData.yd_f.zhlist.forEach(item=>{
				if(item.lh!=v){
					this.$nextTick(()=>{
						item.zdBqzcfs = 0
						item.zdBqzcjy = parseFloat(item.zdSqzcjy) - 0
						item.fzdBqzcfs = 0
						item.fzdBqzcjy = parseFloat(item.fzdSqzcjy) - 0
					})
				}
			})
		},

		selectchange(v,index) {
			console.log(v)
			this.$nextTick(()=>{
				if(this.versionType.indexOf('济源')>=0&&v.indexOf('调款')>=0){
					if(v == '调款-重点'){
						this.ywData.yd_f.zhlist[index].fzdBqzcfs = 0
						this.ywData.yd_f.zhlist[index].zdSqzcjy  = this.ywData.yd_f.zhlist[index].zhssye
						this.$forceUpdate();
					}
					if(v == '调款-非重点'){
						this.ywData.yd_f.zhlist[index].zdBqzcfs = 0
						this.ywData.yd_f.zhlist[index].fzdSqzcjy = this.ywData.yd_f.zhlist[index].zhssye
						this.$forceUpdate();
					}
					return false

				}
  
				if(v.indexOf('非重点')>=0){
					this.ywData.yd_f.zhlist[index].zdBqzcfs = 0
					this.ywData.yd_f.zhlist[index].zdBqzcjy = parseFloat(this.ywData.yd_f.zhlist[index].zdSqzcjy) - 0
					this.$forceUpdate();
				}else{
					this.ywData.yd_f.zhlist[index].fzdBqzcfs = 0
					this.ywData.yd_f.zhlist[index].fzdBqzcjy = parseFloat(this.ywData.yd_f.zhlist[index].fzdSqzcjy) - 0 
                    this.$forceUpdate();
				} 

				if(this.ywdy.hddy.hdwzh === '首活动' &&this.versionType.indexOf('北海')>=0){
					let oldVal = this.cacheZjlbList[index];
					// 获取当前传入的值 (处理 null/undefined 情况)
					let newVal = v || '';

					// 如果新值等于旧值，说明是页面加载或保存刷新导致的触发
					// 此时直接返回，不要清空数据，也不要重置金额
					if (oldVal === newVal) {
						return false;
					}

					this.cacheZjlbList[index] = newVal;
					// 北海版本清空收款单位的逻辑
					if(this.ywdy.hddy.hdwzh === '首活动' && this.versionType.indexOf('北海')>=0){
						this.ywData.yd_f.zhlist[index].skdw = [{
							khh: null,
							yhzh: '',
							dwqch: ''
						}];
					}
				}

				
			})
		},
		//初始化
		async init() {
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.fkjdArr = JSON.parse(localStorage.getItem('tempSelectList')).fkjd;
			this.fkytArr = JSON.parse(localStorage.getItem('tempSelectList')).fkyt;

			//获取银行信息
			this.yinhang = await this.initYinhang();
			//获取付款相关信息
			await this.getDetailDataFn().then(async res1=>{
				//获取ywdy信息
				await this.getYwdyFn().then(async res2=>{
					await this.getRightHolderConfirmData().then(async res3=>{
						//获取业务输出信息
						await this.gethtpageFn(async () => {
							//获取资料上传列表
							await this.getZjlbFn().then(async res4=>{
								this.btnTypeFn();
								
							});
						});
					});
				})
			});
			
		},
		//根据ywbh获取输出信息
		async gethtpageFn(callback){
			this.$loading.show();
			this.htyl = [];
			let	dqwqlb = this.ywdy.hddy.hdczqllb;
			await this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb}).then(async res=>{
				if (res.htyl) {
					this.htyl = res.htyl ? res.htyl : [];
				}
				if (callback) {
					callback();
				}
				this.$loading.hide();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//济源监听节点比例 确定可支付金额
		watchjidian(v, index){
		
			if(this.ywData.yd_f.zhlist[index].zjlb.indexOf('调款')>=0){
				return false
			}
			if(this.ywData.hd.jgfs=='ah'){
				this.$nextTick(()=>{
					try{
						//监管资金总金额 小于 
						if(parseFloat(this.jianguanzi[index].zijin)*parseFloat(v)/100<parseFloat(this.ywData.yd_f.zhlist[index].ybahtZdzje)){
							this.ywData.yd_f.zhlist[index].zdSqzcjy =  (new Decimal(this.jianguanzi[index].zijin/100*v).sub(new Decimal(this.ywData.yd_f.zhlist[index].zdybfje)).toNumber()+'')
						}else{
							this.ywData.yd_f.zhlist[index].zdSqzcjy =  (new Decimal(this.ywData.yd_f.zhlist[index].ybahtZdzje).sub(new Decimal(this.ywData.yd_f.zhlist[index].zdybfje)).toNumber()+'') 
						}
						if(this.ywData.yd_f.zhlist[index].zdSqzcjy>this.ywData.yd_f.zhlist[index].zdyszjye){
							this.ywData.yd_f.zhlist[index].zdSqzcjy = this.ywData.yd_f.zhlist[index].zdyszjye
						}
					}catch(e){
						console.log(e)
					}
				})
			}else{
				this.$nextTick(()=>{
					try{
						if(parseFloat(this.jianguanzi[index].zijin)*parseFloat(v)/100<parseFloat(this.ywData.yd_f.zhlist[index].bqsrjy)){
							this.ywData.yd_f.zhlist[index].zdSqzcjy = (new Decimal(this.jianguanzi[index].zijin/100*v).sub(new Decimal(this.ywData.yd_f.zhlist[index].zdybfje)).toNumber()+'')
						}else{
							this.ywData.yd_f.zhlist[index].zdSqzcjy = (new Decimal(this.ywData.yd_f.zhlist[index].bqsrjy).sub(new Decimal(this.ywData.yd_f.zhlist[index].zdybfje)).toNumber()+'')
						}
						if(this.ywData.yd_f.zhlist[index].zdSqzcjy>this.ywData.yd_f.zhlist[index].zdyszjye){
							
							this.ywData.yd_f.zhlist[index].zdSqzcjy = this.ywData.yd_f.zhlist[index].zdyszjye
						}
					}catch(e){
						console.log(e)
					}
				})
			}
		},
		//监听付款重点付款金额是否超过上限制 如果付款用途无重点将值改成0
		watchMoneyInput(v, index) {
			console.log(this.zhuang)
			if(this.versionType.indexOf('济源')>=0&&(this.ywData.yd_f.zhlist[index].zhssye<v)){
				
				this.$message.error('本次申请支付金额超出监管账户实时余额!')
				this.$nextTick(()=>{
					this.ywData.yd_f.zhlist[index].zdBqzcfs = 0
				})
				return false
			}
			//console.log(this.zhuang[index])
			try {
				if(parseFloat(this.ywData.yd_f.zhlist[index].zdSqzcjy)<parseFloat(v)){
					this.$message.error('本次申请支付金额超出可支付金额上限')
				}
			} catch (error) {
				
			}
			
			this.$nextTick(() => {
				this.ywData.yd_f.zhlist[index].zdBqzcjy = (parseFloat(this.ywData.yd_f.zhlist[index].zdSqzcjy)*10000000 - parseFloat(this.ywData.yd_f.zhlist[index].zdBqzcfs)*10000000)/10000000;
				if (isNaN(this.ywData.yd_f.zhlist[index].zdBqzcjy)) {
					this.ywData.yd_f.zhlist[index].zdBqzcjy = parseFloat(this.ywData.yd_f.zhlist[index].zdSqzcjy) - 0;
				}
			});
		},
		//济源监听总金额
		watchAllMoney(index){
	
			try {
				this.$nextTick(() => {
					this.ywData.yd_f.zhlist[index].ythYbahtTkzje   = (new Decimal(this.ywData.yd_f.zhlist[index].lxtYbahtTkzje).add(new Decimal(this.ywData.yd_f.zhlist[index].ybahtTkzje))).toNumber()+''
				});
			} catch (error) {
				console.log(error)
				this.ywData.yd_f.zhlist[index].ythYbahtTkzje = 0
			}
			
		},

		//监听非重点付款金额是否超过上线 如果付款用途无非重点将值改成0
		watchfeiMoneyInput(v, index) {
			if(this.versionType.indexOf('济源')>=0&&(this.ywData.yd_f.zhlist[index].zhssye<v)){
				this.$nextTick(()=>{
					this.ywData.yd_f.zhlist[index].fzdBqzcfs = 0
				})
				this.$message.error('本次申请支付金额超出监管账户实时余额!')
				return false
			}
			if(this.ywData.yd_f.zhlist[index].fzdSqzcjy<v){
				this.$message.error('本次申请支付金额超出可支付金额上限')
			}
			this.$nextTick(() => {
				this.ywData.yd_f.zhlist[index].fzdBqzcjy = (parseFloat(this.ywData.yd_f.zhlist[index].fzdSqzcjy)*10000000 - parseFloat(this.ywData.yd_f.zhlist[index].fzdBqzcfs)*10000000)/10000000;
				if (isNaN(this.ywData.yd_f.zhlist[index].fzdBqzcjy)) {
					this.ywData.yd_f.zhlist[index].fzdBqzcjy = parseFloat(this.ywData.yd_f.zhlist[index].fzdSqzcjy) - 0;
				}
			});
		},

		//获取开户行列表
		initYinhang() {
			return this.$http.post('/v2/business/query/queryDwListInfoByDwlb', { dwlb: '银行' });
		},

		//根据ywxh获取ywdy
		getYwdyFn() {
			this.$loading.show();
			return new Promise((reslove, reject) => {
				this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					this.$loading.hide();
					reslove();
				});
			});
		},
		//是否可编辑
		canEditFn() {
			if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
				if (this.confirmData.isFQR === '是' && this.confirmData.sfty_JGYH != '同意') {
					return true;
				} else {
					return false;
				}
			} else {
				return false;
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
		//获取业务详情
		getDetailDataFn(callback) {
			return new Promise((reslove, rej) => {
				this.$http
					.get('/v2/business/queryDetailData?ywbh=' + this.ywbh)
					.then(res => {
						this.ywData = res;
						this.qypx()

						//存储资金监管类别
						this.cacheZjlbList = [];
						if (this.ywData.yd_f && this.ywData.yd_f.zhlist) {
							this.ywData.yd_f.zhlist.forEach((item, i) => {
								// 如果是空或者是undefined，存为空字符串方便比对
								this.cacheZjlbList[i] = item.zjlb || '';
							});
						}
						this.ywxh = res.ywxh;
						//将项目/个人信息取出来进行展示 防止因为缺失信息导致页面不显示或报错
						try {
							this.jianguanzi = []
							//根据支出发生的金额来判断是否为重点资金 或非重点资金
							let ismoney = '幢上付款金额全未空'
                            this.ywData.yd_f.zhlist.forEach((item,index)=>{
								this.jianguanzi.push({zijin:item.jgzjzje/10000})
								//item.jgzjzje = item.jgzjzje/10000
								if(item.skdw.length<1){
                                   item.skdw.push({
									khh:null,
									yhzh:'',
									dwqch:''
								})
								}
								if(item.zdBqzcfs!=null&item.zdBqzcfs!=0){
									item.fkyt = item.zdFkyt
								    this.showzhuang = item .lh
									ismoney = '幢上产生付款金额'
									if(item.zjlb == ''||item.zjlb == null||item.zjlb == undefined){
                                        item.zjlb = '重点'
									}
								}

								if(item.fzdBqzcfs!=null&item.fzdBqzcfs!=0){
									item.fkyt = item.fzdFkyt
									if(item.zjlb == ''||item.zjlb == null||item.zjlb == undefined){
                                        item.zjlb = '非重点'
									}
									this.showzhuang = item .lh
									ismoney = '幢上产生付款金额'
								}
                                
							})
							if(ismoney=='幢上付款金额全未空'){
								 this.showzhuang =  this.ywData.yd_f.zhlist[0].lh
							}
							if(this.versionType.indexOf('济源')>=0){
								this.ywData.yd_f.zhlist.forEach((item,index)=>{
									if(item.zjlb!=''&&item.zjlb!=null&&item.zjlb.indexOf('重点')>=0&&item.fkjdbl!=''&&item.fkjdbl!=null){
										this.watchjidian(item.fkjdbl,index)
									}
									this.watchAllMoney(index)
								})
								try {
									if(this.ywData.hd.jgfs==''||this.ywData.hd.jgfs == undefined||this.ywData.hd.jgfs == null){
										this.ywData.hd.jgfs = 'azh'
									}
								} catch (error) {
									this.ywData.hd.jgfs = 'azh'
								}
								
							}
							reslove();
						} catch (e) {
                            this.$confirm('数据获取格式失败',[{text:'知道了'}])
							console.log(e)
						}
						//济源调账金额初始化
						try {
							if(this.versionType.indexOf('济源')>=0){

							}
							this.ywData.yd_f.zhlist.forEach(zh=>{
								if(zh.zjlb== '调款-重点'){
									zh.zdSqzcjy  = zh.zhssye
									
								}
								if(zh.zjlb== '调款-非重点'){
									zh.fzdSqzcjy = zh.zhssye
								}
							})
						} catch (error) {
							
						}
						
					})
					.catch(() => {
						rej();
					});
			});
		},
		//获取同意状态  添加银行代理人
		async getRightHolderConfirmData() {
			return new Promise((resolve, reject)=>{
				if (this.ywbh) {
					this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
							this.confirmDataResItems = res.items ? res.items : [];
							if (this.ywData.jd_gr && this.ywData.jd_gr.length > 0) {
								this.ywData.jd_gr.forEach(val => {
									if(this.grInfo.dwinfo.dwlb=='开发企业'){
										this.confirmData.isFQR = '是';
									}
									if (val.js === '监管银行') {
				                        //判断代理人是否同意
										if(val.grxx&&val.grxx.length>0&&this.confirmDataResItems.length>0){
											val.grxx.forEach(item=>{
												this.confirmDataResItems.forEach(gr=>{
													if(gr.grqch == item.grqch){
														if(gr.qlrsfty == '同意'){
															console.log('aaa')
															this.sfty_JGYH = '同意'
														}
													}
												})
											})
										}
										//不需要监管银行同意 2022-03-08 修改
										// if(this.grInfo.dwinfo.dwqch==val.dwqch){
										// 	this.confirmData.isJGYH = '是';
										// 	if (val.grxx && val.grxx.length > 0) {
										// 		let isgr = false
										// 		val.grxx.forEach(gr => {
										// 			if (gr.grlb == '代理人') {
										// 				if(gr.grqch==this.grInfo.grqch){
										// 					isgr = true
										// 				}
										// 			}
										// 		});
										// 		//如果当前登录人不在grxx里面则添加
										// 		if(!isgr){
										// 			if(this.grInfo.dwinfo.dwlb=='银行'){
													
										// 			val.grxx.push({
										// 				grlb: "代理人",
										// 				grqch:this.grInfo.grqch,
										// 				js: "代理人",
										// 				lxdh:this.grInfo.lxdh,
										// 				zjlb: "居民身份证",
										// 				zjhm:this.grInfo.zjhm,
										// 			})
										// 			reject('aaaa')
													
										// 			this.$loading.show()
										// 			this.isLoad = true
										// 			this.zhuanginfotwo( ()=>{
										// 				this.init()
										// 			})
										// 		}
										// 		}
										// 	}else{
										// 		if(this.grInfo.dwinfo.dwlb=='银行'){
										// 			val.grxx = []
										// 			val.grxx.push({
										// 				grlb: "代理人",
										// 				grqch:this.grInfo.grqch,
										// 				js: "代理人",
										// 				lxdh:this.grInfo.lxdh,
										// 				zjlb: "居民身份证",
										// 				zjhm:this.grInfo.zjhm,
										// 			})
										// 			reject()
										// 			this.$loading.show()
										// 			this.isLoad = true
										// 			this.zhuanginfotwo(()=>{
										// 				this.init()
										// 			})
										// 		}
										// 	}
										// }
										
									}
								});
							}
							resolve();
						}).catch(async err => {
							await this.$loading.hide();
							reject();
						});
				} else {
					this.$confirm('缺少业务编号', [
						{
							text: '知道了'
						}
					]);
					reject();
				}
			})
		},
		ywPdfPushTrigger() {
		    let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=6400&id=52111&ywbh=${this.ywbh}&mustupload=true`
		    http_no_response.post(pdfUrl)
		},
		//视图幢转换成为逻辑幢
		zhuanginfo(callback){
		  if (this.$refs.form_hd_1.validate()) {
			let jinEYanZheng = false
			let addMoney = false
			this.ywData.yd_f.zhlist.forEach(item=>{
				
				//item.jgzjzje = item.jgzjzje*10000
				if(item.zdBqzcfs!=null&&item.zdBqzcfs!=''&&item.zdBqzcfs!=0){
					try {
						if(parseFloat(item.zdSqzcjy)<parseFloat(item.zdBqzcfs)){
							jinEYanZheng = true
						}
						item.zdFkyt = item.fkyt
					} catch (error) {
						
					}
                   
				}
				if(item.fzdBqzcfs!=null&&item.fzbqzcfs!=''&&item.fzdBqzcfs!=0){
					try {
						if(parseFloat(item.fzdSqzcjy)<parseFloat(item.fzdBqzcfs)){
							jinEYanZheng = true
						}
						item.fzdFkyt = item.fkyt
					} catch (error) {

					}
				}
			})
			if(jinEYanZheng){
				this.$confirm('本次申请支付金额超出可支付金额上限', [{ text: '知道了' ,onPress:()=>{}},]);
				this.$loading.hide()
				return false 
				
			}

			if(this.versionType.indexOf('济源')>=0){
				try {
					let a = 0 
					let submitMoney = 0
					this.ywData.yd_f.zhlist.forEach(item=>{
						if(item.zdBqzcfs!=null&&item.zdBqzcfs!=''&&item.zdBqzcfs!=0){
							submitMoney = item.zdBqzcfs
							item.skdw.forEach(dw=>{
								a = new Decimal(a).add(new Decimal(dw.skje)).toNumber()
							})
						}
						if(item.fzdBqzcfs!=null&&item.fzdBqzcfs!=''&&item.fzdBqzcfs!=0){
							submitMoney = item.fzdBqzcfs
							item.skdw.forEach(dw=>{
								a = new Decimal(a).add(new Decimal(dw.skje)).toNumber()
							})
						}
					})
					if(a == submitMoney){
						addMoney = true
					}
				} catch (error) {
					addMoney = true
				}
			
			}

			if(!addMoney&&this.versionType.indexOf('济源')>=0){
				this.$confirm('企业付款金额相加不等于本次付款金额', [{ text: '知道了' ,onPress:()=>{}},]);
				this.$loading.hide()
				return false 
			}
			
			this.$http.post('/v2/business/saveFkData', this.ywData).then(async res => {
				this.ywbh = res;
				this.$message.success('保存成功');
				await this.getDetailDataFn().then(async ()=>{
					if(callback){
						callback()
					}
			});
			
			});
		  }else{
			this.tab = 'tab_xm_1';
			this.$message.error('必填信息未填写完整，或格式错误');
		  }
          
		},

		//保存银行代理人进七大段
		zhuanginfotwo(callback){
			this.ywData.yd_f.zhlist.forEach(item=>{
				//item.jgzjzje = item.jgzjzje*10000
				if(item.zdBqzcfs!=null&&item.zdBqzcfs!=''&&item.zdBqzcfs!=0){
					item.zdFkyt = item.fkyt
				}
				if(item.fzdBqzcfs!=null&item.fzdBqzcfs!=''&&item.fzdBqzcfs!=0){
					item.fzdFkyt = item.fkyt
				}
			})
			this.$http.post('/v2/business/saveFkData', this.ywData).then(async res => {
				this.ywbh = res;
				if(callback){
						callback()
				}
			});
		},
		//获取资料上传列表
		getZjlbFn() {
			this.$loading.show();
			return new Promise((resolve, reject) => {
				this.zjlbData = [];
				this.$api
					.getZjList({ ywbh: `${this.ywbh}` })
					.then(async res => {
						this.zjlbData = res.total;
						this.$loading.hide();
						resolve();
					})
					.catch(async err => {});
			});
		},
		
		//按钮判断
		btnTypeFn() {
			console.log('确认:', this.confirmData);
			if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
				// if (this.confirmData.isJGYH === '是'&&this.sfty_JGYH!='同意') {
				// 	this.btnType = {
				// 		tip: '请确认以上信息,如实无误!',
				// 		backFn:'否',
				// 		btns: [
				// 			{
				// 				str: '不同意',
				// 				color: 'error',
				// 				fn: async () => {
				// 					await this.$bit.router.back();
				// 				}
				// 			},
				// 			{
				// 				str: `同意`,
				// 				color: 'primary',
				// 				fn: async () => {
				// 					console.log(this.ywData);
				// 					await this.$loading.show();
				// 						this.$api.ywConfirm({
				// 								ywbh: this.ywbh,
				// 								sfty: '同意',
				// 								sfyd: '将登',
				// 								qllb: '准所有权',
				// 								grlb: ''
				// 							}).then(async res1 => {
				// 								await this.$loading.hide();
				// 							    await this.$confirm('意见提交成功',[
				// 								   { 
				// 									text: '知道了',
				// 										onPress: async () => {
				// 											await this.$bit.router.replace('/list_history');
				// 										}
				// 								   }
				// 							   ])
				// 							});
				// 				}
				// 			}
				// 		]
				// 	};
				// }
				if (this.confirmData.isFQR === '是') {
					//if ( this.sfty_JGYH != '同意') {
						this.btnType = {
							backFn:'否',
							tip: '请确认以上信息,如实无误!',
							btns: [
								{
									str: `保存`,
									color: '#FF9652',
									fn: async () => {
										//保存方法
										this.zhuanginfo()
									}
								},
								{
									str: `提交管理部门`,
									color: '#FF9652',
									fn: async () => {
										if(this.isBeiHai){
											let filelist = await this.$api.getZjList({ ywbh: this.ywbh })
											let fileCheck = {
												isPass:true,
												fileName:[]
											}
											filelist.total.forEach(item=>{
												if(item.sfbc&&item.sfbc==1&&item.uploadList.length<=0){
												fileCheck.isPass = false
												fileCheck.fileName.push(item.wjmc)
												}
											})
											if(!fileCheck.isPass){
												this.$loading.hide()
														this.$confirm( `附件未上传完成，请先上传${fileCheck.fileName.toString()}`, [ {
												text: '知道了'
												} ] )
												return false
											}
										}
										// try{
										// 	await this.$http.post('/v2/business/validateCanDone',{ywxh: 18625,ywbh:this.ywbh})
										// }catch(e){
										// 	return false
										// }
										this.zhuanginfo(()=>{
											this.$loading.show()
											if(window.baseConfig.versionType.indexOf('盐城') != -1 || window.baseConfig.versionType.indexOf('北海') != -1|| window.baseConfig.versionType.indexOf('济源') != -1){
												this.ywPdfPushTrigger();
											}
                                            this.$api.submitData({ywxh:this.ywxh,ywbh: this.ywbh,yijian: '同意'}).then(res => {
												this.$message.success('提交付款成功');
												this.$loading.hide()
												this.$router.push('/index');
											}).catch(err => {
												this.$loading.hide()
											});
										})
										
									}
								}
								// {
								// 	str: `分享二维码给监管银行`,
								// 	color: '#FF9652',
								// 	fn: async () => {
								// 		this.zhuanginfo(async ()=>{
                                //             await this.$loading.hide();
								// 		    try{
								// 			    await this.$http.post('/v2/business/validateCanDone',{ywxh: 18625,ywbh:this.ywbh})
								// 			}catch(e){
								// 				return false
								// 			}
								// 			this.$bit.shareCodeFn(
								// 				{
								// 					config1: '业务名称:',
								// 					config2: this.ywData.hd.sjywmc,
								// 					config11: '业务编号:',
								// 					config22: this.ywbh,
								// 					config3: `请监管银行使用APP应用扫描此二维码`
								// 				},
								// 				'/zjjg_pay',
								// 				`ywbh=${this.ywbh}&ywxh=${this.ywxh}&type=validatecode_jgyh`
								// 			);
								// 		})
								// 	}
								// },
							]
						};
					// }
					//  else if ( this.sfty_JGYH == '同意') {
					// 	this.btnType = {
					// 		backFn:'否',
					// 		tip: '请确认以上信息,如实无误!',
					// 		btns: [
					// 			{
					// 				str: `提交管理部门`,
					// 				color: '#FF9652',
					// 				fn: async () => {
					// 				this.$loading.show()
					// 				this.$api
					// 					.submitData({
					// 						ywxh:this.ywxh,
					// 						ywbh: this.ywbh,
					// 						yijian: '同意'
					// 					})
					// 					.then(res => {
					// 						this.$message.success('提交付款成功');
					// 						this.$loading.hide()
					// 						this.$router.push('/index');
					// 					})
					// 					.catch(err => {});
					// 			}
					// 			}
					// 		]
					// 	};
					// }
				}
			}
			//动态设置高度
			this.isLoad = false;
			let timer = setTimeout(() => {
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
				this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight + 60}px)`;
				this.loadOnceFn();
			}, 0);
			this.$loading.hide();
		},
		//初始化将tab标签展示一遍防止元素未渲染
		async loadOnceFn() {
			if (this.tabArr.length > 0) {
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
					this.$nextTick(() => {});
				}, 150);
			} else {
				this.hiddenLoadFn(false);
			}
		},

		khyhFn(obj){
			console.log(obj)
			this.ywData.yd_f.zhlist[this.lhhindex].skdw[0].khh = obj.yhmc
			this.ywData.yd_f.zhlist[this.lhhindex].skdw[0].zzzjhm = obj.lhh

		},
		showbankdialogFn(index){
            this.lhhindex = index
			this.showbankdialog = true
		},
		changesk(index){
			this.skqyxx[this.ywData.yd_f.zhlist[index].zhdjdydm].forEach(item=>{
				if(item.yhzh==  this.ywData.yd_f.zhlist[index].skdw[0].yhzh){
					this.ywData.yd_f.zhlist[index].skdw[0].khh = item.khh
					this.ywData.yd_f.zhlist[index].skdw[0].zzzjhm = item.lhh
					//this.ywData.yd_f.zhlist[index].skdw[0].yhzh = item.yhzh
					this.ywData.yd_f.zhlist[index].skdw[0].dwqch = item.dwqch
				}
			})
		},
	}
};
</script>
<style lang="scss" scoped>
@media screen and (min-width: 1264px) {
    .hanzhong{
		width: calc(100% - 256px) !important;
		position: fixed !important;
		top: 0px !important;
	}
}
.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	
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
.select-title {
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	.select-text {
		font-size: 17px;
		letter-spacing: 1px;
		line-height: 44px;
		text-align: left;
		
	}
	.select-icon {
		width: 6px;
		height: 13px;
		background-color: #ffb25a;
		position: absolute;
		top: 50%;
		left: 0px;
		transform: translate(0, -50%);
	}
}
.select-title-two {
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	margin-top: -80px;
	.select-text {
		font-size: 17px;
		letter-spacing: 1px;
		line-height: 44px;
		text-align: left;
		color: red;
	}
	.select-icon {
		width: 6px;
		height: 13px;
		background-color: #ffb25a;
		position: absolute;
		top: 50%;
		left: 0px;
		transform: translate(0, -50%);
	}
}
::v-deep .v-list-item__action {
	display: none !important;
}
::v-deep .v-menu__content--fixed{
	height: 150px !important;
}
</style>
