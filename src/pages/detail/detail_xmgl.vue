<template>
	<div class="page-zjjg" ref="pageZjjg" v-if='!isLoad'>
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
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 开发企业 -->
			<template>
				<v-tab href="#tab_gr_1" key="tab_gr_1" title="企业">
					<span>开发企业</span>
					<span class="bit-hidden">{{ initTabFn(`tab_gr_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_gr_1" key="tab_gr_1">
					<div class="modules-div">
						<v-form lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="建设类别" :items="jslbOpts"
                                            itemText="text"
                                            itemValue="value" v-model='kaifaqiye.jslb' :disabled="!canEditFn()"></bit-select></v-col>

                                        
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="所占比例" :disabled="!canEditFn()"  suffix="%" v-model='kaifaqiye.szbl'></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业全称" disabled v-model="kaifaqiye.dwqch"></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业统一信用代码" auto-grow disabled v-model="kaifaqiye.zjhm"></bit-input></v-col>
                                      
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开发资质等级证书编号" :disabled="!canEditFn()" auto-grow v-model="kaifaqiye.zzzjhm"  ></bit-input></v-col>
                                        
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效开始日期" :disabled="!canEditFn()"  auto-grow v-model="kaifaqiye.zzsx1rq" clearable :today="false" ></bit-date></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效结束日期" :disabled="!canEditFn()" auto-grow v-model="kaifaqiye.zzsx2rq" clearable :today="false" ></bit-date></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业电话号码"  v-model="kaifaqiye.lxdh" auto-grow  disabled></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业地址"  auto-grow v-model="kaifaqiye.dz" disabled ></bit-input></v-col>
                                       
                                        
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表全称" v-model="fr.grqch" disabled></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表身份证号码" v-model="fr.zjhm"  auto-grow disabled></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表电话号码" v-model="fr.lxdh" auto-grow disabled></bit-input></v-col>
                                       
                                        
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人全称" :disabled="!canEditFn()" v-model="dlr.grqch"  auto-grow></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人身份证号码" :disabled="!canEditFn()" v-model="dlr.zjhm" auto-grow  ></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人电话号码" :disabled="!canEditFn()" v-model="dlr.lxdh" auto-grow  ></bit-input></v-col>
                                        

                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人全称" :disabled="!canEditFn()"  v-model='fzr.grqch'  ></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人身份证号码" :disabled="!canEditFn()"  v-model='fzr.zjhm'  auto-grow  ></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人电话号码" :disabled="!canEditFn()"  v-model='fzr.lxdh'  auto-grow  ></bit-input></v-col>
                                      
										</v-row>
									</v-card-text>
								</v-card>
							</div>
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
						<v-form lazy-validation>
							<div class="modules-content">
								<div class="bit-title"><bit-title title="项目"></bit-title></div>
                            <div >
                                <v-card outlined >
                                    <v-card-text class="pa-2 pb-3 pt-1">
                                        
                                        <v-row class="pa-0 ma-0">

											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="市" disabled v-model="shi"   clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="区" :disabled="!canEditFn()"  :items="shilist" itemText="dickey" itemValue="id"  v-model="data.jd_f.qx"  ></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总项目名称"  :disabled="!canEditFn()"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目编号" :disabled="!canEditFn()" v-model="data.jd_f.xmbh"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEditFn()"  v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目推广名" :disabled="!canEditFn()" v-model="data.jd_f.xmtgm"   clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划项目坐落" :disabled="!canEditFn()"   v-model="data.jd_f.xmzl" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安机关项目坐落" :disabled="!canEditFn()"   v-model="data.jd_f.xmzl1" clearable auto-grow></bit-input></v-col>
                                    
                                            
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                            <div class="bit-title"><bit-title title="项目-用地规划"></bit-title></div>
                            <div >
                                <v-card outlined >
                                    <v-card-text class="pa-2 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设用地规划许可证号码" :disabled="!canEditFn()"  v-model="data.jd_f.jsydghxkzh" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目地块数" :disabled="!canEditFn()" v-model='data.jd_f.xmdks'  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地出让合同编号" :disabled="!canEditFn()" v-model="data.jd_f.tdhtgphtbh"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地划拨文件编号" :disabled="!canEditFn()" v-model="data.jd_f.gyjsydhbjdsbh"   clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="计容总建筑面积" :disabled="!canEditFn()"  clearable auto-grow suffix="㎡"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="容积率" :disabled="!canEditFn()" v-model="data.jd_f.rjl"  clearable suffix="%" auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="楼面单价（万元/平米）" :disabled="!canEditFn()" :rules="formRules.moneyRules" suffix="万元"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="取得价格（万元）" :disabled="!canEditFn()"  v-model="data.jd_f.qdjg"  clearable auto-grow :rules="formRules.moneyRules" suffix="万元"></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                                
                                </v-card>
                            </div>
                            <div class="bit-title"><bit-title title="项目-宗地信息"></bit-title></div>
                            <div >
                                <v-card outlined >
                                    <v-card-text class="pa-2 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="国有土地使用证号码" :disabled="!canEditFn()"  v-model="data.jd_f.tdsyzh"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地不动产单元号码" :disabled="!canEditFn()" v-model="data.jd_f.zddm"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地坐落" :disabled="!canEditFn()" v-model="data.jd_f.zl"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="街道办" :disabled="!canEditFn()" v-model='data.jd_f.jdb' clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷" :disabled="!canEditFn()" v-model="data.jd_f.ljx"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区" :disabled="!canEditFn()"  v-model='data.jd_f.sq'  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="东至" :disabled="!canEditFn()" v-model="data.jd_f.dz"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="西至" :disabled="!canEditFn()" v-model="data.jd_f.xz"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="南至" :disabled="!canEditFn()" v-model="data.jd_f.nz"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="北至" :disabled="!canEditFn()" v-model="data.jd_f.bz"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权取得方式" :disabled="!canEditFn()" v-model="data.jd_f.tdsyqqdfs"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="占地面积（平米）" :disabled="!canEditFn()"  v-model="data.jd_f.zdmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地用途" :disabled="!canEditFn()"  v-model="data.jd_f.tdyt" clearable :rules="formRules.NOEmpty" auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="土地使用权起始日期" :disabled="!canEditFn()"   v-model="data.jd_f.qsrq" clearable auto-grow :today='false'></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="土地使用权结束日期" :disabled="!canEditFn()"  v-model="data.jd_f.zzrq"  clearable auto-grow :today='false'></bit-date></v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                            <div class="bit-title"><bit-title title="项目-宗地规划方案"></bit-title></div>
                            <div >
                                <v-card outlined >
                                    <v-card-text class="pa-2 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号码" :disabled="!canEditFn()"  v-model="data.jd_f.jsgcghxkzh"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划总幢数" :disabled="!canEditFn()"  v-model="data.jd_f.zzs" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划总建筑面积（平米）" :disabled="!canEditFn()"  v-model="data.jd_f.jzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"   clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（平米）" :disabled="!canEditFn()" v-model="data.jd_f.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅套内（平米）" :disabled="!canEditFn()" v-model="data.jd_f.zttlmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（套数）" :disabled="!canEditFn()"  v-model="data.jd_f.zzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（平米）" :disabled="!canEditFn()"  v-model="data.jd_f.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业套内（平米）" :disabled="!canEditFn()" v-model="data.jd_f.sytnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）" :disabled="!canEditFn()"  v-model="data.jd_f.syts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（平米）" :disabled="!canEditFn()"  v-model="data.jd_f.bgmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公套内（平米）" :disabled="!canEditFn()" v-model="data.jd_f.bgtnmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）" :disabled="!canEditFn()"  v-model="data.jd_f.bgts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（平米）" :disabled="!canEditFn()"  v-model="data.jd_f.tcwmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位套内（平米）" :disabled="!canEditFn()" v-model="data.jd_f.cwtnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（个）" :disabled="!canEditFn()"  v-model="data.jd_f.tcwts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（平米）" :disabled="!canEditFn()" v-model="data.jd_f.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他套内（平米）" :disabled="!canEditFn()" v-model="data.jd_f.qttnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）" :disabled="!canEditFn()"  v-model="data.jd_f.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>	
                            <div class="bit-title"><bit-title title="项目配套用房"></bit-title></div>
                            <div >
                                <v-card outlined>
                                    <v-card-text class="pa-2 pb-3 pt-1" >
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房（平米）" :disabled="!canEditFn()" v-model="data.jd_f.wyfwyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区用房（平米）" :disabled="!canEditFn()" v-model="data.jd_f.sqyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他配套用房（平米）" :disabled="!canEditFn()" v-model="data.jd_f.qtptmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                            <div class="bit-title"><bit-title title="项目特征"></bit-title></div>
                            <div >
                                <v-card outlined>
                                    <v-card-text class="pa-2 pb-3 pt-1" >
                                        <v-row class="pa-0 ma-0">
                                             <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="片区" :disabled="!canEditFn()"  v-model="data.jd_f.pq"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="商圈" :disabled="!canEditFn()" :items="$selectList.cqsq" itemText="dickey" itemValue="id" v-model="data.jd_f.sq" ></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海景" :disabled="!canEditFn()"   v-model="data.jd_f.hj"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="江景" :disabled="!canEditFn()" :items="$selectList.cqjj" itemText="dickey" itemValue="id"  v-model="data.jd_f.jj"  ></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="轨道交通" :disabled="!canEditFn()" :items="$selectList.cqgdjt" itemText="dickey" itemValue="id"  v-model="data.jd_f.gdjt"  ></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公园" :disabled="!canEditFn()" v-model="data.jd_f.gy"   clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="CBD" :disabled="!canEditFn()" :items="$selectList.cqcbd" itemText="dickey" itemValue="id"  v-model="data.jd_f.cbd"   ></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿地率（%）" :disabled="!canEditFn()" suffix="%" v-model="data.jd_f.ldl" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化率（%）" :disabled="!canEditFn()" suffix="%" v-model="data.jd_f.lhl" clearable></bit-input></v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海绵城市规划条件"    clearable></bit-input></v-col> -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="绿色节能等级" :disabled="!canEditFn()" :items="$selectList.lsjndj" itemText="dickey" itemValue="id"  v-model="data.jd_f.lsjndj"   clearable></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="智慧小区等级" :disabled="!canEditFn()" :items="$selectList.zhxqdj" itemText="dickey" itemValue="id"    v-model="data.jd_f.zhxqdj"  clearable></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装配式建筑比例" :disabled="!canEditFn()" suffix="%" v-model="data.jd_f.zpsjzbl"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="道路面积" :disabled="!canEditFn()" suffix="%"   clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公厕面积" :disabled="!canEditFn()" suffix="%"   clearable></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
            <!-- 幢 -->
            <template>
				<v-tab href="#tab_zhuang_1" key="tab_zhuang_1" title="幢">
					<span>幢</span>
					<span class="bit-hidden">{{ initTabFn(`tab_zhuang_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_zhuang_1" key="tab_zhuang_1">
					<div class="modules-div">
						<v-form lazy-validation>
							<div class="modules-content">
								<div class="bit-title">
									<bit-title title="幢">
										<!-- <template slot="btn">
											<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" ><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
										</template> -->
									</bit-title>
								</div>
								<div v-for="(zmx, index) in data.jd_f.zhlist" :key="'indexBcmx_' + index">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢号编制单位"  v-model="zmx.zhbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select></v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号"  disabled  v-model="zmx.lh" auto-grow clearable></bit-input></v-col>
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落编制单位"   v-model="zmx.zzlbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select></v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="zmx.zl" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="楼号" disabled  v-model="zmx.lh"  auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次申请预售的楼盘名称" :disabled="!canEditFn()"  v-model="zmx.jzwmc"   clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号" :disabled="!canEditFn()"  v-model="zmx.ghxkzh" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程施工许可证号" :disabled="!canEditFn()"  v-model="zmx.sgxkzh"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="不动产测量报告编号" :disabled="!canEditFn()" v-model="zmx.bdcclbgbh"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="测绘公司全称" :disabled="!canEditFn()"  v-model="zmx.chdwmc" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="交付样板房坐落" :disabled="!canEditFn()" v-model="zmx.jfybfzl"  clearable></bit-input></v-col>

												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否为成品住房交付" :disabled="!canEditFn()" v-model='zmx.sfcpzfjd' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否列入交房即发证范围" :disabled="!canEditFn()"  v-model="zmx.sfjfjfz" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑结构" :disabled="!canEditFn()"  v-model="zmx.jzjg1" clearable auto-grow ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地上层数" :disabled="!canEditFn()"  v-model="zmx.dscs" clearable auto-grow ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地下层数" :disabled="!canEditFn()"  v-model="zmx.dxcs" clearable auto-grow ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本幢总建筑面积（㎡）" :disabled="!canEditFn()"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="zmx.jzmj"  clearable auto-grow></bit-input></v-col>
												
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select :disabled="!canEditFn()" v-model='zmx.wylx' :items="$selectList.cqwylx"  itemText="dickey" itemValue="id" label="物业类型"  ></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="用途" v-model='zmx.jzwjbyt' :disabled="!canEditFn()"  ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否板式结构" :disabled="!canEditFn()"  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（平米）" :disabled="!canEditFn()"  v-model="zmx.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅套内（平米）" :disabled="!canEditFn()"  v-model="zmx.zztnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（套数）" :disabled="!canEditFn()" v-model="zmx.zzts" :rules="validateRules.mjRulesCanNull"  maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（平米）" :disabled="!canEditFn()"  v-model="zmx.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业套内（平米）" :disabled="!canEditFn()" v-model="zmx.sytnmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）" :disabled="!canEditFn()"  v-model="zmx.syjs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（平米）" :disabled="!canEditFn()"  v-model="zmx.bgmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公套内（平米）" :disabled="!canEditFn()"  v-model="zmx.bgtnmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）" :disabled="!canEditFn()"  v-model="zmx.bgjs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（汽车）（平米）" :disabled="!canEditFn()"  v-model="zmx.cwmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（汽车）套内（平米）"  :disabled="!canEditFn()" v-model="zmx.cwtnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（汽车）（个）" :disabled="!canEditFn()"  v-model="zmx.cwgs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（平米）" :disabled="!canEditFn()"  v-model="zmx.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他套内（平米）" :disabled="!canEditFn()"  v-model="zmx.qttnmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）" :disabled="!canEditFn()"  v-model="zmx.qtsl"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
				<template>
				<v-tab href="#tab_fj_1" key="tab_fj_1" title="业务">
					<span>附件</span>
					<span class="bit-hidden">{{ initTabFn(`tab_fj_1`) }}</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
					<div class="modules-div">
						<v-form lazy-validation>
							<div class="modules-content" v-if='zjlbData.length>0'>
								 <up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			
		</v-tabs>

	
		<!-- 按钮 -->
		<btn v-if='showbutton' ref="btn" :btnType="btnType"></btn>
	</div>
</template>

<script>
import upLoad from '@/components/uploads/zjdata';
import { nameExit } from '@/pages/apply/name';

import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';

export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	components: { btn,upLoad},
	name:'detail_xmgl',
	data() {
		return {
			nameExit,
			 validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
			formRules,
			isLoad: true,
			tabArr: [],
			jslbOpts:[
				{ text:'独建',value:'独建' },
				{ text:'联建',value:'联建' },
				{ text:'主建',value:'主建' },
				{ text:'从建',value:'从建' },
			],
			tab: '',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			btnType: {},
			ywxh: '',
			hddy: {},
			ywbh: '',
		
            data:{
                jd_f:{
					zhlist:[{}]
				},
				
			},
		   

			ywdy: null,
			selectYwxl:null,
            
			//字典值
			
           
            shilist:[],

            shi:'重庆市',
            
			//开发企业页签数据
			fr:{
				grlb: "法定代表人"
			},
			dlr:{
				grlb: "法定代理人"
			},
			fzr:{
				grlb:"项目负责人",
			},
			kaifaqiye:{},

			zjlbData:[],

			showbutton:true
	
		};
	},
	async mounted() {
		this.ywbh = this.$route.query.ywbh
		this.ywxh = this.$route.query.ywxh
		
		
	
		JSON.parse(localStorage.getItem('allXZQH')).forEach(item=>{
			if(item.dickey == '重庆市'){
			this.shilist = item.shiList[0].qxList
			}
		})
		await this.getYwdy()
		this.getfujian()
		await this.getRightHolderConfirmData()
		await this.init()
		
		this.btnTypeFn()
		
	},
	watch: {},
	methods: {
        //初始化数据
		init(){
			//先获取业务定义
			return new Promise((reslove,reject)=>{
				this.$loading.show()
				//再获取详情
				this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
					this.ifShow = true
					this.ywxh = res.ywxh;
					this.ywbh = res.ywbh;
					this.data  =  res
                  
					//开发企业页签数据处理
					let showfzr = false
					let showfr = false
					let showdlr = false
					this.data.jd_gr.forEach(item=>{
						if(item.qllb=='所有权'&&item.js=='出让方'){
							this.kaifaqiye = item
							
                            item.grxx.forEach(itemt=>{
								
								if(itemt.grlb == '法定代表人'){
									this.fr = itemt
								}
								if(itemt.grlb=='法定代理人'){
									this.dlr = itemt
								}
								if(itemt.grlb == '项目负责人'){
									showfzr = true
									this.fzr = itemt}
							})
							
							
						}
					})
					
					//判断是否存在 项目负责人 法定代理人  法定代表人
					if(!showfzr){
						this.kaifaqiye.grxx.push(this.fzr)
					}
					if(!showfr){
						this.kaifaqiye.grxx.push(this.fr)
					}
					if(!showdlr){
						this.kaifaqiye.grxx.push(this.dlr)
					}
					
				
					
					this.$loading.hide()
					reslove()
				})
			})
			
		},

		//是否可编辑
		canEditFn() {
			if (this.ywdy.hddy.hdwzh === '首活动' && this.data.hd.hdwzh === '首活动') {
				//判断是否为发起人 且发起人未同意
				if(this.showbutton){
					return true
				}else{
					return false
				}
			} else {
				this.showbutton = false
				return false;
			}
		},
        //保存数据
		 saveFn(callback){
			this.$loading.show()
		     this.$api.saveData(this.data).then(async res => {
				if(callback){
					callback()
				}else{
                   await this.init()
				}
			})
		},
		//初始化tab
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		async getRightHolderConfirmData() {
			return new Promise((resolve, reject)=>{
				this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res=>{
					res.items.forEach(item=>{
						if(item.qllb=='所有权'){
                          if(item.qlrsfty=='同意'){
							  this.showbutton = false
						  }
						  if(item.zjhm!=this.grInfo.zjhm){
                              this.showbutton = false
						  } 
						}
					})
					resolve()
				})
			})
		},
		//按钮判断
		btnTypeFn() {
			//动态设置高度
			this.btnType = {
							tip: '请确认以上信息,如实无误!',
							btns: [
								{
									str: `保存`,
									color: '#FF9652',
									fn: async () => {
										this.saveFn()
									}
								},
								{
									str: `提交管理部门`,
									color: '#FF9652',
									fn: async () => {
										this.saveFn(()=>{
                                          this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res4 => {
												await this.$message.success('提交成功!');
												this.$bit.router.replace('/index');
											})
										})
									}
								}
							]
						};
			this.isLoad = false;
			setTimeout(() => {
				let btnHeight = 0
				if(this.$refs.btn){
					 btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
				}
				this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight + 60}px)`;
				this.loadOnceFn();
			}, 0);
			
		},
		//初始化将tab标签展示一遍防止元素未渲染
		async loadOnceFn() {
			if (this.tabArr.length > 0) {
				let count = 1;
				let timer = setInterval(async () => {
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count - 1]}`;
					if (count == this.tabArr.length) {
						this.tab = `${this.tabArr[0]}`;
					}
					if (count > this.tabArr.length + 2) {
						clearInterval(timer);
						await this.$loading.hide();
					}
					this.$nextTick(() => {});
				}, 150);
			} else {
				
			}
		},
		//获取ywdy
		getYwdy(){
			return new Promise((reslove,reject)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
						this.ywdy = res;
						if (this.ywdy.ywxl.length == 0) {
							this.ywdy.ywxl.push(this.ywdy.ywdy);
						}
						this.selectYwxl = this.ywdy.ywdy.ywdyxh;
						if(this.ywdy.hddy.hdwzh=='首活动' && this.ywdy.hddy.xtmc == '一体化' ){
							
						}else{
							
						}
						reslove()
				})
			})
		},
		

		async setJdrData(){
			this.jdrData = []
			//获取将登人从getSession
				
		},

		//获取附件列表
		getfujian(){
			this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(async res => {
					this.zjlbData = res.total;
				})
		},
	}
};
</script>
<style lang="scss" scoped>
::v-deep .v-window__container{
	overflow-y: auto;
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
	overflow-y: auto;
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
::v-deep .v-list-item__action {
	display: none !important;
}
</style>
