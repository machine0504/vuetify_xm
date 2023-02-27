<template>
	<v-form ref="form_xsfa" lazy-validation v-if="show">
		<!-- 业务 -->
		<div class="modules-div">
			<v-card flat>
				<div class="bit-title"><bit-title title="业务"></bit-title></div>
				<v-card outlined>
					<v-card-text class="pa-2 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" :value="ywbh"></bit-input></v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input></v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</v-card>
		</div>
		<!-- 项目 -->
		<div class="modules-div" v-if='false'>
			<v-card flat>
				<div class="bit-title"><bit-title title="项目"></bit-title></div>
				<div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<add-ress :edit="false" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"></add-ress>
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled clearable auto-grow v-model="data.jd_f.xmmc"></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</v-card>
		</div>
		<div class="modules-div" >
			<v-card flat>
				<div class="bit-title"><bit-title title="销售计划"></bit-title></div>
				<div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date  label="开盘日期" :rules="formRules.NOEmpty" :disabled="!canEdit" date auto-grow placeholder="请选择日期" v-model="zhuang.kprq"></bit-date></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘地点" :rules="formRules.NOEmpty" :disabled="!canEdit" clearable v-model="zhuang.kpdd"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘地点经度" :disabled="!canEdit" clearable v-model="zhuang.kpddjd"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘地点纬度" :disabled="!canEdit" clearable v-model="zhuang.kpddwd" ></bit-input></v-col>
							    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select :disabled="!canEdit" label="选房方式" :items="xiaoshou" :rules="formRules.NOEmpty" v-model="zhuang.xffs" item-text="text" item-value="value"></bit-select>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</v-card>
		</div>
		<!-- 幢 -->
		<div class="modules-div">
			<div class="bit-title"><bit-title :title="`幢-销售计划`"></bit-title></div>
			<div v-for="(zh,index) in data.jd_f.zhlist" :key="'indexzh_' + index" :style="{marginTop:index>0?'12px':''}">
				<v-card flat>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" :rules="formRules.NOEmpty" disabled auto-grow clearable v-model="zh.lh"></bit-input></v-col>
								<v-col v-if="(zh.sfcpzfjf+'')==1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input  label="精装修交付样板房坐落" :rules="formRules.NOEmpty" :disabled="!canEdit" clearable v-model="zh.jfybfzl" ></bit-input></v-col>

								<!-- 判断是否进行价格会商 -->
								<v-col class="pa-0 px-2" v-if="isPassZxh[zh.zxh]&&(zhuangfwlxObj||zh.jzwjbyt.indexOf('住宅')>=0)" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售住宅建筑面积"  @input="watchmoney(index,'zhuzhai')" :rules="formRules.NOEmpty" v-model='zh.bcxszzmj' hint='请填写预测绘面积'   suffix ="㎡" disabled clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="!isPassZxh[zh.zxh]&&(zhuangfwlxObj||zh.jzwjbyt.indexOf('住宅')>=0)" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售住宅建筑面积"  @input="watchmoney(index,'zhuzhai')" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxszzmj' hint='请填写预测绘面积'   suffix ="㎡"  :disabled="!canEdit"   clearable  ></bit-input></v-col>
								
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('住宅')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售住宅套内面积" hint='请填写预测绘面积'  @input="watchmoney(index,'zhuzhai')" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxszztnmj'   suffix ="㎡" :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('住宅')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售住宅套数"   :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxszzts'    :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('住宅')>=0" cols="12" sm="12" md="6" lg="4"><bit-select label="本次销售住宅价格折扣"  :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxszzjgzkyhqk'  :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>
								<!-- 判断是否通过价格会商 -->
								<v-col v-if="isPassZxh[zh.zxh]&&(zh.jzwjbyt.indexOf('住宅')>=0||zhuangfwlxObj)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅建面均价" :rules="formRules.NOEmpty" v-model='zh.pzzzjj' suffix ="元/㎡"  disabled  ></bit-input></v-col>
								<v-col v-if="!isPassZxh[zh.zxh]&&(zh.jzwjbyt.indexOf('住宅')>=0||zhuangfwlxObj)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅建面均价" @input="watchmoney(index,'zhuzhai')" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.pzzzjj' suffix ="元/㎡"  :disabled="!canEdit"  ></bit-input></v-col>
								
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('住宅')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅套内均价" v-model='zh.zhuzhaitaonei' :rules="formRules.NOEmpty"  disabled suffix ="元/㎡"  ></bit-input></v-col>

						        <v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('商业服务用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售商业建筑面积"   @input="watchmoney(index,'shangye')" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxssymj'   suffix ="㎡" :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('商业服务用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售商业套内面积"   @input="watchmoney(index,'shangye')" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxssytnmj'   suffix ="㎡" :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('商业服务用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售商业套数"   :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxssyjs'    :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('商业服务用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-select label="本次销售商业价格折扣"  :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxssyjgzkyhqk'  :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>
							    <v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('商业服务用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="商业建面均价"   @input="watchmoney(index,'shangye')" v-model='zh.zh1bhjl.pzsyjj' :rules="formRules.NOEmpty"  suffix ="元/㎡"  :disabled="!canEdit"  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('商业服务用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="商业套内均价"  :rules="formRules.NOEmpty" v-model='zh.shangyetaonei'  disabled suffix ="元/㎡"  ></bit-input></v-col>
								
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('办公用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售办公建筑面积" @input="watchmoney(index,'bangong')" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxsbgmj'   suffix ="㎡" :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('办公用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售办公套内面积" @input="watchmoney(index,'bangong')" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxsbgtnmj'   suffix ="㎡" :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('办公用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售办公套数" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxsbgjs'    :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('办公用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="办公建面均价" @input="watchmoney(index,'bangong')" v-model='zh.zh1bhjl.pzbgjj' :rules="formRules.NOEmpty"  suffix ="元/㎡"  :disabled="!canEdit"  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('办公用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="办公套内均价" v-model='zh.bangongtaonei' :rules="formRules.NOEmpty"  disabled suffix ="元/㎡"  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('办公用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-select label="本次销售办公价格折扣" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxsbgjgzkyhqk'  :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>

								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('停车用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售车位建筑面积" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxscwmj'   suffix ="㎡" :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('停车用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售车位套内面积" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxscwtnmj'   suffix ="㎡" :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('停车用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售普通车位个数" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxsptcwgs'    :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('停车用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售人防车位个数" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxsrfcwgs'    :disabled="!canEdit" clearable  ></bit-input></v-col>
						        <v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('停车用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-select label="本次销售车位价格折扣" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxscwjgzkyhqk'  :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>
						        <v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zh.jzwjbyt.indexOf('停车用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="车位销售均价" v-model='zh.zh1bhjl.pzcwjj' :rules="formRules.NOEmpty"  :disabled="!canEdit" suffix ="元/个"  ></bit-input></v-col>

								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zhlistfwyt[index]=='其他'" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售其它建筑面积" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxsqtmj2'   suffix ="㎡" :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zhlistfwyt[index]=='其他'" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售其它套内面积" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxsqttnmj'   suffix ="㎡" :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zhlistfwyt[index]=='其他'" cols="12" sm="12" md="6" lg="4"><bit-input label="本次销售其它间数" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxsqtsl'    :disabled="!canEdit" clearable  ></bit-input></v-col>
								<v-col class="pa-0 px-2" v-if="zhuangfwlxObj||zhlistfwyt[index]=='其他'" cols="12" sm="12" md="6" lg="4"><bit-select label="本次销售其它价格折扣" :rules="formRules.NOEmpty" v-model='zh.zh1bhjl.bcxsqtjgzkyhqk'  :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>
							</v-row>
							<!-- 销售企业 -->
							<div class="modules-div">
								<div class="bit-title">
									<bit-title title="销售企业">
										<template slot="btn">
											<v-btn title="添加" v-if='canEdit' class="add-btn px-0 " depressed text color="primary" @click="xsqyAddFn(zh,index)"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
										</template>
									</bit-title>
								</div>
								<div v-for="(xsqy,index1) in data.jd_gr" :key="'indexxsqy_' + index1" :style="{marginTop:index1>0?'12px':''}">
									<v-card outlined v-if="(xsqy.dwlb=='自销企业'||xsqy.dwlb=='代销企业')&&xsqy.zhinfolist.indexOf(zh.zhdjdydm)>=0">
										<div class="del-btn-div">
											<v-btn title="移除" v-if='canEdit' class="del-btn" depressed text color="error" @click="xsqyDelFn(xsqy,zh)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
										</div>
										<v-card-text class="pa-2 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select label="销售方式" :disabled="!canEdit" noDefault :items="cqxsfs" item-text="text" item-value="value" v-model="xsqy.xsfs" @change="xsfsChangeFn($event,xsqy,zh)"></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业全称" :rules="formRules.NOEmpty" auto-grow :disabled="!canEdit"  v-model="xsqy.dwqch"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业信用代码" :rules="formRules.NOEmpty" :disabled="!canEdit" auto-grow  v-model="xsqy.zjhm"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业地址" :rules="formRules.NOEmpty" :disabled="!canEdit" auto-grow   v-model="xsqy.dz"></bit-input></v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业电话号码" :rules="formRules.NOEmpty" :disabled="!canEdit" auto-grow  v-model="xsqy.lxdh"></bit-input></v-col>
												<v-col class="pa-0 px-2" v-if="xsqy.dwlb=='代销企业'" cols="12" sm="12" md="6" lg="4"><bit-input  :rules="formRules.NOEmpty" label="代理销售企业备案证书号" v-model="xsqy.zzzjhm" :disabled="!canEdit" auto-grow clearable ></bit-input></v-col>
												<v-col class="pa-0 px-2" v-if="xsqy.dwlb=='代销企业'" cols="12" sm="12" md="6" lg="4"><bit-input  :rules="formRules.NOEmpty" label="参与代理销售人员数量" v-model="xsqy.rs" :disabled="!canEdit" auto-grow clearable ></bit-input></v-col>
												<template v-for="(grxx,indexfddbr) in xsqy.grxx">
													<template v-if="grxx.grlb=='法定代表人'">
															<v-col :key="'indexfddbr1_'+indexfddbr" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="法人代表全称" :rules="formRules.NOEmpty" :disabled="!canEdit" auto-grow clearable v-model="grxx.grqch"></bit-input></v-col>
															<v-col :key="'indexfddbr2_'+indexfddbr" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="法人代表身份证号码" :rules="formRules.NOEmpty" :disabled="!canEdit" auto-grow clearable v-model="grxx.zjhm"></bit-input></v-col>
															<v-col :key="'indexfddbr3_'+indexfddbr" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="法人代表电话号码" :rules="formRules.NOEmpty" :disabled="!canEdit" auto-grow clearable v-model="grxx.lxdh"></bit-input></v-col>
													</template>
												</template>
											</v-row>
											<div class="modules-div">
												<div class="bit-title">
													<bit-title title="销售负责人">
														<template slot="btn">
															<v-btn title="添加" v-if='canEdit' class="add-btn px-0 " depressed text color="primary" @click="xsfzrAddFn(xsqy,zh)"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
														</template>
													</bit-title>
												</div>
												<div v-for="(xsfzr,index2) in xsqy.grxx" :key="'indexxsfzr_' + index2" :style="{marginTop:index2>0?'12px':''}">
													<v-card outlined v-if="xsfzr.grlb=='销售负责人'&&xsfzr.zhdjdydmlist.indexOf(zh.zhdjdydm)>=0">
														<div class="del-btn-div">
															
															<v-btn title="移除" v-if='canEdit' class="del-btn" depressed text color="error" @click="xsfzrDelFn(xsfzr,xsqy,zh)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
														</div>
														<v-card-text class="pa-2 pb-3 pt-1">
															<v-row class="pa-0 ma-0">
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="负责人姓名" :rules="formRules.NOEmpty" :disabled="!canEdit" auto-grow clearable v-model="xsfzr.grqch"></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="负责人身份证号码" :rules="formRules.NOEmpty" :disabled="!canEdit" auto-grow clearable v-model="xsfzr.zjhm"></bit-input></v-col>
																<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="负责人电话号码" :rules="formRules.NOEmpty" :disabled="!canEdit" auto-grow clearable v-model="xsfzr.lxdh"></bit-input></v-col>
															    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-if="xsqy.dwlb=='代销企业'" :rules="formRules.NOEmpty"  v-model="xsfzr.zc" label="房地产执业资格证书号" :disabled="!canEdit" auto-grow clearable ></bit-input></v-col>
															    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-if="xsqy.dwlb=='代销企业'" :rules="formRules.NOEmpty" v-model="xsfzr.fzjg" label="注册单位" :disabled="!canEdit" auto-grow clearable ></bit-input></v-col>
															</v-row>
														</v-card-text>
													</v-card>
												</div>	
											</div>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</v-card-text>
					</v-card>
				</v-card>
			</div>
		</div>
	</v-form>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import addRess from '@/components/address/index.vue';

export default {
	name: 'cqxsfa',
	props: {
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		canEdit:{
            type:Boolean,
            default:()=>{
                return false
            }
        },
		dwinfoData: {
			type: Object,
			default: () => {
				return {};
			}
		},
		ywbh: {
			type: [String, Number],
			default: ''
		},
		ywdy: {
			type: Object,
			default: () => {
				return {};
			}
		},
		isPassZxh:{
			type:Object,
			default:()=>{
				return {}
			}
		},
		
		zhuangfwlxObj:{
			type:Boolean,
			default:()=>{
				return false
			}
		}
	},
	components: {addRess},
	data() {
		return {
			formRules,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			show:false,
			cqxsfs:[{text:'自销',value:'自销'},{text:'代销',value:'代销'}],
			xiaoshou:[{text:'刚需优先',value:'刚需优先'},{text:"先到先得",value:'先到先得'},{text:"其他",value:'其他'}],
			zhuang:{
				kprq :'',
				kpdd :"",
				kpddjd :"",
				kpddwd :'',
				xffs:'',
			},
				youhui:[{text:'无',value:'0'},
					{text:'九折',value:'0.90'},
			        {text:'九一折',value:'0.91'},
					{text:'九二折',value:'0.92'},
					{text:'九三折',value:'0.93'},
					{text:'九四折',value:'0.94'},
				    {text:'九五折',value:'0.95'},
			        {text:'九六折',value:'0.96'},
					{text:'九七折',value:'0.97'},
					{text:'九八折',value:'0.98'},
					{text:'九九折',value:'0.99'},
					],
	
           zhlistfwyt:[],

		};
	},
	watch: {},
	async created() {
		this.youhui = []
		let o = 1
		for(let i=0;i<99;i++){
			o = (o*1000 - 10)/1000
			let str = this.changeNumber(o+"")
			
		    let obj = {
                text :str,
				value:o +''
			}
			console.log(obj)
			this.youhui.unshift(obj)
		}
		this.youhui.unshift({text:'无',value:'0'})
	    for(let i in this.zhuang){
			this.zhuang[i] = this.data.jd_f.zhlist[0][i]
		}
	     this.data.jd_f.zhlist.forEach(item=>{
			 if(
				item.jzwjbyt.indexOf('仓储用房')>=0||
				item.jzwjbyt.indexOf('工业用房')>=0||
				item.jzwjbyt.indexOf('文体用房')>=0||
				item.jzwjbyt.indexOf('教育用房')>=0||
				item.jzwjbyt.indexOf('科研用房')>=0||
				item.jzwjbyt.indexOf('医疗卫生用房')>=0||
				item.jzwjbyt.indexOf('特殊用房')>=0||
				item.jzwjbyt.indexOf('交通设施用房')>=0||
				item.jzwjbyt.indexOf('附属配套用房')>=0||
				item.jzwjbyt.indexOf('其它用房')>=0
				 )  {
                this.zhlistfwyt.push('其他')
			 }else{
				 this.zhlistfwyt.push('非其他')
			 }  
			 
		 })
		this.show = true;
		setTimeout(()=>{
			this.Newxiaoshou()
			this.$forceUpdate();
			this.data.jd_f.zhlist.forEach((item,index)=>{
				this.watchmoney(index,'zhuzhai')
				this.watchmoney(index,'shangye')
				this.watchmoney(index,'bangong')
			})
		},50)
	},
	methods: {
		changeNumber(o){
			let str = ''
			let arr = o.toString().split('')
		    arr.shift()
			if(arr.length<2){
                arr.unshift('0')
			}
			arr.forEach(item=>{
                 if(item=='0'){str = str + '零'}
				 if(item=='1'){str = str + '一'}
				 if(item=='2'){str = str + '二'}
				 if(item=='3'){str = str + '三'}
				 if(item=='4'){str = str + '四'}
				 if(item=='5'){str = str + '五'}
				 if(item=='6'){str = str + '六'}
				 if(item=='7'){str = str + '七'}
				 if(item=='8'){str = str + '八'}
				 if(item=='9'){str = str + '九'}
			})
			str = str +'折'
			return str
		},
		savexiaoshou(){
			//因为每一幢的数据相同 
			this.data.jd_f.zhlist.forEach(item=>{
				for(let key in this.zhuang){
					item[key] = this.zhuang[key]
				}
			})
			
        },
		reset() {
			this.$refs.form_xsfa.reset();
		},
		validate() {
			return this.$refs.form_xsfa.validate();
		},
		//销售方式xsfsChangeFn
		xsfsChangeFn(e,xsqy,zh){
			if(e==='代销'&&xsqy.dwlb=='代销企业'){
				return false
			}
			if(e==='自销'&&xsqy.dwlb=='自销企业'){
				return false
			}
		
			if(e==='代销'){
				xsqy.dwlb = '代销企业';
				xsqy.js = '代销企业';
				xsqy.dwqch=''
			    xsqy.zjlb=''
			    xsqy.zjhm=''
			    xsqy.lxdh=''
			    xsqy.dz=''
				xsqy.grxx=[
				{
					grlb: '法定代表人',
					js: '法定代表人',
					grqch: '',
					zjhm: '',
					zjlb: '居民身份证',
					lxdh: '',
				
				},{
					grlb:'销售负责人',
					js:'销售负责人',
					grqch:'',
					zjlb:'居民身份证',
					zjhm:'',
					lxdh:'',
					zhdjdydmlist:[zh.zhdjdydm]
				}
			]
			}else if(e==='自销'){
				xsqy.dwlb = '自销企业';
				xsqy.js = '自销企业';
				xsqy.dwqch=this.dwinfoData.dwqch
			    xsqy.zjlb=this.dwinfoData.zjlb
			    xsqy.zjhm=this.dwinfoData.zjhm
			    xsqy.lxdh=this.dwinfoData.lxdh
			    xsqy.dz=this.dwinfoData.dz
				xsqy.grxx=[
				{
					grlb: '法定代表人',
					js: '法定代表人',
					grqch: this.dwinfoData.fddbr.grqch,
					zjhm: this.dwinfoData.fddbr.zjhm,
					zjlb: '居民身份证',
					lxdh: this.dwinfoData.fddbr.lxdh,
				
				},{
					grlb:'销售负责人',
					js:'销售负责人',
					grqch:'',
					zjlb:'居民身份证',
					zjhm:'',
					lxdh:'',
					zhdjdydmlist:[zh.zhdjdydm]
				}]
			}
			this.$emit('changexiaoshou')
			this.$forceUpdate();
		},
		//选房方式改变
		changexffs(){
		
			this.$forceUpdate();
		},
		//销售企业添加
		xsqyAddFn(zh,index){
			this.data.jd_gr.push({
				xsfs:'自销',
				dwqch:this.dwinfoData.dwqch,
				zjlb:this.dwinfoData.zjlb,
				zjhm:this.dwinfoData.zjhm,
				lxdh:this.dwinfoData.lxdh,
				dz:this.dwinfoData.dz,
				dwlb:'自销企业',
				js:'自销企业',
				xsxx:[
					{
						zl:zh.zl,
						zhdjdydm:zh.zhdjdydm,
					}
				],
				grxx:[
					{
						grlb: '法定代表人',
						js: '法定代表人',
						grqch: this.dwinfoData.fddbr.grqch,
						zjhm: this.dwinfoData.fddbr.zjhm,
						zjlb: '居民身份证',
						lxdh: this.dwinfoData.fddbr.lxdh,
					
					},{
						grlb:'销售负责人',
						js:'销售负责人',
						grqch:'',
						zjlb:'居民身份证',
						zjhm:'',
						lxdh:'',
						zhdjdydmlist:[zh.zhdjdydm]
					}
				],
				zhinfolist:[zh.zhdjdydm]
		})
			this.$forceUpdate();
		},
		//销售企业删除
		xsqyDelFn(xsqy,zh){
			//判断这个幢上有几个销售企业 
			let xiaoshouqiye = 0
			this.data.jd_gr.forEach(item=>{
				 if(item.dwlb=='自销企业'||item.dwlb=='代销企业'){
					item.xsxx.forEach(item=>{
						if(item.zhdjdydm==zh.zhdjdydm){
							xiaoshouqiye = xiaoshouqiye + 1
						}
					})
					
				 }
			})
			if(xiaoshouqiye<2){
				this.$message.error('每一幢下面至少需要一个销售企业')
				return false
			}
			//判断这个销售企业有没有被多个幢使用 如果被多个幢使用则仅仅删除这个幢的引用
			xsqy.xsxx = xsqy.xsxx.filter(item=>{
				return item.zhdjdydm != zh.zhdjdydm
			})
			if(xsqy.xsxx.length>0){
				xsqy.zhinfolist = xsqy.zhinfolist.filter(xsqyxs=>{
					return xsqyxs != zh.zhdjdydm
				})
				this.$forceUpdate();
                return false
			}
			
			//如果没有被多个幢引用则直接删除
			xsqy.sfyx = '0';
			let delIndex = this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx == '0');
			this.data.jd_gr.splice(delIndex, delIndex>-1?1:0);
			this.$forceUpdate();
		},
		//销售负责人添加
		xsfzrAddFn(xsqy,zh){
			xsqy.grxx.push({
				grlb:'销售负责人',
				js:'销售负责人',
				grqch:'',
				zjlb:'居民身份证',
				zjhm:'',
				lxdh:'',
				isyxxx:'1',
				zhdjdydmlist:[zh.zhdjdydm]
			})
			this.$forceUpdate();
		},
		//销售负责人删除
		xsfzrDelFn(xsfzr,xsqy,zh){
			xsfzr.zhdjdydmlist = xsfzr.zhdjdydmlist.filter(item=>{
				return item!=zh.zhdjdydm
			})
			if(xsfzr.zhdjdydmlist.length>0){
				this.$forceUpdate();
				return false
			}
			xsfzr.sfyx = '0';
			let delIndex = xsqy.grxx.findIndex(val => val.sfyx && val.sfyx == '0');
			xsqy.grxx.splice(delIndex, delIndex>-1?1:0);
			this.$forceUpdate();
		},

		//默认添加销售企业
		Newxiaoshou(){
		    let xiaoshou = 0
            this.data.jd_gr.forEach(item=>{
               if(item.dwlb=='代销企业'||item.dwlb=='自销企业'){
                   xiaoshou = xiaoshou + 1
               }
            })
			if(xiaoshou==0){
				  this.data.jd_f.zhlist.forEach((item,index)=>{
					  this.xsqyAddFn(item,index)
				  })
			}
		    
           
		},
		

		watchmoney(index,str){
			if(str=='zhuzhai'){
				this.$emit('zhuzhai')
				if(
				    (!isNaN(this.data.jd_f.zhlist[index].zh1bhjl.bcxszzmj))&&
				    (!isNaN(this.data.jd_f.zhlist[index].zh1bhjl.bcxszztnmj))&&
				    (!isNaN(this.data.jd_f.zhlist[index].zh1bhjl.pzzzjj))
				){
                       this.data.jd_f.zhlist[index].zhuzhaitaonei = 
					   this.data.jd_f.zhlist[index].zh1bhjl.bcxszzmj*this.data.jd_f.zhlist[index].pzzzjj/this.data.jd_f.zhlist[index].zh1bhjl.bcxszztnmj
					   if(isNaN(this.data.jd_f.zhlist[index].zhuzhaitaonei)){
						   this.data.jd_f.zhlist[index].zhuzhaitaonei = 0
					   }
					   else if(this.data.jd_f.zhlist[index].zhuzhaitaonei==Infinity){
						   this.data.jd_f.zhlist[index].zhuzhaitaonei = 0
					   }else{
						    this.data.jd_f.zhlist[index].zhuzhaitaonei = parseInt(this.data.jd_f.zhlist[index].zhuzhaitaonei)
					   }

					   this.$forceUpdate();
				}
			}
			if(str=='shangye'){
				
				if(
				    (!isNaN(this.data.jd_f.zhlist[index].pzsyjj))&&
				    (!isNaN(this.data.jd_f.zhlist[index].zh1bhjl.bcxssytnmj))&&
				    (!isNaN(this.data.jd_f.zhlist[index].zh1bhjl.bcxssymj))
				){
                       this.data.jd_f.zhlist[index].shangyetaonei = 
					   this.data.jd_f.zhlist[index].zh1bhjl.bcxssymj*this.data.jd_f.zhlist[index].pzsyjj/this.data.jd_f.zhlist[index].zh1bhjl.bcxssytnmj
					   if(isNaN(this.data.jd_f.zhlist[index].shangyetaonei)){
						   this.data.jd_f.zhlist[index].shangyetaonei = 0
					   }
					   else if(this.data.jd_f.zhlist[index].shangyetaonei==Infinity){
						   this.data.jd_f.zhlist[index].shangyetaonei = 0
					   }
					   else{
						   this.data.jd_f.zhlist[index].shangyetaonei = parseInt(this.data.jd_f.zhlist[index].shangyetaonei)
					   }
					   this.$forceUpdate();
				}
			}
			if(str=='bangong'){
				if(
				    (!isNaN(this.data.jd_f.zhlist[index].bcxsbgmj))&&
				    (!isNaN(this.data.jd_f.zhlist[index].bcxsbgtnmj))&&
				    (!isNaN(this.data.jd_f.zhlist[index].pzbgjj))
				){
                       this.data.jd_f.zhlist[index].bangongtaonei = 
					   this.data.jd_f.zhlist[index].bcxsbgmj*this.data.jd_f.zhlist[index].pzbgjj/this.data.jd_f.zhlist[index].bcxsbgtnmj
					   if(isNaN(this.data.jd_f.zhlist[index].bangongtaonei)){
						   this.data.jd_f.zhlist[index].bangongtaonei = 0
					   }
					   else if(this.data.jd_f.zhlist[index].bangongtaonei==Infinity){
						   this.data.jd_f.zhlist[index].bangongtaonei = 0
					   }
					   else{
						    this.data.jd_f.zhlist[index].bangongtaonei = parseInt(this.data.jd_f.zhlist[index].bangongtaonei) 
					   }
					   this.$forceUpdate();
				}
			}
		},
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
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
	margin-bottom: -16px;
}
.del-btn {
	position: relative;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
::v-deep .v-messages__message{
    color: #ff5252 !important;
}
</style>
