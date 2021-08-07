<template>
	<div class="page-zjjg" ref="pageZjjg" >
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
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务名称"></bit-input></v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" ></bit-input></v-col> -->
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
                                            itemValue="value" v-model='data.jslb'></bit-select></v-col>

                                        
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="所占比例"  suffix="%" v-model='kaifaqiye.szbl'></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业全称" disabled v-model="kaifaqiye.dwqch"></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业统一信用代码" auto-grow disabled v-model="kaifaqiye.zjhm"></bit-input></v-col>
                                      
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开发资质等级证书编号" auto-grow v-model="kaifaqiye.zzzjhm"  ></bit-input></v-col>
                                        
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效开始日期"  auto-grow v-model="kaifaqiye.zzsx1rq" clearable :today="false" ></bit-date></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效结束日期"  auto-grow v-model="kaifaqiye.zzsx2rq" clearable :today="false" ></bit-date></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业电话号码" v-model="kaifaqiye.lxdh" auto-grow  disabled></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业地址" auto-grow v-model="kaifaqiye.dz" disabled ></bit-input></v-col>
                                       
                                        
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表全称" v-model="fr.grqch" disabled></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表身份证号码" v-model="fr.zjhm"  auto-grow disabled></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表电话号码" v-model="fr.lxdh" auto-grow disabled></bit-input></v-col>
                                       
                                        
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人全称" v-model="dlr.grqch"  auto-grow></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人身份证号码" v-model="dlr.zjhm" auto-grow  ></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人电话号码" v-model="dlr.lxdh" auto-grow  ></bit-input></v-col>
                                        

                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人全称"  v-model='fzr.grqch'  ></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人身份证号码"  v-model='fzr.zjhm'  auto-grow  ></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人电话号码"  v-model='fzr.lxdh'  auto-grow  ></bit-input></v-col>
                                      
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
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="区"   :items="shilist" itemText="dickey" itemValue="id"  v-model="data.jd_f.qx"  ></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总项目名称"    clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目编号" v-model="data.jd_f.xmbh"  clearable auto-grow></bit-input></v-col>
										
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称"   v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目推广名" v-model="data.jd_f.xmtgm"   clearable auto-grow></bit-input></v-col>
										
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划项目坐落"   v-model="data.jd_f.xmzl" clearable auto-grow></bit-input></v-col>
											
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安机关项目坐落"   v-model="data.jd_f.xmzl1" clearable auto-grow></bit-input></v-col>
                                    
                                            
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                            <div class="bit-title"><bit-title title="项目-用地规划"></bit-title></div>
                            <div >
                                <v-card outlined >
                                    <v-card-text class="pa-2 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设用地规划许可证号码"  v-model="data.jd_f.jsydghxkzh" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目地块数" v-model='data.jd_f.xmdks'  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地出让合同编号" v-model="data.jd_f.tdhtgphtbh"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地划拨文件编号" v-model="data.jd_f.gyjsydhbjdsbh"   clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="计容总建筑面积"   clearable auto-grow suffix="㎡"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="容积率" v-model="data.jd_f.rjl"  clearable suffix="%" auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="楼面单价（万元/平米）"  :rules="formRules.moneyRules" suffix="万元"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="取得价格（万元）" v-model="data.jd_f.qdjg"  clearable auto-grow :rules="formRules.moneyRules" suffix="万元"></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                                
                                </v-card>
                            </div>
                            <div class="bit-title"><bit-title title="项目-宗地信息"></bit-title></div>
                            <div >
                                <v-card outlined >
                                    <v-card-text class="pa-2 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="国有土地使用证号码"   v-model="data.jd_f.tdsyzh"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地不动产单元号码" v-model="data.jd_f.zddm"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地坐落" v-model="data.jd_f.zl"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="街道办"  v-model='data.jd_f.jdb' clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷" v-model="data.jd_f.ljx"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区"  v-model='data.jd_f.sq'  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="东至" v-model="data.jd_f.dz"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="西至" v-model="data.jd_f.xz"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="南至" v-model="data.jd_f.nz"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="北至" v-model="data.jd_f.bz"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权取得方式" v-model="data.jd_f.tdsyqqdfs"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="占地面积（平米）"   v-model="data.jd_f.zdmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地用途"  v-model="data.jd_f.tdyt" clearable :rules="formRules.NOEmpty" auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="土地使用权起始日期"   v-model="data.jd_f.qsrq" clearable auto-grow :today='false'></bit-date></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="土地使用权结束日期"  v-model="data.jd_f.zzrq"  clearable auto-grow :today='false'></bit-date></v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                            <div class="bit-title"><bit-title title="项目-宗地规划方案"></bit-title></div>
                            <div >
                                <v-card outlined >
                                    <v-card-text class="pa-2 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号码"  v-model="data.jd_f.jsgcghxkzh"  clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划总幢数"  v-model="data.jd_f.zzs" clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划总建筑面积（平米）"  v-model="data.jd_f.jzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"   clearable auto-grow></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（平米）" v-model="data.jd_f.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅套内（平米）" v-model="data.jd_f.zttlmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（套数）"  v-model="data.jd_f.zzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（平米）"  v-model="data.jd_f.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业套内（平米）"  v-model="data.jd_f.sytnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）"  v-model="data.jd_f.syts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（平米）"  v-model="data.jd_f.bgmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公套内（平米）"  v-model="data.jd_f.bgtnmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）"  v-model="data.jd_f.bgts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（平米）"  v-model="data.jd_f.tcwmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位套内（平米）" v-model="data.jd_f.cwtnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（个）"  v-model="data.jd_f.tcwts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（平米）"  v-model="data.jd_f.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他套内（平米）"  v-model="data.jd_f.qttnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）"  v-model="data.jd_f.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>	
                            <div class="bit-title"><bit-title title="项目配套用房"></bit-title></div>
                            <div >
                                <v-card outlined>
                                    <v-card-text class="pa-2 pb-3 pt-1" >
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房（平米）" v-model="data.jd_f.wyfwyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区用房（平米）" v-model="data.jd_f.sqyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他配套用房（平米）" v-model="data.jd_f.qtptmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                            <div class="bit-title"><bit-title title="项目特征"></bit-title></div>
                            <div >
                                <v-card outlined>
                                    <v-card-text class="pa-2 pb-3 pt-1" >
                                        <v-row class="pa-0 ma-0">
                                             <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="片区"  v-model="data.jd_f.pq"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="商圈" :items="cqsq" itemText="dickey" itemValue="id" v-model="data.jd_f.sq" ></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海景"   v-model="data.jd_f.hj"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="江景" :items="cqjj" itemText="dickey" itemValue="id"  v-model="data.jd_f.jj"  ></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="轨道交通" :items="cqgdjt" itemText="dickey" itemValue="id"  v-model="data.jd_f.gdjt"  ></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公园" v-model="data.jd_f.gy"   clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="CBD" :items="cqcbd" itemText="dickey" itemValue="id"  v-model="data.jd_f.cbd"   ></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿地率（%）" suffix="%" v-model="data.jd_f.ldl" clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化率（%）" suffix="%" v-model="data.jd_f.lhl" clearable></bit-input></v-col>
											<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海绵城市规划条件"    clearable></bit-input></v-col> -->
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="绿色节能等级" :items="lsjndj" itemText="dickey" itemValue="id"  v-model="data.jd_f.lsjndj"   clearable></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="智慧小区等级" :items="zhxqdj" itemText="dickey" itemValue="id"    v-model="data.jd_f.zhxqdj"  clearable></bit-select></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装配式建筑比例" suffix="%" v-model="data.jd_f.zpsjzbl"  clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="道路面积" suffix="%"   clearable></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公厕面积" suffix="%"   clearable></bit-input></v-col>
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
										<template slot="btn">
											<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" ><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
										</template>
									</bit-title>
								</div>
								<div v-for="(zmx, index) in data.jd_f.zhlist" :key="'indexBcmx_' + index">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢号编制单位"  v-model="zmx.zhbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="zmx.lh" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落编制单位"   v-model="zmx.zzlbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="zmx.zl" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="楼号" disabled  v-model="zmx.lh"  auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次申请预售的楼盘名称"  v-model="zmx.jzwmc"   clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号"  v-model="zmx.ghxkzh" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程施工许可证号"  v-model="zmx.sgxkzh"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="不动产测量报告编号"  v-model="zmx.bdcclbgbh"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="测绘公司全称"  v-model="zmx.chdwmc" auto-grow clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="交付样板房坐落"  v-model="zmx.jfybfzl"  clearable></bit-input></v-col>

												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否为成品住房交付" v-model='zmx.sfcpzfjd' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否列入交房即发证范围"  v-model="zmx.sfjfjfz" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑结构"  v-model="zmx.jzjg1" clearable auto-grow ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地上层数"  v-model="zmx.dscs" clearable auto-grow ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地下层数"  v-model="zmx.dxcs" clearable auto-grow ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本幢总建筑面积（㎡）"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="zmx.jzmj"  clearable auto-grow></bit-input></v-col>
												
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select v-model='zmx.wylx' :items="cqwylx"  itemText="dickey" itemValue="id" label="物业类型"  ></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="用途" v-model='zmx.jzwjbyt'  ></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否板式结构"  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（平米）"  v-model="zmx.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅套内（平米）"  v-model="zmx.zztnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（套数）"  v-model="zmx.zzts" :rules="validateRules.mjRulesCanNull"  maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（平米）"  v-model="zmx.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业套内（平米）" v-model="zmx.sytnmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）"  v-model="zmx.syjs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（平米）"  v-model="zmx.bgmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公套内（平米）"  v-model="zmx.bgtnmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）"  v-model="zmx.bgjs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（汽车）（平米）"  v-model="zmx.cwmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（汽车）套内（平米）" v-model="zmx.cwtnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（汽车）（个）"  v-model="zmx.cwgs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（平米）"  v-model="zmx.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他套内（平米）"  v-model="zmx.qttnmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）"  v-model="zmx.qtsl"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			
			
		</v-tabs>

	
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
	</div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';

