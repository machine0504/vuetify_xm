<template>
	<div class="page-detail ">
		<v-form ref="form_cqclf" lazy-validation>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="不动产情况"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									  <bit-select required label="卖方房屋取得方式" v-model="htnr.mffwqdfs.ycsjz" :items="fwqdfs" :rules="formRules.NOEmpty" @change="fwqdfschange"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.mffwqdfs.ycsjz=='其他'">
									   <bit-input required auto-grow label="房屋其他取得方式" v-model="htnr.fwqtqdfs.ycsjz"></bit-input>
									</v-col>
									
									<!-- 20221009增加土地使用权取得方式 -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="土地使用权取得方式" v-model="htnr.tdsyqqdfs.ycsjz" :items="tdsyqdfs" :rules="formRules.NOEmpty"></bit-select>
									</v-col>
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									  <bit-input  @input="watchMoney"  required uppercase auto-grow label="成交价格" v-model="htnr.cjjg.ycsjz" suffix="元" :rules="formRules.moneyRules" @change="dyChange"></bit-input>
									</v-col>
									
									<!-- 20220915新增 -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									  <bit-select required label="所占房屋份额" v-model="htnr.szfwfe.ycsjz" :items="fwfe" :rules="formRules.NOEmpty" @change="fwfechange"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.szfwfe.ycsjz=='其他'">
									   <bit-input required auto-grow label="其他" v-model="htnr.szfwfeqt.ycsjz" hint="房屋份额其他请填写百分比、分数或数字" clearable :rules="htnr.szfwfe.ycsjz == '其他' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									  <bit-select required label="成交方式" disabled v-model="htnr.cjfs.ycsjz" :items="cjfs" :rules="formRules.NOEmpty" @change="cjfschange"></bit-select>
									</v-col>
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.cjfs.ycsjz=='经纪成交'">
									  <bit-input required auto-grow label="居间服务合同编号" v-model="htnr.jjfwhtbh.ycsjz"></bit-input>
									</v-col> -->
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="isappear">
									  <bit-input required auto-grow label="房地产经纪机构备案证书号" v-model="htnr.jjjgbazsh.ycsjz"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									  <bit-select required label="抵押情况" v-model="htnr.dyqk.ycsjz" :items="dyqk" :rules="formRules.NOEmpty" @change="dyqkchange"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.dyqk.ycsjz=='该房屋已设定抵押权'">
									   <bit-input required auto-grow label="抵押权人" v-model="htnr.dyqr.ycsjz" :rules="htnr.dyqk.ycsjz == '该房屋已设定抵押权' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
									
									
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.dyqk.ycsjz=='该房屋已设定抵押权'">
									  <bit-select required label="已设定的抵押处理方式" v-model="htnr.sddyclfs.ycsjz" :items="sddyclfs" :rules="htnr.dyqk.ycsjz == '该房屋已设定抵押权' ? formRules.NOEmpty : formRules.ok"   @change="sddyclfschange"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.sddyclfs.ycsjz=='需办理抵押权注销登记'">
									   <bit-select required label="抵押登记注销约定" v-model="htnr.dydjzxyd.ycsjz" :items="dydjzxyd"  :rules="htnr.sddyclfs.ycsjz == '需办理抵押权注销登记' ? formRules.NOEmpty : formRules.ok"  @change="dydjzxydchange"></bit-select>
									</v-col>
									
									<!--20220805新增抵押权注销登记 -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.dydjzxyd.ycsjz=='本合同签订后几日内'">
									   <bit-input required auto-grow label="本合同签订时限" v-model="htnr.dydjydsz1.ycsjz" hint="本合同签订后几日内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.dydjzxyd.ycsjz=='乙方按揭贷款审批通过之日起几日内'">
									   <bit-input required auto-grow label="乙方按揭贷款审批通过时限" v-model="htnr.dydjydsz2.ycsjz" hint="乙方按揭贷款审批通过之日起几日内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.dydjzxyd.ycsjz=='某年某月某日前'">
									   <bit-date  required :allowed-dates="datetestobj.alloweddate" auto-grow date :today="false" label="抵押登记注销时限" :rules="formRules.NOEmpty"  v-model="htnr.dydjydsz3.ycsjz" hint="某年某月某日前" clearable ></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.dydjzxyd.ycsjz=='其他'">
									   <bit-input required auto-grow label="其他" v-model="htnr.dydjydsz4.ycsjz" hint="抵押登记注销约定维护" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.sddyclfs.ycsjz=='其它'">
									   <bit-input required auto-grow label="设定抵押权其他说明" v-model="htnr.sddyqt.ycsjz" hint="已设定抵押权其他说明" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
									   <bit-select required label="出租情况" disabled v-model="htnr.czqk.ycsjz" :items="czqk" :rules="formRules.NOEmpty" ></bit-select>
									</v-col> 
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
									   <bit-select required label="居住权情况" v-model="htnr.jzqqk.ycsjz" :items="jzqqk" :rules="formRules.NOEmpty" ></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
									   <bit-select required label="户籍情况" v-model="htnr.hjqk.ycsjz" :items="hjqk" :rules="formRules.NOEmpty" ></bit-select>
									</v-col> -->
									
									<!-- 新增 -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									  <bit-select required label="租赁情况" v-model="htnr.zlqk.ycsjz" :items="zlqk" :rules="formRules.NOEmpty" @change="zlqkchange"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.zlqk.ycsjz=='甲方已将该房屋出租'">
									   <bit-select required label="甲方出租情况说明" v-model="htnr.jfczqksm.ycsjz" :items="jfczqksm" :rules="formRules.NOEmpty" ></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									  <bit-select required label="户籍情况" v-model="htnr.hjqk.ycsjz" :items="hjqk" :rules="formRules.NOEmpty" @change="hjqkchange"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.hjqk.ycsjz=='该房屋已附着户籍'">
										<!-- <bit-date required auto-grow date :today="false" label="户籍迁移约定" v-model="htnr.hjqcrq.ycsjz" :rules="formRules.NOEmpty"
										 hint="甲方应于所选日期之前迁出户籍"></bit-date> -->
										<bit-select required label="户籍迁移约定" v-model="htnr.hjqyyd.ycsjz" :items="hjqyyd" :rules="formRules.NOEmpty" @change="hjqyydchange"></bit-select>
									</v-col>
									<!--20220805新增户籍迁移约定 -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.hjqyyd.ycsjz=='房屋办理权属转移登记后几日内'">
									   <bit-input required auto-grow label="权属转移登记办理时限" v-model="htnr.hjqyydsz2.ycsjz" hint="房屋办理权属转移登记后几日内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.hjqyyd.ycsjz=='某年某月某日前'">
									   <bit-date  required :allowed-dates="datetestobj.alloweddate" auto-grow date :today="false" label="户籍迁移时限"  :rules="formRules.NOEmpty" v-model="htnr.hjqyydsz3.ycsjz" hint="某年某月某日前" clearable ></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.hjqyyd.ycsjz=='其他'">
									   <bit-input required auto-grow label="其他" v-model="htnr.hjqyydsz4.ycsjz" hint="户籍迁移约定维护" clearable :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									
									
									<v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.hjqk.ycsjz=='该房屋已附着户籍'">
									  <bit-input required uppercase auto-grow label="户籍迁移违约金比例" v-model="htnr.hjwyje.ycsjz" suffix="/万" :rules="formRules.NOEmpty"
										 hint="未按约定期限履行义务的，每逾期一日，违约方支付房地产价款万分之几的违约金"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
									   <bit-select required label="居住权情况" v-model="htnr.jzqqk.ycsjz" :items="jzqqk" :rules="formRules.NOEmpty" ></bit-select>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="付款方式"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="clfthis&&(clfthis.modulesData.hd.sjywmc.indexOf('抵')>=0||isdk)">
										<bit-input  required uppercase auto-grow label="定金" @input="watchdj" v-model="htnr.dj.ycsjz" suffix="元" :rules="htdjjgRules(htnr.dj.ycsjz) "  @change="dyChange"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" v-else>
										<bit-input required uppercase auto-grow label="定金" v-model="htnr.dj.ycsjz" suffix="元" :rules="htjgRules(htnr.dj.ycsjz)" @change="dyChange"></bit-input>
									</v-col>
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="定金付款日期" v-model="htnr.djfksj.ycsjz" :rules="formRules.NOEmpty"></bit-date>
									</v-col> -->
									<v-col v-if="htnr.fkfs.ycsjz=='一次性付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" >
										<bit-input required uppercase auto-grow label="余款付款金额" v-model="htnr.ycxfkje.ycsjz" suffix="元" :rules="htnr.fkfs.ycsjz == '一次性付款' ? formRules.moneyRules : formRules.ok" disabled></bit-input>
									</v-col>
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="clfthis&&(clfthis.modulesData.hd.sjywmc.indexOf('抵')>=0||isdk)">
										<bit-input disabled v-if="clfthis&&(clfthis.modulesData.hd.sjywmc.indexOf('抵')>=0||isdk)" required label="付款方式" v-model="htnr.fkfs.ycsjz"  :rules="formRules.NOEmpty" ></bit-input>
										<bit-select v-else required label="余款付款方式" v-model="htnr.fkfs.ycsjz" :items="fkfs" :rules="formRules.NOEmpty" @change="fkfsChange"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" v-else>
										<bit-input disabled v-if="clfthis&&(clfthis.modulesData.hd.sjywmc.indexOf('抵')>=0||isdk)" required label="付款方式" v-model="htnr.fkfs.ycsjz"  :rules="formRules.NOEmpty" ></bit-input>
										<bit-select v-else required label="余款付款方式" v-model="htnr.fkfs.ycsjz" :items="fkfs" :rules="formRules.NOEmpty" @change="fkfsChange"></bit-select>
									</v-col>
									
									<!-- 20220816新增 -->
									<v-col v-if="htnr.fkfs.ycsjz=='一次性付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" >
									   <bit-select required label="余款付款约定" v-model="htnr.ycxfkyd.ycsjz" :items="ycxfktj" :rules="formRules.NOEmpty" @change="ycxfkChange"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" v-if="htnr.ycxfkyd.ycsjz=='某年某月某日前'">
									   <bit-date  required :allowed-dates="datetestobj.alloweddate" auto-grow date :today="false" label="付款时限" :rules="formRules.NOEmpty"  v-model="htnr.ycxfktjsz1.ycsjz" hint="某年某月某日前" clearable ></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" v-if="htnr.ycxfkyd.ycsjz=='本合同签订后几日内'">
									   <bit-input required auto-grow label="本合同签订时限" v-model="htnr.ycxfktjsz2.ycsjz" hint="本合同签订后几日内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" v-if="htnr.ycxfkyd.ycsjz=='其他'">
									   <bit-input required auto-grow label="其他" v-model="htnr.ycxfktjsz3.ycsjz" hint="一次性付款约定条件维护" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<!-- <v-col v-if="htnr.fkfs.ycsjz=='一次性付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
									   <bit-select required label="付款时间或付款条件" v-model="htnr.ycxfksjtj.ycsjz" :items="fksjtj" :rules="formRules.NOEmpty" ></bit-select>
									</v-col>
									
									<v-col v-if="htnr.fkfs.ycsjz=='一次性付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date v-if="htnr.ycxfksjtj.ycsjz=='付款时间'" required :allowed-dates="datetestobj.alloweddate" auto-grow date :today="true" label="付款时间" ref="ycxfksjRef" v-model="htnr.ycxsjtj.ycsjz" :disabled="htnr.fkfs.ycsjz !== '一次性付款'" hint="一次性付款时间或付款条件"
										 :rules="htnr.fkfs.ycsjz == '一次性付款' ? formRules.NOEmpty : formRules.ok" clearable></bit-date>
										<bit-input v-else required auto-grow  label="付款条件" v-model="htnr.ycxsjtj.ycsjz" :disabled="htnr.fkfs.ycsjz !== '一次性付款'" hint="一次性付款时间或付款条件" ref="ycxfktjRef"
										 :rules="htnr.fkfs.ycsjz == '一次性付款' ? formRules.NOEmpty : formRules.ok" clearable></bit-input>
									</v-col> -->
									
									<!-- 新增 -->
									
									
									
									<!-- <v-col v-if="htnr.fkfs.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="乙方付款时间" v-model="htnr.yffksj.ycsjz" hint="乙方付款时间"
										 :disabled="htnr.fkfs.ycsjz !== '分期付款'" :rules="htnr.fkfs.ycsjz == '分期付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									
									<v-col v-if="htnr.fkfs.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="分期付款期数" v-model="htnr.fqfkqs.ycsjz"  hint="分期付款总期数"
										 :disabled="htnr.fkfs.ycsjz !== '分期付款'" :rules="htnr.fkfs.ycsjz == '分期付款' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col> -->
									
									
									<v-card-text class="pa-1 pb-3" v-if="htnr.fkfs.ycsjz=='分期付款'">
										<div class="bit-title">
											<bit-title title="第一期"></bit-title>
										</div>
										<v-row class="pa-0 ma-0">
											<v-col v-if="htnr.fkfs.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" >
												<bit-date required auto-grow date :today="false" label="付款时间" :allowed-dates="datetestobj.alloweddate" v-model="htnr.fqkzfsj1.ycsjz" hint="第一期付款时间"
												 :disabled="htnr.fkfs.ycsjz !== '分期付款'" :rules="htnr.fkfs.ycsjz == '分期付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
											</v-col>
											<v-col v-if="htnr.fkfs.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" >
												<bit-input required uppercase auto-grow label="付款金额" v-model="htnr.fqkzfje1.ycsjz" suffix="元" hint="第一期付款金额"
												 :disabled="htnr.fkfs.ycsjz !== '分期付款'" :rules="htnr.fkfs.ycsjz == '分期付款' ? htjgRules(htnr.fqkzfje1.ycsjz) : formRules.ok"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
									
									<v-card-text class="pa-1 pb-3" v-if="htnr.fkfs.ycsjz=='分期付款'" style="margin-top: -20px;">
										<div class="bit-title" >
											<bit-title title="第二期"></bit-title>
										</div>
										<v-row class="pa-0 ma-0">
											<v-col v-if="htnr.fkfs.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" >
												<bit-date required auto-grow date :today="false" label="付款时间" :allowed-dates="datetestobj.alloweddate" v-model="htnr.fqkzfsj2.ycsjz" hint="第二期付款时间" :disabled="htnr.fkfs.ycsjz !== '分期付款'"
												 ></bit-date>
											</v-col>
											<v-col v-if="htnr.fkfs.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" >
												<bit-input required uppercase auto-grow label="付款金额" v-model="htnr.fqkzfje2.ycsjz" suffix="元" hint="第二期付款金额" :disabled="htnr.fkfs.ycsjz !== '分期付款'" 
												 :rules="htnr.fkfs.ycsjz == '分期付款' ? htjgRules2(htnr.fqkzfje2.ycsjz) : formRules.ok" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
									
									<v-card-text class="pa-1 pb-3" v-if="htnr.fkfs.ycsjz=='分期付款'" style="margin-top: -20px;">
										<div class="bit-title" >
											<bit-title title="第三期"></bit-title>
										</div>
										<v-row class="pa-0 ma-0">
											<v-col v-if="htnr.fkfs.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" >
												<bit-date required auto-grow date :today="false" label="付款时间" :allowed-dates="datetestobj.alloweddate" v-model="htnr.fqkzfsj3.ycsjz" hint="第三期付款时间" :disabled="htnr.fkfs.ycsjz !== '分期付款'"
												 ></bit-date>
											</v-col>
											<v-col v-if="htnr.fkfs.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" >
												<bit-input required uppercase auto-grow label="付款金额" v-model="htnr.fqkzfje3.ycsjz" suffix="元" hint="第三期付款金额" :disabled="htnr.fkfs.ycsjz !== '分期付款'"
												 :rules="htnr.fkfs.ycsjz == '分期付款' ? htjgRules2(htnr.fqkzfje3.ycsjz) : formRules.ok" ></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
											
									
									<v-col v-if="htnr.fkfs.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="其他" v-model="htnr.fkfsqt.ycsjz" hint="其他说明" :disabled="htnr.fkfs.ycsjz !== '分期付款'"
										 :rules="htnr.fkfs.ycsjz == '分期付款' ? formRules.NOEmpt : formRules.ok"></bit-input>
									</v-col>
									
									<v-col  v-if="htnr.fkfs.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="贷款方式" v-model="htnr.dkfs.ycsjz" :items="dkfs" @change="dkfschange"
											:rules="htnr.fkfs.ycsjz == '贷款方式付款' ? formRules.NOEmpty : formRules.ok"></bit-select>
									</v-col>
									
									
									
									<!-- <v-col  v-if="htnr.fkfs.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="true" label="首付款日期" v-model="htnr.sfkrq.ycsjz" hint="几日前支付首付款"
											:rules="htnr.fkfs.ycsjz == '贷款方式付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									
									<v-col  v-if="htnr.fkfs.ycsjz=='贷款方式付款'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow  label="首付款条件" v-model="htnr.sfktj.ycsjz" :disabled="htnr.fkfs.ycsjz !== '贷款方式付款'"
										 :rules="htnr.fkfs.ycsjz == '贷款方式付款' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col> -->
									<v-col  v-if="htnr.fkfs.ycsjz=='贷款方式付款'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input @input="watchsfk" required uppercase auto-grow label="首付款金额" v-model="htnr.sfkje.ycsjz" suffix="元" hint="" :disabled="htnr.fkfs.ycsjz !== '贷款方式付款'" 
											:rules="htnr.fkfs.ycsjz == '贷款方式付款' ? htdjjgRules(htnr.sfkje.ycsjz) : formRules.ok"></bit-input>
									</v-col>
									
									<v-col v-if="htnr.fkfs.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
									   <bit-select required label="首付款付款约定" v-model="htnr.sfkfkyd.ycsjz" :items="ycxfktj" :rules="formRules.NOEmpty" @change="dkfsfkChange"></bit-select>
									</v-col>
									
									<v-col v-if="htnr.fkfs.ycsjz=='贷款方式付款' && htnr.sfkfkyd.ycsjz !='某年某月某日前' 
										&& htnr.sfkfkyd.ycsjz !='本合同签订后几日内'&& htnr.sfkfkyd.ycsjz !='其他'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
									</v-col>
									<!-- 20220816新增 -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.sfkfkyd.ycsjz=='某年某月某日前'">
									   <bit-date  required :allowed-dates="datetestobj.alloweddate" auto-grow date :today="false" label="首付款约定时限" hint="某年某月某日前" :rules="formRules.NOEmpty" v-model="htnr.sfkfkydsz1.ycsjz"  clearable ></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.sfkfkyd.ycsjz=='本合同签订后几日内'">
									   <bit-input required auto-grow label="本合同签订时限" v-model="htnr.sfkfkydsz2.ycsjz" hint="本合同签订后几日内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.sfkfkyd.ycsjz=='其他'">
									   <bit-input required auto-grow label="其他" v-model="htnr.sfkfkydsz3.ycsjz" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<!-- <v-col v-if="htnr.fkfs.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date v-if="htnr.sfkfksjtj.ycsjz=='付款时间'" required auto-grow date :today="true" label="付款时间" :allowed-dates="datetestobj.alloweddate" v-model="htnr.sfksjtj.ycsjz" :disabled="htnr.fkfs.ycsjz !== '贷款方式付款'" hint="贷款方式付款时间或付款条件"
										 :rules="htnr.fkfs.ycsjz == '贷款方式付款' ? formRules.NOEmpty : formRules.ok" clearable></bit-date>
										<bit-input v-else required auto-grow  label="付款条件" v-model="htnr.sfksjtj.ycsjz" :disabled="htnr.fkfs.ycsjz !== '贷款方式付款'" hint="贷款方式付款时间或付款条件"
										 :rules="htnr.fkfs.ycsjz == '贷款方式付款' ? formRules.NOEmpty : formRules.ok" clearable></bit-input>
									</v-col> -->
									
						
									<!-- <v-col  v-if="htnr.fkfs.ycsjz=='贷款方式付款'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="首付款金额占比" v-model="htnr.sfkjezb.ycsjz" suffix="%" :disabled="htnr.fkfs.ycsjz !== '贷款方式付款'" hint="首期房价款占全部房价款的比率"
											:rules="htnr.fkfs.ycsjz == '贷款方式付款' ? formRules.moneyRules : formRules.ok" ></bit-input>
									</v-col>
									 -->
									 
									<!-- 20220921贷款 -->
									<v-col  v-if="htnr.fkfs.ycsjz=='贷款方式付款'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input  required uppercase :disabled="canedit()" @input="changedkje" auto-grow label="贷款金额" v-model="htnr.dkje.ycsjz" suffix="元" hint=""  
											:rules="htnr.fkfs.ycsjz == '贷款方式付款' ? htdjjgRules(htnr.dkje.ycsjz)  : formRules.ok"></bit-input>
									</v-col>
									
									
									<!-- 20220816新增 -->
									<v-col  v-if="htnr.dkfs.ycsjz=='公积金组合贷款'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="贷款中公积金贷款金额" v-model="htnr.gjjdkje.ycsjz" :rules="htggjjgRules(htnr.gjjdkje.ycsjz)" suffix="元" ></bit-input>
									</v-col>
									<v-col  v-if="htnr.dkfs.ycsjz=='公积金组合贷款'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="贷款中商业贷款金额" v-model="htnr.sydkje.ycsjz" :rules="htggjjgRules(htnr.sydkje.ycsjz)" suffix="元" ></bit-input>
									</v-col>
									
									<!-- <v-col  v-if="htnr.fkfs.ycsjz=='贷款方式付款'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="余款金额" v-model="htnr.dkje.ycsjz" suffix="元" hint=""  disabled
											:rules="htnr.fkfs.ycsjz == '贷款方式付款' ? htjgRules(htnr.dkje.ycsjz)  : formRules.ok"></bit-input>
									</v-col> -->
									
									
									<!-- 20220816新增余款付款约定 -->
									<v-col v-if="htnr.fkfs.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
									   <bit-select required label="贷款付款约定" v-model="htnr.ykfkyd.ycsjz" :items="ykfktj" :rules="formRules.NOEmpty" @change="ykfkChange"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.ykfkyd.ycsjz=='某年某月某日前'">
									   <bit-date  required :allowed-dates="datetestobj.alloweddate" auto-grow date :today="false" label="贷款付款约定时限" :rules="formRules.NOEmpty"  v-model="htnr.ykfkydsz1.ycsjz" hint="某年某月某日前" clearable ></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.ykfkyd.ycsjz=='本合同签订后几日内'">
									   <bit-input required auto-grow label="本合同签订时限" v-model="htnr.ykfkydsz2.ycsjz" hint="本合同签订后几日内" clearable  :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.ykfkyd.ycsjz=='其他'">
									   <bit-input required auto-grow label="其他" v-model="htnr.ykfkydsz3.ycsjz" hint="余款付款约定维护" :rules="formRules.NOEmpty" clearable ></bit-input>
									</v-col>
									
									
									<!-- 新增 -->
									<!-- <v-col  v-if="htnr.fkfs.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="true" label="贷款截止日期" :allowed-dates="datetestobj.alloweddate" v-model="htnr.dkjzrq.ycsjz" hint="乙方获取上述贷款的截止日期"
											:rules="htnr.fkfs.ycsjz == '贷款方式付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col> -->
									<v-col  class="pa-0 px-2" cols="12"  v-if="htnr.fkfs.ycsjz=='贷款方式付款'">
										<!-- <div style="font-size:16px;color:#ff5252;font-weight:bold;margin:16px 0">如乙方贷款申请未通过银行审批或少于申请的贷款金额，双方当事人同意按照下列<input type="text"  v-model="htnr.wsdkclfs.ycsjz" @change="wsdkclfschange" maxlength="1" onkeyup="if(this.value.length==1){this.value=this.value.replace(/[^1-3]/g,'')}else{this.value=this.value.replace(/\D/g,'')}"
										 onafterpaste="if(this.value.length==1){this.value=this.value.replace(/[^1-3]/g,'')}else{this.value=this.value.replace(/\D/g,'')}">方式处理：</div> -->
										
										<div style="font-size:16px;color:#ff5252;font-weight:bold;margin:16px 0">如乙方贷款申请未通过银行审批或少于申请的贷款金额，双方当事人同意按照下列第几种方式处理：</div> 
										<bit-select class="selecItem"  v-model="htnr.wsdkclfs.ycsjz" :items="dkwpList" :rules="formRules.NOEmpty"  @change="wsdkclfschange" hint="贷款未批处理方式"> </bit-select>
										
										<!-- 新增 -->
										<div style="font-size:16px;">(1)、乙方应当自行筹齐未获批的贷款金额并选择以下方式向甲方支付；</div>
										
										<!-- 20220816新增贷款未批选项 -->
										<v-col v-if="htnr.fkfs.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
										   <bit-select required :disabled="!dkwp1_Edit" label="支付期限" v-model="htnr.dkwpyd.ycsjz" :items="dkwptj" :rules="htnr.wsdkclfs.ycsjz == '(1)' ? formRules.NOEmpty  : formRules.ok" @change="dkwpChange"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12"  v-if="htnr.dkwpyd.ycsjz=='某年某月某日前'">
										   <bit-date  required :disabled="!dkwp1_Edit" :allowed-dates="datetestobj.alloweddate" auto-grow date :today="false" label="贷款未批时限" :rules="formRules.NOEmpty"  v-model="htnr.dkwpydsz1.ycsjz" hint="某年某月某日前" clearable ></bit-date>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12"  v-if="htnr.dkwpyd.ycsjz=='其他'">
										   <bit-input required :disabled="!dkwp1_Edit" auto-grow label="其他" v-model="htnr.dkwpydsz2.ycsjz" hint="贷款未批条件约定维护" :rules="formRules.NOEmpty" clearable></bit-input>
										</v-col>
										
										
										<div style="font-size:16px;">(2)、甲方有权解除合同，并向乙方退还已付房价款，若房屋已办理权属转移登记的，乙方应配合将房屋权属变更登记为甲方。若房屋已交付的，乙方应将房屋交还于甲方。</div>
										<div style="font-size:16px;">(3)、其它约定:<bit-input :disabled="!dkwp3_Edit" label="未获取贷款其他约定" v-model="htnr.wsdkqtyd.ycsjz" :rules="htnr.wsdkclfs.ycsjz == '(3)' ? formRules.NOEmpty  : formRules.ok" ></bit-input></div>
									</v-col>
									<!-- <v-col v-if="htnr.fkfs.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="贷款违约方案" v-model="htnr.dkwyfa.ycsjz" :items="dkql" :rules="formRules.NOEmpty" hint="乙方因自身原因未获得银行批准"></bit-select>
									</v-col> -->
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="付款划转方式"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									   <bit-select required label="付款划转方式" @change="changefkhzfs" v-model="htnr.fkhzfs.ycsjz" :items="fkhzfs" :rules="formRules.NOEmpty" :hint="htnr.fkhzfs.ycsjz=='存量房交易资金监管账户划转'?htip:''"></bit-select>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="转移登记"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<!-- <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="转移登记办理时限"  v-model="htnr.zydjrq.ycsjz" required auto-grow  hint="合同签订之日起几日内" :rules="formRules.NUMRules"></bit-input>
									</v-col> -->
									
									<!--20220816新增转移登记办理约定 -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									   <bit-select required label="转移登记办理约定" v-model="htnr.zydjblyd.ycsjz" :items="clfthis&&(clfthis.modulesData.hd.sjywmc.indexOf('抵')>=0||isdk) ?qszydjtj:ycxqszydjtj" :rules="formRules.NOEmpty" @change="zydjtjchange"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.zydjblyd.ycsjz=='乙方贷款审批通过后几日内'">
									   <bit-input required auto-grow label="乙方贷款审批通过时限" v-model="htnr.zydjblydsz1.ycsjz" hint="乙方贷款审批通过后几日内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.zydjblyd.ycsjz=='甲方抵押登记注销后几日内'">
									   <bit-input required auto-grow label="甲方抵押登记注销时限" v-model="htnr.zydjblydsz2.ycsjz" hint="甲方抵押登记注销后几日内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.zydjblyd.ycsjz=='乙方贷款审批通过且甲方抵押登记注销后几日内'">
									   <bit-input required auto-grow label="注销时限" v-model="htnr.zydjblydsz3.ycsjz" hint="乙方贷款审批通过且甲方抵押登记注销后几日内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.zydjblyd.ycsjz=='本合同签订后几日内'">
									   <bit-input required auto-grow label="本合同签订时限" v-model="htnr.zydjblydsz4.ycsjz" hint="本合同签订后几日内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.zydjblyd.ycsjz=='某年某月某日前'">
									   <bit-date  required :allowed-dates="datetestobj.alloweddate" auto-grow date :today="false" label="转移登记办理时限" :rules="formRules.NOEmpty" v-model="htnr.zydjblydsz5.ycsjz" hint="某年某月某日前" clearable ></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.zydjblyd.ycsjz=='其他'">
									   <bit-input required auto-grow label="其他" v-model="htnr.zydjblydsz6.ycsjz" hint="转移登记办理约定维护" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
									   <bit-select required label="转移登记申请人" v-model="htnr.zydjsqr.ycsjz" :items="zydjsqr" :rules="formRules.NOEmpty" hint="申请办理房屋权属转移登记人员" @change="zydjsqrchange"></bit-select>
									</v-col>
									<v-col v-if="htnr.zydjsqr.ycsjz=='其他情况说明'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input v-model="htnr.zydjsqrqtqksm.ycsjz" required auto-grow label="转移登记申请人其他情况" ></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="税费承担"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="税费承担方式" v-model="htnr.sfcdfs.ycsjz" :items="sffs" @change="sfcdfschange"></bit-select>
									</v-col>
									<v-col v-if="htnr.sfcdfs.ycsjz=='由甲乙双方按约定承担'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="税费承担方式说明" v-model="htnr.gzcdsm.ycsjz" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="房屋交付"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" :allowed-dates="datetestobj.alloweddate" label="房屋交付日期" v-model="htnr.fwjfrq.ycsjz" :rules="formRules.NOEmpty"></bit-date>
									</v-col> -->
									
									<!--20220816新增房屋交付约定 -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									   <bit-select required label="房屋交付约定" v-model="htnr.fwjfyd.ycsjz" :items="fwjfydtj" :rules="formRules.NOEmpty" @change="fwjfchange"></bit-select>
									</v-col>
								
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.fwjfyd.ycsjz=='甲方收齐房款后几天内'">
									   <bit-input required auto-grow label="甲方收齐房款时限" v-model="htnr.fwjfydsz1.ycsjz" hint="甲方收齐房款后几天内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.fwjfyd.ycsjz=='甲乙双方办理权属转移登记手续后几天内'">
									   <bit-input required auto-grow label="权属转移登记办理时限" v-model="htnr.fwjfydsz2.ycsjz" hint="甲乙双方办理权属转移登记手续后几天内" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.fwjfyd.ycsjz=='某年某月某日前'">
									   <bit-date  required :allowed-dates="datetestobj.alloweddate" auto-grow date :today="false" label="房屋交付办理时限" :rules="formRules.NOEmpty" v-model="htnr.fwjfydsz3.ycsjz" hint="某年某月某日前" clearable ></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="htnr.fwjfyd.ycsjz=='其他'">
									   <bit-input required auto-grow label="其他" v-model="htnr.fwjfydsz4.ycsjz" hint="房屋交付约定维护" :rules="formRules.NOEmpty" clearable></bit-input>
									</v-col>
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="房屋交付履行手续" v-model="htnr.fwlxsx.ycsjz" disabled></bit-input>
										<v-checkbox v-model="checkedAll"  label="全选" dense  @change="checkAll"></v-checkbox>
										<template>
										<v-checkbox v-model="checkedItem"  value="（一）" :label="fwjf1" dense style="margin-top: 0px" ></v-checkbox>
										<v-checkbox v-model="checkedItem"  value="（二）" :label="fwjf2" dense style="margin-top: 0px" ></v-checkbox>
										<v-checkbox v-model="checkedItem"  value="（三）" :label="fwjf3" dense style="margin-top: 0px" ></v-checkbox>
										<v-checkbox v-model="checkedItem"  value="（四）" :label="fwjf4" dense style="margin-top: 0px" ></v-checkbox>
										<v-checkbox v-model="checkedItem"  value="（五）" :label="fwjf5" dense style="margin-top: 0px" ></v-checkbox>
										<!-- <v-checkbox v-model="htnr.fwlxsxItem1.ycsjz"  value="（一）" :label="fwjf1" dense style="margin-top: 0px" @change="checkItem1"></v-checkbox>
										<v-checkbox v-model="htnr.fwlxsxItem2.ycsjz"  value="（二）" :label="fwjf2" dense style="margin-top: 0px" @change="checkItem2"></v-checkbox>
										<v-checkbox v-model="htnr.fwlxsxItem3.ycsjz"  value="（三）" :label="fwjf3" dense style="margin-top: 0px" @change="checkItem3"></v-checkbox>
										<v-checkbox v-model="htnr.fwlxsxItem4.ycsjz"  value="（四）" :label="fwjf4" dense style="margin-top: 0px" @change="checkItem4"></v-checkbox>
										<v-checkbox v-model="htnr.fwlxsxItem5.ycsjz"  value="（五）" :label="fwjf5" dense style="margin-top: 0px" @change="checkItem5"></v-checkbox> -->
										</template>
									</v-col>
									<v-col v-if="iswu" class="pa-0 px-2" cols="12">
										<bit-input v-model="htnr.fwlxsxbc.ycsjz" required auto-grow label="房屋交付履行手续补充" ></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="违约责任"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12">
										<div style="font-size:16px;color:#F0AD4E;font-weight:bold;margin:8px 0">(一)甲方逾期交房的违约责任</div>
										<div>甲方未按本合同约定将该房屋交付乙方的，按下列第几种方式处理：</div>
										<!-- <input type="number"  v-model="htnr.jfwyzr.ycsjz" oninput = "if(value.length > 1)value=value.slice(0,1)"  onkeyup="if(this.value.length==1){this.value=this.value.replace(/[^1-2]/g,'')}else{this.value=this.value.replace(/\D/g,'')}"
										 onafterpaste="if(this.value.length==1){this.value=this.value.replace(/[^1-2]/g,'')}else{this.value=this.value.replace(/\D/g,'')}">种方式处理：</div> -->
										<bit-select class="selecItem"  v-model="htnr.jfwyzr.ycsjz" :items="yjnrList" :rules="formRules.NOEmpty"  @change="jfwyzrdezchange" hint="违约责任处理方式一"> </bit-select>
										<div>1、按逾期时间，分别处理【（1）和（2）不作累加】</div>
										<div>(1)逾期在<input type="number" :disabled="!jfwyzr1" v-model="htnr.jfwyrq.ycsjz" />日之内，自交付期限届满次日起至实际交付之日止，甲方按日计算向乙方支付已付房价款万分之<input type="number" :disabled="!jfwyzr1"  v-model="htnr.jfwyjbl.ycsjz" />的违约金，合同继续履行；</div>
										<div>(2)逾期超过上款约定时间的，乙方有权解除合同。乙方解除合同的，甲方应自解除合同通知送达之日起<input type="text" :disabled="!jfwyzr1"  v-model="htnr.jftfrq.ycsjz" />日内退还已付房价款，并按已付房价款金额的<input type="number" :disabled="!jfwyzr1"  v-model="htnr.jftfwyj.ycsjz" />%向乙方支付违约金。
										乙方要求继续履行合同的，合同继续履行，自本合同第九条约定的最后交付期限次日起至实际交付日止，甲方按日向乙方支付已付房价款万分之<input type="number" :disabled="!jfwyzr1"  v-model="htnr.jftfwyjbl.ycsjz" />的违约金。</div> 
										<!-- <div>2、甲方逾期其他约定事项<input class="smallInput" type="text" v-model="htnr.jfwyzrdez.ycsjz"/></div> -->
										<div>2、其它<input  :disabled="!jfwyzrqt"  class="smallInput" type="text" v-model="htnr.jfwyzrdez.ycsjz"/></div>
									</v-col>
									
									<!-- 20220816相应位置自动填入，更改一处时对应的位置自动更改 -->
									<v-col class="pa-0 px-2" cols="12">
										<div style="font-size:16px;color:#F0AD4E;font-weight:bold;margin:8px 0">(二)乙方逾期付款的违约责任</div>
										<div>乙方未按付款约定时间付款的，按照下列第几种方式处理：</div>
										<!-- <input type="number"  v-model="htnr.jfwyzr.ycsjz" oninput = "if(value.length > 1)value=value.slice(0,1)"  onkeyup="if(this.value.length==1){this.value=this.value.replace(/[^1-2]/g,'')}else{this.value=this.value.replace(/\D/g,'')}"
										 onafterpaste="if(this.value.length==1){this.value=this.value.replace(/[^1-2]/g,'')}else{this.value=this.value.replace(/\D/g,'')}">种方式处理：</div> -->
										<bit-select class="selecItem"  v-model="htnr.jfwyzr.ycsjz" :items="yjnrList" :rules="formRules.NOEmpty"  @change="jfwyzrdezchange" hint="违约责任处理方式二"> </bit-select>
										<div>1、按逾期时间，分别处理【（1）和（2）不作累加】</div>
										<div>(1)逾期在<input type="number" :disabled="!jfwyzr1" v-model="htnr.jfwyrq.ycsjz" />日之内，自约定应付房价款期限届满次日起至实际支付之日止，乙方按日向甲方支付未付部分房价款万分之<input type="number" :disabled="!jfwyzr1" v-model="htnr.jfwyjbl.ycsjz" />的违约金，合同继续履行；</div>
										<div>(2)逾期超过上款约定时间的，甲方有权解除合同。甲方解除合同的，乙方应自解除合同通知送达之日起<input type="number" :disabled="!jfwyzr1" v-model="htnr.jftfrq.ycsjz" />日内按累计逾期未付部分房价款金额的<input type="number" :disabled="!jfwyzr1" v-model="htnr.jftfwyj.ycsjz" />%向甲方支付违约金，甲方退还乙方全部已付房价款。
										甲方不解除合同的，合同继续履行，自本合同约定的未付房价款期限次日起至实际支付未付部分房价款之日止，乙方按日向甲方支付逾期未付房价款万分之<input type="number" :disabled="!jfwyzr1" v-model="htnr.jftfwyjbl.ycsjz" />的违约金。</div>
										<!-- <div>2、乙方逾期其他约定事项<input class="smallInput" type="text" v-model="htnr.yfwyzrdez.ycsjz"/></div> -->
										<div>2、其它<input :disabled="!jfwyzrqt" class="smallInput" type="text" v-model="htnr.jfwyzrdez.ycsjz"/></div>
									</v-col> 
								
									<!-- 20220816（三）中的6、7、8填了之后，对应的6、7、8自动填入，更改一处时对应位置自动更改。 -->
									<v-col class="pa-0 px-2" cols="12">
										<div style="font-size:16px;color:#F0AD4E;font-weight:bold;margin:8px 0">(三)未按约定办理房屋权属转移登记的违约责任</div>
										<!-- <div>甲乙双方未能在上述约定期限内向房屋所在地不动产登记机构申请办理房屋权属转移登记手续的，双方同意按下列第<input type="number"  v-model="htnr.zydjwyqk.ycsjz" @change="zydjwychange" oninput = "if(value.length > 1)value=value.slice(0,1)" onkeyup="if(this.value.length==1){this.value=this.value.replace(/[^1-2]/g,'')}else{this.value=this.value.replace(/\D/g,'')}"
										 onafterpaste="if(this.value.length==1){this.value=this.value.replace(/[^1-2]/g,'')}else{this.value=this.value.replace(/\D/g,'')}">种方式处理：</div> -->
										<div>甲乙双方未能在上述约定期限内向房屋所在地不动产登记机构申请办理房屋权属转移登记手续的，双方同意按下列第几种方式处理：</div>
										<!-- <v-select v-model="htnr.zydjwyqk.ycsjz" :options="yjnrList"  @change="selectChange"></v-select>种方式处理：</div> -->
										<bit-select class="selecItem"  v-model="htnr.zydjwyqk.ycsjz" :items="yjnrList" :rules="formRules.NOEmpty"  @change="zydjwychange" hint="违约责任处理方式三"> </bit-select>
										<div>1、因甲方责任导致的，乙方有权解除合同；乙方解除合同的，甲方应当自解除合同书面通知送达之日起
										<input type="number" :disabled="!wyzr1" v-model="htnr.jftftzsrq.ycsjz" />日内退还乙方全部已付房价款，并向乙方支付已付房价款
										<input type="number" :disabled="!wyzr1" v-model="htnr.jfzffkwyj.ycsjz" />%的违约金；乙方不解除合同的，自本合同第七条约定的期限届满
										次日起至实际办理申请日止，甲方按日向乙方支付已付房价款万分之
										<input type="number" :disabled="!wyzr1" v-model="htnr.jfzffkbl.ycsjz" />的违约金。因乙方责任导致的，甲方有权解除本合同；甲方解除合同的，甲方应当自解除合同书面通知送达之日起
										<input type="number" :disabled="!wyzr1" v-model="htnr.jftftzsrq.ycsjz" />日内退还乙方全部已付房价款，
										乙方应当向甲方支付已付房价款<input type="number" :disabled="!wyzr1" v-model="htnr.jfzffkwyj.ycsjz" />%的违约金；甲方不解除合同的，自本合同第七条约定的期限届满次日起至实际办理申请日止，乙方按日向甲方支付已付房价款万分之
										<input type="number" :disabled="!wyzr1" v-model="htnr.jfzffkbl.ycsjz" />的违约金。</div>
										<div>2、其它:<input :disabled="!wyzrqt2" class="smallInput" type="text" v-model="htnr.zydjwyqkqt.ycsjz"/></div>
									</v-col>
									
								
									<!-- <v-col class="pa-0 px-2" cols="12">
										<div style="font-size:16px;color:#F0AD4E;font-weight:bold;margin:8px 0">(四)其他违约责任</div>
										<div><input class="smallInput"  type="text" v-model="htnr.xgwyzrs.ycsjz"/></div>
									</v-col> -->
									
	
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="其他情况"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="争议解决方式" v-model="htnr.zyjjfs.ycsjz" :items="zyfs" @change="zyjjfschange"></bit-select>
									</v-col>
									<!-- <v-col class="pa-0 px-2" cols="12">
										<div>共有人一致同意由<input type="text" v-model="htnr.ssqjyzz.ycsjz" />收取交易资金<input type="text" v-model="htnr.jyzz.ycsjz" />元，由<input type="text" v-model="htnr.ssqjyzz1.ycsjz" />
										收取交易资金<input type="text" v-model="htnr.jyzz1.ycsjz" />元。</div>
									</v-col> -->
									<v-col v-if="htnr.zyjjfs.ycsjz=='其它'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="争议解决方式其它" v-model="htnr.zyjjfsqt.ycsjz" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" style="display:none;">
										<bit-input required auto-grow label="合同总页数" v-model="htnr.htzys.ycsjz" :rules="formRules.NOEmpty" hint="本合同连同附件共几页"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
										<bit-input required auto-grow label="合同总份数" v-model="htnr.htzfs.ycsjz" :rules="formRules.NOEmpty" hint="本合同壹式几份"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="甲乙方合同分别持有份数" v-model="htnr.htqtfs.ycsjz" :rules="formRules.NOEmpty" hint="甲乙双方各执几份"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="合同持有机构1" v-model="htnr.azz.ycsjz" hint="合同持有机构1"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="合同持有机构2" v-model="htnr.bzz.ycsjz"  hint="合同持有机构2"></bit-input>
									</v-col>
									
									<!-- 20220829合同份数调整 -->
									<!-- <v-col class="pa-0 px-2" cols="12">
										<div>本合同连同附件共<input type="number" v-model="htnr.htzys.ycsjz" />页，经双方签字或盖章方生效。本合同壹式<input type="number" v-model="htnr.htzfs.ycsjz" />份，甲乙双方各执
											<input type="number" v-model="htnr.htqtfs.ycsjz" />份，
											<input type="text" class="moresmallInput" v-model="htnr.azz.ycsjz" :rules="formRules.NOEmpty"/>，
											<input type="text" class="moresmallInput" v-model="htnr.bzz.ycsjz" :rules="formRules.NOEmpty"/>和登记机构各执壹份，具有同等法律效力。
										</div>
									</v-col> -->
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
		</v-form>
	</div>