import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';

export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	components: { btn },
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
			xmuzlbzdw:[],
            cqsq:[],
            cqjj:[],
            cqgdjt:[],
            cqcbd:[],
            lsjndj:[],
            zhxqdj:[],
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
	
		};
	},
	async mounted() {
		this.xmuzlbzdw = JSON.parse(localStorage.getItem('tempSelectList')).xmzlbzdw;
		this.cqsq = JSON.parse(localStorage.getItem('tempSelectList')).cqsq;
		this.cqjj = JSON.parse(localStorage.getItem('tempSelectList')).cqjj;
		this.cqgdjt = JSON.parse(localStorage.getItem('tempSelectList')).cqgdjt;
		this.lsjndj = JSON.parse(localStorage.getItem('tempSelectList')).lsjndj;
		this.cqcbd = JSON.parse(localStorage.getItem('tempSelectList')).cqcbd;
		this.zhxqdj = JSON.parse(localStorage.getItem('tempSelectList')).zhxqdj;
		JSON.parse(localStorage.getItem('allXZQH')).forEach(item=>{
			if(item.dickey == '重庆市'){
			this.shilist = item.shiList[0].qxList
			}
		})
		await this.init()
		await this.getYwdy()
		this.btnTypeFn()
		this.getUser()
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
					
					//幢数据处理
					this.hdjdydm = this.data.jd_f.zhlist[0].hlist[0].hdjdydm
					
					this.$loading.hide()
					reslove()
				})
			})
			
		},

		//初始化tab
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		//初始化高度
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
										//保存方法
										this.data.hd={
											ywxlxh:this.selectYwxl
										}
									   this.data.ywxh = this.$route.query.ywxh
									   this.$api.saveData(this.data)
									}
								},
								{
									str: `提交管理部门`,
									color: '#FF9652',
									fn: async () => {
										
									}
								}
							]
						};
			this.isLoad = false;
			let timer = setTimeout(() => {
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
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
		async getUser(){
                this.$loading.show()
				this.jdrData = []
			    if(this.jdrData.length == 0){
				 await this.$http.get("/v1/user/getSession").then(res => {
						let aaa = {};
						if(res.dwinfo){
							aaa.grlb = "出让方";
							aaa.grqch = res.dwinfo.dwqch;
							aaa.zjhm = res.dwinfo.zjhm;
							aaa.zjlb = res.dwinfo.zjlb;
							aaa.lxdh = res.dwinfo.lxdh;
							aaa.wxno = res.userinfo.wxno;
						}else{
							aaa.grlb = "出让方";
							aaa.grqch = res.userinfo.grqch;
							aaa.zjhm = res.userinfo.zjhm;
							aaa.zjlb = res.userinfo.zjlb;
							aaa.lxdh = res.userinfo.lxdh;
							aaa.wxno = res.userinfo.wxno;
						}
						this.jdrData.push(aaa);
						
					})
				}
			    let kfqyInfo = {}
				await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
					
                    this.faren.dwInfo = {...res}
					this.faren
					this.data.jd_ql = {};
					this.data.jd_ql.syq = [];
					this.data.jd_ql.dyq = [];
					this.data.jd_ql.xzq = [];
					this.data.jd_ql.yyq = [];
					for(let i = 0; this.jdrData.length > i; i++){
						if(this.jdrData[i].grlb == "出让方"){//出让方
							let syq = {...this.jdrData[i],qllb:"所有权",gyqk:"单独所有"};
							this.data.jd_ql.syq.push(syq);
							syq.qllb = "抵押权"
							this.data.jd_ql.dyq.push(syq);
							syq.qllb = "限制权"
							this.data.jd_ql.xzq.push(syq);
							syq.qllb = "用益权"
							this.data.jd_ql.yyq.push(syq);
						}
					}
				});
				this.$loading.hide()
		},

		async setJdrData(){
			this.jdrData = []
			//获取将登人从getSession
				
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