</template>
<script>
	import {
		formRules
	} from '@/common/validate-rules.js';
	import {
		queryContractColByYwbh
	} from '../../../../apis/ctt-ht';
	export default {
		inject: ["clfthis"],
		props: {
			value: Object,
			paramData: Object,
			ywbh: {
				type: [String, Number],
				default: ''
			},
			wdlb: {
				type: [String, Number],
				default: ''
			}
		},
		data() {
			return {
				formRules,
				checkedAll:false,
				iswu:false,
				isdk:false,
				dkwp1_Edit:false,
				dkwp3_Edit:false,
				jfwyzr1:false,
				jfwyzrqt:false,
				wyzr1:false,
				wyzrqt2:false,
				checkedItem:[],
				checkedAttr: ['（一）','（二）','（三）','（四）','（五）'],
				isappear:false,
				htip:'甲乙双方选择存量房交易资金监管账户划转的，交易资金应当存入存量房交易资金监管账户（双方需另行签订《存量房交易资金监管服务协议》（试行））。',
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
				yjnrList: ['1','2'],
				dkwpList: ['(1)','(2)','(3)'],
				fwqdfs:['买卖','受赠','继承','拆迁安置','其他'],
				tdsyqdfs:['出让','划拨'],
				cjfs:['自行成交','经纪成交'],
				dyqk:['该房屋未设定抵押权','该房屋已设定抵押权'],
				dyzs:['房屋他项权证书号','不动产登记证明证号'],
				fkhzfs:['存量房交易资金监管账户划转','双方自行划转'],
				zydjsqr:['甲乙双方共同','其他情况说明'],
				sddyclfs:['需办理抵押权注销登记','无需办理抵押权注销登记','其它'],
				zlqk:['甲方未将该房屋出租','甲方已将该房屋出租'],
				jfczqksm:['乙方为该房屋承租人','乙方已知晓该房屋已出租且承租人已放弃优先购买权'],
				czqk:['有','无'],
				jzqqk:['已设立居住权','未设立居住权'],
				fwfe:['100%','其他'],
				/* hjqk:['有','无'], */
				dydjzxyd:['本合同签订后几日内','乙方按揭贷款审批通过之日起几日内','某年某月某日前','其他'],
				hjqyyd:['房屋交付前','房屋办理权属转移登记后几日内','某年某月某日前','其他'],
				ykfktj:['甲乙双方办理权属转移登记手续前','甲乙双方办理权属转移登记且抵押登记完成后','本合同签订后几日内','某年某月某日前','其他'],
				ycxfktj:['本合同签订后几日内','甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）','甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）','某年某月某日前','其他'],
				dkwptj:['甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）','甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）','甲乙双方办理权属转移登记前','某年某月某日前','其他'],
				qszydjtj:['乙方贷款审批通过后几日内','甲方抵押登记注销后几日内','乙方贷款审批通过且甲方抵押登记注销后几日内','本合同签订后几日内','某年某月某日前','其他'],
				ycxqszydjtj:['甲方抵押登记注销后几日内','本合同签订后几日内','某年某月某日前','其他'],
				fwjfydtj:['甲方收齐房款后几天内','甲乙双方办理权属转移登记手续后几天内','某年某月某日前','其他'],
				hjqk:['该房屋未附着户籍','该房屋已附着户籍'],
				fkfs: ['一次性付款', '贷款方式付款'],
				dkfs: ['商业贷款', '公积金贷款', '公积金组合贷款'],
				dkql:['乙方自行筹齐剩余房价款，以现金形式支付给甲方','乙方继续申请其他银行贷款，至贷款批准，其间产生的费用由乙方自行负担'],
				fwjf1:'（一）甲方、乙方共同对该房屋附属设施设备、装饰装修、相关物品等（另附清单）具体情况进行验收；',
				fwjf2:'（二）甲方结清已经产生的水、电、气、电话、有线电视、物业管理、专项维修资金等相关费用，并协助乙方办理上述项目过户登记手续；',
				fwjf3:'（三）甲方将相关费用缴结票据交付乙方',
				fwjf4:'（四）移交房门钥匙',
				fwjf5:'（五）其他',
				jfwyzr:['按逾期时间，分别处理（（1）和（2）不作累加）','其它'],
				yfwyzr:['按逾期时间，分别处理（（1）和（2）不作累加）','其它'],
				sffs: ['由甲乙双方按照相关法律规定承担','由甲方一并承担','由乙方一并承担', '由甲乙双方按约定承担'],
				zyfs: ['向人民法院起诉', '向重庆仲裁委员会申请仲裁','其它'],
				fksjtj: ['付款时间', '付款条件'],
				datetestobj:{
				    alloweddate :date=>{
				        let nowvalDa = new Date()
				        let valDa = new Date(date)
				        let riqicha = nowvalDa - valDa
				        if(riqicha<86400000){
				            return true
				        }
				        if(valDa>=nowvalDa){
				            return true}
				        else{
				            return false
				        }
				        
				    }
				}
			};
		},
		computed: {
			htnr: {
				get() {
					return this.value
				},
				set(val) {
					this.$emit('input', val)
				}
			},
		},

		mounted() {
			this.htnr = { ...this.htnr}
			console.log('ywbh=========',this.ywbh);
			console.log('wdlb=========',this.wdlb);
	
			//有些页面没有注入这个值加捕获异常防止错误
			try{
				if(this.clfthis.modulesData.hd.sjywmc.indexOf('抵')>=0){
					this.isdk = true
					this.htnr.fkfs.ycsjz ='贷款方式付款'
					this.fkfs = ['贷款方式付款']
				}else if(this.clfthis.modulesData.hd.sjywmc.indexOf('更内容')>=0){
					let data = {
						ywbh: this.ywbh,
						wdlb: this.wdlb
					}
					queryContractColByYwbh(data).then((res) => {
						if (res.htnr) {
							console.log('htnr=========',res.htnr);
							if(res.htnr.fkfs&&res.htnr.fkfs.ycsjz == '贷款方式付款'){
								this.isdk = true
								this.fkfs = ['贷款方式付款']
							}else{
								this.isdk = false
								this.fkfs = ['一次性付款']
							}
						} 
					})
				}else{
					this.isdk = false
					this.htnr.fkfs.ycsjz ='一次性付款'
					this.fkfs = ['一次性付款']
				}
			}catch(e){
			}
		},
		created() {
			// if(this.paramData){
			// 	this.htnr.ywdy.ycsjz = this.paramData.houseArr[0].sfdy == "否" ? "无" : "有"
			// }
			if(this.grInfo.dqdwlb){
				if(this.grInfo.dqdwlb == "有房家庭"){
					this.htnr.cjfs.ycsjz ='自行成交'
					//this.htnr.jjfwhtbh.ycsjz=''
					this.htnr.jjjgbazsh.ycsjz=''
				}else if(this.grInfo.dqdwlb == "经纪企业"){
					console.log('当前登陆单位信息',this.grInfo);
					this.htnr.cjfs.ycsjz ='经纪成交'
					this.htnr.jjjgbazsh.ycsjz = this.grInfo.dwinfo.zzzjhm
				}
			} 
		    this.getDyAndZlInfo();
		},
		watch: {
		    // 监听复选框项是否全部选中
		   checkedItem() {
			   console.log('开始监听',this.checkedItem);
			  this.htnr.fwlxsx.ycsjz=this.checkedItem;
			  if(this.checkedItem.length>0){
				  for (let i = 0; this.checkedItem.length > i; i++) {
				    if (this.checkedItem[i].indexOf('五')!=-1) {
						this.iswu = true;
				    }else{
						this.iswu = false;
						this.htnr.fwlxsxbc.ycsjz=''
					} 
				  }
			  }
		      // 判断选中选项复选框的值数组的长度是否与设定的长度相等，如果相等则所有的选项复选框被选中，否则没有被选中。
		      if (this.checkedItem.length == this.checkedAttr.length) {
		        // 如果所有复选框项全部被选中,则全选复选框也被勾选
		        this.checkedAll = true;
		      } else {
		        // 否则复选框不勾选
		        this.checkedAll = false;
				console.log(this.checkedItem);
		      }
		    },
		},
		methods: {
			//拥有子账号不允许改贷款金额
			canedit(){
				if(this.clfthis.modulesData.zjjg&&this.clfthis.modulesData.zjjg){
					return false
				}else{
					return true
				}
			},
			//监听贷款金额
			changedkje(e){
                this.clfthis.clfdkje = e
			},
			//监听付款方式
			changefkhzfs(){
				try{
					this.clfthis.fkhzfs = this.htnr.fkhzfs.ycsjz
				}catch(e){}
				
			},
			//添加一个成交价格监听事件
			watchMoney(e){
				try{
					this.clfthis.modulesData.yd_ql.syq.forEach(item=>{
						item.cjjg = e
					})
					this.clfthis.modulesData.jd_ql.syq.forEach(item=>{
						item.cjjg = e
					})
					this.clfthis.modulesData.yd_f.zhlist.forEach(item=>{
						item.hlist.forEach(h=>{
							h.cjjg = e
						})
					})
				}catch(e){

				}
			},
			watchdj(e){
				if( (!isNaN(this.htnr.dj.ycsjz))&&(!isNaN(this.htnr.sfkje.ycsjz)) ){
					try{
						this.clfthis.modulesData.jd_ql.syq.forEach(item=>{
							item.sfkje = (this.htnr.dj.ycsjz*10000 + this.htnr.sfkje.ycsjz*10000)/10000
						})
						this.clfthis.modulesData.yd_ql.syq.forEach(item=>{
							item.sfkje = (this.htnr.dj.ycsjz*10000 + this.htnr.sfkje.ycsjz*10000)/10000
						})
					}catch(e){}
				}
			},
			//添加一个首付款金额监听事件
			watchsfk(e){
				let lxdh = this.htnr.sfkje.ycsjz.replace(/\D/g,'')
				if( (!isNaN(this.htnr.dj.ycsjz))&&(!isNaN(this.htnr.sfkje.ycsjz)) ){
					try{
						this.clfthis.modulesData.jd_ql.syq.forEach(item=>{
							item.sfkje = (this.htnr.dj.ycsjz*10000 + this.htnr.sfkje.ycsjz*10000)/10000
						})
						this.clfthis.modulesData.yd_ql.syq.forEach(item=>{
							item.sfkje = (this.htnr.dj.ycsjz*10000 + this.htnr.sfkje.ycsjz*10000)/10000
						})
					}catch(e){}
				}
				this.$nextTick(()=>{
					this.htnr.sfkje.ycsjz = lxdh
				})
				try{
					this.clfthis.sfkje = this.htnr.sfkje.ycsjz
				}catch(y){

				}
			},
			dyChange(){
				//20220908余款付款金额：余款付款金额=成交价-定金
				if(this.htnr.fkfs.ycsjz == "一次性付款"){
					if(this.htnr.cjjg.ycsjz != "" && this.htnr.dj.ycsjz != "" ){
						this.htnr.ycxfkje.ycsjz = this.htnr.cjjg.ycsjz-this.htnr.dj.ycsjz;
					}
				}
			},
			dkjeChange(){
				if(this.htnr.fkfs.ycsjz == "贷款方式付款"){
					if(this.htnr.dkfs.ycsjz=='商业贷款'){
						if(this.htnr.cjjg.ycsjz != "" && this.htnr.dj.ycsjz != "" && this.htnr.sfkje.ycsjz != "" && this.htnr.sydkje.ycsjz != ""){
							this.htnr.dkje.ycsjz = this.htnr.cjjg.ycsjz-this.htnr.dj.ycsjz-this.htnr.sfkje.ycsjz-this.htnr.sydkje.ycsjz;
						}
					}else if(this.htnr.dkfs.ycsjz=='公积金贷款'){
						if(this.htnr.cjjg.ycsjz != "" && this.htnr.dj.ycsjz != "" && this.htnr.sfkje.ycsjz != "" && this.htnr.gjjdkje.ycsjz != ""){
							this.htnr.dkje.ycsjz = this.htnr.cjjg.ycsjz-this.htnr.dj.ycsjz-this.htnr.sfkje.ycsjz-this.htnr.gjjdkje.ycsjz;
						}
					}else if(this.htnr.dkfs.ycsjz=='公积金组合贷款'){
						this.htnr.dkje.ycsjz = this.htnr.cjjg.ycsjz-this.htnr.dj.ycsjz-this.htnr.sfkje.ycsjz-this.htnr.gjjdkje.ycsjz-this.htnr.sydkje.ycsjz;
					}
				}
			},
			getDyAndZlInfo() {
				if(this.clfthis.modulesData){
					/* let senddy_Post={
						"YWBH":this.clfthis.modulesData.ywbh,
						"HDJDYDM":this.clfthis.modulesData.yd_ql.syq[0].djdydm,
						"GRQCH":this.clfthis.modulesData.yd_gr[0].grqch,
						"bdcqzh":this.clfthis.modulesData.yd_ql.syq[0].djywzmzshm,
						"ZJHM":this.clfthis.modulesData.yd_gr[0].zjhm
					}
					this.$http.post(`/adiAllPost/yth-get-bdc-fyhy`, senddy_Post).then(res => {
						if(res){
							if(res.sfdy=='是'){
								this.htnr.dyqk.ycsjz ='该房屋已设定抵押权'
							}else{
								this.htnr.dyqk.ycsjz ='该房屋未设定抵押权'
							}
						}
					}) */
					/* let sendzl_Post={
						"BDCQZH":this.clfthis.modulesData.yd_ql.syq[0].djywzmzshm,
						"grqch":this.clfthis.modulesData.yd_gr[0].grqch,
						"zjhm":this.clfthis.modulesData.yd_gr[0].zjhm
					}
					this.$http.post(`/adiAllPost/rent-check-fwzlba`, sendzl_Post).then(res => {
						if(res.ZLBAXX && res.ZLBAXX.length>0){
							res.ZLBAXX.forEach(val => {
								if (val.HTZT =='已备案') {
									this.htnr.czqk.ycsjz ='有';
								}else{
									this.htnr.czqk.ycsjz ='无';
								}
							});
						}else{
							this.htnr.czqk.ycsjz ='无';
						}
					}) */
				}
			},
			
			hjqkchange(){
				if(this.htnr.hjqk.ycsjz != ""){
					if(this.htnr.hjqk.ycsjz=='该房屋未附着户籍'){
						this.htnr.hjqcrq.ycsjz=''
						this.htnr.hjwyje.ycsjz=''
					}
				}
			},
			selectChange(){
				
			},
			dkfksjhtjchange(){
				if(this.htnr.sfkfksjtj.ycsjz != ""){
					if(this.htnr.sfkfksjtj.ycsjz=='付款时间'){
						this.htnr.sfksjtj.ycsjz=''
					}else if(this.htnr.sfkfksjtj.ycsjz=='付款条件'){
						this.htnr.sfksjtj.ycsjz=''
					}
				}
			},
			zlqkchange(){
				if(this.htnr.zlqk.ycsjz != ""){
					if(this.htnr.zlqk.ycsjz=='甲方未将该房屋出租'){
						this.htnr.jfczqksm.ycsjz=''
					}
				}
			},

			checkAll() {
			      // 判断全选复选框是否选中
			      if (this.checkedAll) {
			        // 如果全选复选框被选中,则重新给选项复选框赋值,即选中所有的选项复选框
			        this.checkedItem = this.checkedAttr;
					this.htnr.fwlxsx.ycsjz='（一）（二）（三）（四）（五）';
			      } else {
			        // 如果全选复未选框被选中,则设置为空值,即未选中所有的选项复选框
			        this.checkedItem = [];
					this.htnr.fwlxsx.ycsjz='';
			      }
			},
			//房屋交付手续
			checkItem1(e){
				if(e){
					if(this.htnr.fwlxsx.ycsjz.indexOf(e)==-1){
						this.htnr.fwlxsx.ycsjz+=e
					}
				}else{
					console.log(this.htnr.fwlxsx.ycsjz)
					this.htnr.fwlxsx.ycsjz=this.htnr.fwlxsx.ycsjz.replace(/（一）/,'')
				}
			},
			checkItem2(e){
				if(e){
					if(this.htnr.fwlxsx.ycsjz.indexOf(e)==-1){
						this.htnr.fwlxsx.ycsjz+=e
					}
				}else{
					this.htnr.fwlxsx.ycsjz=this.htnr.fwlxsx.ycsjz.replace(/（二）/,'')
				}
			},
			checkItem3(e){
				if(e){
					if(this.htnr.fwlxsx.ycsjz.indexOf(e)==-1){
						this.htnr.fwlxsx.ycsjz+=e
					}
				}else{
					this.htnr.fwlxsx.ycsjz=this.htnr.fwlxsx.ycsjz.replace(/（三）/,'')
				}
			},
			checkItem4(e){
				if(e){
					if(this.htnr.fwlxsx.ycsjz.indexOf(e)==-1){
						this.htnr.fwlxsx.ycsjz+=e
					}
				}else{
					this.htnr.fwlxsx.ycsjz=this.htnr.fwlxsx.ycsjz.replace(/（四）/,'')
				}
			},
			checkItem5(e){
				if(e){
					if(this.htnr.fwlxsx.ycsjz.indexOf(e)==-1){
						this.htnr.fwlxsx.ycsjz+=e
					}
				}else{
					this.htnr.fwlxsx.ycsjz=this.htnr.fwlxsx.ycsjz.replace(/（五）/,'')
					this.htnr.fwlxsxbc.ycsjz=''
				}
			},
			reset() {
				this.$refs.form_cqclf.reset();
			},
			validate() {
				return this.$refs.form_cqclf.validate();
			},
			srcollInput(){
				return this.$bit.validateScroll(this.$refs.form_cqclf)
			},
			htdjjgRules(htjg){
				if(this.htnr.cjjg.ycsjz !=""){
					//let alljg=Number(this.htnr.dj.ycsjz=''?0:this.htnr.dj.ycsjz)+Number(this.htnr.sfkje.ycsjz=''?0:this.htnr.sfkje.ycsjz)+Number(this.htnr.dkje.ycsjz=''?0:this.htnr.dkje.ycsjz);
					let alljg=(Number(this.htnr.dj.ycsjz=''?0:this.htnr.dj.ycsjz)*1000+Number(this.htnr.sfkje.ycsjz=''?0:this.htnr.sfkje.ycsjz)*1000+Number(this.htnr.dkje.ycsjz=''?0:this.htnr.dkje.ycsjz)*1000)/1000;
					if(Number(alljg) != Number(this.htnr.cjjg.ycsjz=''?0:this.htnr.cjjg.ycsjz)){
						return [...this.formRules.moneyRules, ...this.formRules.htjgJYbn(Number(htjg),Number(this.htnr.cjjg.ycsjz)),
						...this.formRules.htdjjgJYbn(Number(this.htnr.cjjg.ycsjz),Number(alljg))];
					}else{
						return [...this.formRules.moneyRules];
					}
				}else{
					return [...this.formRules.moneyRules];
				}
			},
			//组合贷款金额校验
			htggjjgRules(htjg){
				if(this.htnr.dkje.ycsjz !=""){
					let gjjjg=(Number(this.htnr.gjjdkje.ycsjz=''?0:this.htnr.gjjdkje.ycsjz)*1000+Number(this.htnr.sydkje.ycsjz=''?0:this.htnr.sydkje.ycsjz)*1000)/1000;
					if(Number(gjjjg) != Number(this.htnr.dkje.ycsjz=''?0:this.htnr.dkje.ycsjz)){
						return [...this.formRules.moneyRules, ...this.formRules.htjgJYbn(Number(htjg),Number(this.htnr.cjjg.ycsjz)),
						...this.formRules.htgjjjgJYbn(Number(this.htnr.dkje.ycsjz),Number(gjjjg))];
					}else{
						return [...this.formRules.moneyRules];
					}
				}else{
					return [...this.formRules.moneyRules];
				}
			},
			
			htjgRules(htjg){
				if(this.htnr.cjjg.ycsjz !=""){
					return [...this.formRules.moneyRules, ...this.formRules.htjgJYbn(htjg,this.htnr.cjjg.ycsjz)];
				}else{
					return [...this.formRules.moneyRules];
				}
			},
			htjgRules2(htjg){
				if(this.htnr.cjjg.ycsjz !=""){
					return [...this.formRules.htjgJYbn(htjg,this.htnr.cjjg.ycsjz)];
				}else{
					return [];
				}
			},
			cjfschange(){
				if(this.htnr.cjfs.ycsjz != ""){
					if(this.htnr.cjfs.ycsjz=='自行成交'){
						this.htnr.jjjgbazsh.ycsjz=''
					}
				}
			},
			fwfechange(){
				if(this.htnr.szfwfe.ycsjz != ""){
					if(this.htnr.szfwfe.ycsjz=='100%'){
						this.htnr.szfwfeqt.ycsjz=''
					}
				}
			},
			dydjzxydchange(){ 
				if(this.htnr.dydjzxyd.ycsjz != ""){
					if(this.htnr.dydjzxyd.ycsjz=='本合同签订后几日内'){
						this.htnr.dydjydsz2.ycsjz=''
						this.htnr.dydjydsz3.ycsjz=''
						this.htnr.dydjydsz4.ycsjz=''
					}else if(this.htnr.dydjzxyd.ycsjz=='乙方按揭贷款审批通过之日起几日内'){
						this.htnr.dydjydsz1.ycsjz=''
						this.htnr.dydjydsz3.ycsjz=''
						this.htnr.dydjydsz4.ycsjz=''
					}else if(this.htnr.dydjzxyd.ycsjz=='某年某月某日前'){
						this.htnr.dydjydsz1.ycsjz=''
						this.htnr.dydjydsz2.ycsjz=''
						this.htnr.dydjydsz4.ycsjz=''
					}else if(this.htnr.dydjzxyd.ycsjz=='其他'){
						this.htnr.dydjydsz1.ycsjz=''
						this.htnr.dydjydsz2.ycsjz=''
						this.htnr.dydjydsz3.ycsjz=''
					}
				}
			},
			hjqyydchange(){   
				if(this.htnr.hjqyyd.ycsjz != ""){
					if(this.htnr.hjqyyd.ycsjz=='房屋交付前'){
						this.htnr.hjqyydsz2.ycsjz=''
						this.htnr.hjqyydsz3.ycsjz=''
						this.htnr.hjqyydsz4.ycsjz=''
					}else if(this.htnr.hjqyyd.ycsjz=='房屋办理权属转移登记后几日内'){
						this.htnr.hjqyydsz3.ycsjz=''
						this.htnr.hjqyydsz4.ycsjz=''
					}else if(this.htnr.hjqyyd.ycsjz=='某年某月某日前'){
						this.htnr.hjqyydsz2.ycsjz=''
						this.htnr.hjqyydsz4.ycsjz=''
					}else if(this.htnr.hjqyyd.ycsjz=='其他'){
						this.htnr.hjqyydsz2.ycsjz=''
						this.htnr.hjqyydsz3.ycsjz=''
					}
				}
			},
			ycxfkChange(){
				if(this.htnr.ycxfkyd.ycsjz != ""){
					if(this.htnr.ycxfkyd.ycsjz=='某年某月某日前'){
						this.htnr.ycxfktjsz2.ycsjz=''
						this.htnr.ycxfktjsz3.ycsjz=''
					}else if(this.htnr.ycxfkyd.ycsjz=='本合同签订后几日内'){
						this.htnr.ycxfktjsz1.ycsjz=''
						this.htnr.ycxfktjsz3.ycsjz=''
					}else if(this.htnr.ycxfkyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'){
						this.htnr.ycxfktjsz1.ycsjz=''
						this.htnr.ycxfktjsz2.ycsjz=''
						this.htnr.ycxfktjsz3.ycsjz=''
					}else if(this.htnr.ycxfkyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'){
						this.htnr.ycxfktjsz1.ycsjz=''
						this.htnr.ycxfktjsz2.ycsjz=''
						this.htnr.ycxfktjsz3.ycsjz=''
					}else if(this.htnr.ycxfkyd.ycsjz=='其他'){
						this.htnr.ycxfktjsz1.ycsjz=''
						this.htnr.ycxfktjsz2.ycsjz=''
					}
				}
			},
			dkwpChange(){
				if(this.htnr.dkwpyd.ycsjz != ""){
					if(this.htnr.dkwpyd.ycsjz=='某年某月某日前'){
						this.htnr.dkwpydsz2.ycsjz=''
					}else if(this.htnr.dkwpyd.ycsjz=='甲乙双方办理权属转移登记前'){
						this.htnr.dkwpydsz1.ycsjz=''
						this.htnr.dkwpydsz2.ycsjz=''
					}else if(this.htnr.dkwpyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'){
						this.htnr.dkwpydsz1.ycsjz=''
						this.htnr.dkwpydsz2.ycsjz=''
					}else if(this.htnr.dkwpyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'){
						this.htnr.dkwpydsz1.ycsjz=''
						this.htnr.dkwpydsz2.ycsjz=''
					}else if(this.htnr.dkwpyd.ycsjz=='其他'){
						this.htnr.dkwpydsz1.ycsjz=''
					}
				}
			},
			dkfsfkChange(){
				if(this.htnr.sfkfkyd.ycsjz != ""){
					if(this.htnr.sfkfkyd.ycsjz=='某年某月某日前'){
						this.htnr.sfkfkydsz2.ycsjz=''
						this.htnr.sfkfkydsz3.ycsjz=''
					}else if(this.htnr.sfkfkyd.ycsjz=='本合同签订后几日内'){
						this.htnr.sfkfkydsz1.ycsjz=''
						this.htnr.sfkfkydsz3.ycsjz=''
					}else if(this.htnr.sfkfkyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且取得权属转移登记受理通知单后）'){
						this.htnr.sfkfkydsz1.ycsjz=''
						this.htnr.sfkfkydsz2.ycsjz=''
						this.htnr.sfkfkydsz3.ycsjz=''
					}else if(this.htnr.sfkfkyd.ycsjz=='甲乙双方办理权属转移登记手续当日内（且乙方取得不动产权证后）'){
						this.htnr.sfkfkydsz1.ycsjz=''
						this.htnr.sfkfkydsz2.ycsjz=''
						this.htnr.sfkfkydsz3.ycsjz=''
					}else if(this.htnr.sfkfkyd.ycsjz=='其他'){
						this.htnr.sfkfkydsz1.ycsjz=''
						this.htnr.sfkfkydsz2.ycsjz=''
					}
				}
			},
			ykfkChange(){ 
				if(this.htnr.ykfkyd.ycsjz != ""){
					if(this.htnr.ykfkyd.ycsjz=='某年某月某日前'){
						this.htnr.ykfkydsz2.ycsjz=''
						this.htnr.ykfkydsz3.ycsjz=''
					}else if(this.htnr.ykfkyd.ycsjz=='本合同签订后几日内'){
						this.htnr.ykfkydsz1.ycsjz=''
						this.htnr.ykfkydsz3.ycsjz=''
					}else if(this.htnr.ykfkyd.ycsjz=='甲乙双方办理权属转移登记手续前'){
						this.htnr.ykfkydsz1.ycsjz=''
						this.htnr.ykfkydsz2.ycsjz=''
						this.htnr.ykfkydsz3.ycsjz=''
					}else if(this.htnr.ykfkyd.ycsjz=='甲乙双方办理权属转移登记且抵押登记完成后'){
						this.htnr.ykfkydsz1.ycsjz=''
						this.htnr.ykfkydsz2.ycsjz=''
						this.htnr.ykfkydsz3.ycsjz=''
					}else if(this.htnr.ykfkyd.ycsjz=='其他'){
						this.htnr.ykfkydsz1.ycsjz=''
						this.htnr.ykfkydsz2.ycsjz=''
					}
				}
			},
			zydjtjchange(){  
				if(this.htnr.zydjblyd.ycsjz != ""){
					if(this.htnr.zydjblyd.ycsjz=='乙方贷款审批通过后几日内'){
						this.htnr.zydjblydsz2.ycsjz=''
						this.htnr.zydjblydsz3.ycsjz=''
						this.htnr.zydjblydsz4.ycsjz=''
						this.htnr.zydjblydsz5.ycsjz=''
						this.htnr.zydjblydsz6.ycsjz=''
					}else if(this.htnr.zydjblyd.ycsjz=='甲方抵押登记注销后几日内'){
						this.htnr.zydjblydsz1.ycsjz=''
						this.htnr.zydjblydsz3.ycsjz=''
						this.htnr.zydjblydsz4.ycsjz=''
						this.htnr.zydjblydsz5.ycsjz=''
						this.htnr.zydjblydsz6.ycsjz=''
					}else if(this.htnr.zydjblyd.ycsjz=='乙方贷款审批通过且甲方抵押登记注销后几日内'){
						this.htnr.zydjblydsz1.ycsjz=''
						this.htnr.zydjblydsz2.ycsjz=''
						this.htnr.zydjblydsz4.ycsjz=''
						this.htnr.zydjblydsz5.ycsjz=''
						this.htnr.zydjblydsz6.ycsjz=''
					}else if(this.htnr.zydjblyd.ycsjz=='本合同签订后几日内'){
						this.htnr.zydjblydsz1.ycsjz=''
						this.htnr.zydjblydsz2.ycsjz=''
						this.htnr.zydjblydsz3.ycsjz=''
						this.htnr.zydjblydsz5.ycsjz=''
						this.htnr.zydjblydsz6.ycsjz=''
					}else if(this.htnr.zydjblyd.ycsjz=='某年某月某日前'){
						this.htnr.zydjblydsz1.ycsjz=''
						this.htnr.zydjblydsz2.ycsjz=''
						this.htnr.zydjblydsz3.ycsjz=''
						this.htnr.zydjblydsz4.ycsjz=''
						this.htnr.zydjblydsz6.ycsjz=''
					}else if(this.htnr.zydjblyd.ycsjz=='其他'){
						this.htnr.zydjblydsz1.ycsjz=''
						this.htnr.zydjblydsz2.ycsjz=''
						this.htnr.zydjblydsz3.ycsjz=''
						this.htnr.zydjblydsz4.ycsjz=''
						this.htnr.zydjblydsz5.ycsjz=''
					}
				}
			},
			fwjfchange(){ 
				if(this.htnr.fwjfyd.ycsjz != ""){
					if(this.htnr.fwjfyd.ycsjz=='甲方收齐房款后几天内'){
						this.htnr.fwjfydsz2.ycsjz=''
						this.htnr.fwjfydsz3.ycsjz=''
						this.htnr.fwjfydsz4.ycsjz=''
					}else if(this.htnr.fwjfyd.ycsjz=='甲乙双方办理权属转移登记手续后几天内'){
						this.htnr.fwjfydsz1.ycsjz=''
						this.htnr.fwjfydsz3.ycsjz=''
						this.htnr.fwjfydsz4.ycsjz=''
					}else if(this.htnr.fwjfyd.ycsjz=='某年某月某日前'){
						this.htnr.fwjfydsz1.ycsjz=''
						this.htnr.fwjfydsz2.ycsjz=''
						this.htnr.fwjfydsz4.ycsjz=''
					}else if(this.htnr.fwjfyd.ycsjz=='其他'){
						this.htnr.fwjfydsz1.ycsjz=''
						this.htnr.fwjfydsz2.ycsjz=''
						this.htnr.fwjfydsz3.ycsjz=''
					}
				}
			},
			dyqkchange(){
				if(this.htnr.dyqk.ycsjz != ""){
					if(this.htnr.dyqk.ycsjz=='该房屋未设定抵押权'){
						this.htnr.dyqr.ycsjz=''
						this.htnr.sddyclfs.ycsjz=''
						this.htnr.dydjzxrq.ycsjz=''
						this.htnr.sddyqt.ycsjz=''
					}
				}
			},
			sfcdfschange(){
				if(this.htnr.sfcdfs.ycsjz != ""){
					if(this.htnr.sfcdfs.ycsjz=='由甲方一并承担'){
						this.htnr.gzcdsm.ycsjz=''
					}else if(this.htnr.sfcdfs.ycsjz=='由乙方一并承担'){
						this.htnr.gzcdsm.ycsjz=''
					}else if(this.htnr.sfcdfs.ycsjz=='由甲乙双方按照相关法律规定承担'){
						this.htnr.gzcdsm.ycsjz=''
					}
				}
			},
			fwqdfschange(){
				if(this.htnr.mffwqdfs.ycsjz != ""){
					if(this.htnr.mffwqdfs.ycsjz !='其他'){
						this.htnr.fwqtqdfs.ycsjz=''
					}
				}
			},
			zyjjfschange(){
				if(this.htnr.zyjjfs.ycsjz != ""){
					if(this.htnr.zyjjfs.ycsjz=='向人民法院起诉'){
						this.htnr.zyjjfsqt.ycsjz=''
					}else if(this.htnr.zyjjfs.ycsjz=='向重庆仲裁委员会申请仲裁'){
						this.htnr.zyjjfsqt.ycsjz=''
					}
				}
			},
			dkfschange(){
				if(this.htnr.dkfs.ycsjz != ""){
					// this.clfthis.modulesData.jd_ql.syq.forEach(item=>{
					// 	item.sfkje = this.htnr.dkfs.ycsjz
					// })
					if(this.htnr.dkfs.ycsjz=='商业贷款'){
						this.htnr.qtdkfs.ycsjz=''
						this.htnr.sydkje.ycsjz=''
						this.htnr.gjjdkje.ycsjz=''
					}else if(this.htnr.dkfs.ycsjz=='公积金贷款'){
						this.htnr.qtdkfs.ycsjz=''
						this.htnr.sydkje.ycsjz=''
						this.htnr.gjjdkje.ycsjz=''
					}
				}
			},
			sddyclfschange(){
				if(this.htnr.sddyclfs.ycsjz != ""){ 
					if(this.htnr.sddyclfs.ycsjz=='需办理抵押权注销登记'){
						this.htnr.sddyqt.ycsjz=''
					}else if(this.htnr.sddyclfs.ycsjz=='需办理抵押权注销登记'){
						this.htnr.dydjzxrq.ycsjz=''
						this.htnr.sddyqt.ycsjz=''
					}else if(this.htnr.sddyclfs.ycsjz=='其它'){
						this.htnr.dydjzxrq.ycsjz=''
					}
				}
			},
			zydjsqrchange(){
				if(this.htnr.zydjsqr.ycsjz != ""){ 
					if(this.htnr.zydjsqr.ycsjz=='甲乙双方共同'){
						this.htnr.zydjsqrqtqksm.ycsjz=''
					}
				}
			},

			jfwychange(){
				if(this.htnr.jfwyzr.ycsjz != ""){
					if(this.htnr.jfwyzr.ycsjz=='其它'){
						this.htnr.jfwyrq.ycsjz=''
						this.htnr.jfwyjbl.ycsjz=''
						this.htnr.jftfrq.ycsjz=''
						this.htnr.jftfwyj.ycsjz=''
						this.htnr.jftfwyjbl.ycsjz=''
					}else{
						this.htnr.jfwyzrdez.ycsjz=''
					}
				}
			},
			yfwychange(){
				if(this.htnr.yfwyzr.ycsjz != ""){
					if(this.htnr.yfwyzr.ycsjz=='其它'){
						this.htnr.yfwyrq.ycsjz=''
						this.htnr.yfwyjbl.ycsjz=''
						this.htnr.yftfrq.ycsjz=''
						this.htnr.yftfwyj.ycsjz=''
						this.htnr.yftfwyjbl.ycsjz=''
					}else{
						this.htnr.yfwyzrdez.ycsjz=''
					}
				}
			},
			zydjwychange(){
				if(this.htnr.zydjwyqk.ycsjz != ""){
					if(this.htnr.zydjwyqk.ycsjz==1){
						this.wyzr1=true
						this.wyzrqt2=false
						this.htnr.zydjwyqkqt.ycsjz=''
					}else if(this.htnr.zydjwyqk.ycsjz==2){
						this.wyzr1=false
						this.wyzrqt2=true
						this.htnr.jftftzsrq.ycsjz=''
						this.htnr.jfzffkwyj.ycsjz=''
						this.htnr.jfzffkbl.ycsjz=''
						this.htnr.yftftzsrq.ycsjz=''
						this.htnr.yfzffkwyj.ycsjz=''
						this.htnr.yfzffkbl.ycsjz=''
					}
				}
			},
			jfwyzrdezchange(){
				if(this.htnr.jfwyzr.ycsjz != ""){
					if(this.htnr.jfwyzr.ycsjz=='1'){
						this.jfwyzr1=true
						this.jfwyzrqt=false
						this.htnr.jfwyzrdez.ycsjz=''
					}else if(this.htnr.jfwyzr.ycsjz=='2'){
						this.jfwyzr1=false
						this.jfwyzrqt=true
						this.htnr.jfwyrq.ycsjz=''
						this.htnr.jfwyjbl.ycsjz=''
						this.htnr.jftfrq.ycsjz=''
						this.htnr.jftfwyj.ycsjz=''
						this.htnr.jftfwyjbl.ycsjz=''
					}
				}
			},
			wsdkclfschange(){
				if(this.htnr.wsdkclfs.ycsjz != ""){
					if(this.htnr.wsdkclfs.ycsjz=='(1)'){
						this.dkwp1_Edit=true
						this.dkwp3_Edit=false
						this.htnr.wsdkqtyd.ycsjz=''
						this.htnr.wkthjzrq.ycsjz=''
						this.htnr.fwqsbgdjrq.ycsjz=''
						this.htnr.jfjzrq.ycsjz=''
						this.htnr.wsdkqtyd.ycsjz=''
					}else if(this.htnr.wsdkclfs.ycsjz=='(2)'){
						this.dkwp1_Edit=false
						this.dkwp3_Edit=false
						this.htnr.dkwpyd.ycsjz=''
						this.htnr.dkwpydsz1.ycsjz=''
						this.htnr.dkwpydsz2.ycsjz=''
						this.htnr.wsdkqtyd.ycsjz=''
						
						this.htnr.wkzfjzrq.ycsjz=''
						this.htnr.wsdkqtyd.ycsjz=''
					}else if(this.htnr.wsdkclfs.ycsjz=='(3)'){
						this.dkwp1_Edit=false
						this.dkwp3_Edit=true
						this.htnr.dkwpyd.ycsjz=''
						this.htnr.dkwpydsz1.ycsjz=''
						this.htnr.dkwpydsz2.ycsjz=''
						
						this.htnr.wkzfjzrq.ycsjz=''
						this.htnr.wkthjzrq.ycsjz=''
						this.htnr.fwqsbgdjrq.ycsjz=''
						this.htnr.jfjzrq.ycsjz=''
					}
				}
			},
			/* sddychange(){
				if(this.htnr.zydjwyqk.ycsjz != ""){
					if(this.htnr.zydjwyqk.ycsjz==1){
						this.htnr.zydjwyqkqt.ycsjz=''
					}else if(this.htnr.zydjwyqk.ycsjz==2){
						this.htnr.jftftzsrq.ycsjz=''
						this.htnr.jfzffkwyj.ycsjz=''
						this.htnr.jfzffkbl.ycsjz=''
						this.htnr.yftftzsrq.ycsjz=''
						this.htnr.yfzffkwyj.ycsjz=''
						this.htnr.yfzffkbl.ycsjz=''
					}
				}
			}, */
			fkfsChange() {
				if ( this.htnr.fkfs.ycsjz != "" ){
					if ( this.htnr.fkfs.ycsjz == "一次性付款" ) {
						this.htnr.fqkzfsj1.ycsjz = ""
						this.htnr.fqkzfje1.ycsjz = ""
						this.htnr.fqkzfsj2.ycsjz = ""
						this.htnr.fqkzfje2.ycsjz = ""
						this.htnr.fqkzfsj3.ycsjz = ""
						this.htnr.fqkzfje3.ycsjz = ""
						this.htnr.fkfsqt.ycsjz = ""
						this.htnr.sfksjtj.ycsjz = ""
						this.htnr.sfkje.ycsjz = ""
						this.htnr.dkje.ycsjz = ""
						this.htnr.yffksj.ycsjz = ""
						this.htnr.fqfkqs.ycsjz = ""
					}else if( this.htnr.fkfs.ycsjz == "分期付款" ){
						this.htnr.ycxfkje.ycsjz = ""
						this.htnr.sfksjtj.ycsjz = ""
						this.htnr.sfkje.ycsjz = ""
						this.htnr.dkje.ycsjz = ""
					}else if( this.htnr.fkfs.ycsjz == "贷款方式付款" ){
						this.htnr.ycxfkje.ycsjz = ""
						this.htnr.fqkzfsj1.ycsjz = ""
						this.htnr.fqkzfje1.ycsjz = ""
						this.htnr.fqkzfsj2.ycsjz = ""
						this.htnr.fqkzfje2.ycsjz = ""
						this.htnr.fqkzfsj3.ycsjz = ""
						this.htnr.fqkzfje3.ycsjz = ""
						this.htnr.fkfsqt.ycsjz = ""
						this.htnr.yffksj.ycsjz = ""
						this.htnr.fqfkqs.ycsjz = ""
					}
				}
			},
		}
	};
</script>
<style lang="scss" scoped>
	.modules-content {
		margin: 8px auto;
		position: relative;
	}
	input{
		height: 25px;
		border: none;
		border-bottom: 2px solid #ff5252;
		background-color: transparent;
		outline: none;
		width:25px;
		color:#000;
		font-weight: bold;
		font-size: 18px;
	}
	.smallInput {
		width: 100%;
		font-size:13px;
		color:#000;
		border-bottom: 1px solid rgba(0, 0, 0, 0.4);
	}
	.moresmallInput {
		width: 25%;
		font-size:13px;
		color:#000;
		border-bottom: 2px solid #ff5252;
	}
</style>
