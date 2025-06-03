<template>
	<!-- 资金监管 -->
	<div class="modules-div" v-if="show">
		<v-form ref="form_zjjg" lazy-validation>
			<!-- <v-btn v-if="zjjgxz&& (datainfo.zjjg && datainfo.zjjg.zjjgywbh)" style="margin-top: 4%;float: right;position: relative;left: 0%;" @click="printHt" fixed fab bottom right dark class="btn_fab_r_3" color="green">
				预览
			</v-btn> -->
			<v-btn v-if="zjjgxz&& (datainfo.zjjg && datainfo.zjjg.zjjgywbh)" style="margin-top: 4%;float: right;position: relative;left: 0%;" @click="printHt" fixed  bottom right dark  color="green">
				监管协议预览
			</v-btn>
			<div style="margin-left:13px;color:#ff5252;font-weight:bold">是否自愿接受资金监管</div>
			<v-radio-group v-model="firstval" @change="selectType(firstval)" :disabled="!canEdit('group')" dense style="margin-left:26px">
				<v-radio :value="item.value" v-for="(item,i) in zyzjjg" :key="i" color="red">
					<template v-slot:label>
						<div><strong class="error--text">{{item.text}}</strong></div>
					</template>
				</v-radio>
			</v-radio-group>
			<template v-if="zjjgxz">
				<div class="modules-content">
					<v-card  outlined>
						<v-card-text class="pa-1 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<template >
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											:disabled="!canEdit()"
											:required="required"
											label="监管银行" 
											v-model="datainfo.zjjg.jgxx.dwxh"
											:items="jgyhData"
											itemText="dwqch"
											itemValue="dwxh"
											:rules="required?formRules.NOEmpty:[]"
											:noDefault='true'
											@change="yhChange"
										></bit-select>
									</v-col>
									<v-col v-if="(ywdy.hddy.sjywmc.indexOf('抵')<0||versionType.indexOf('重庆')<0)&&ywdy.hddy.sjywmc.indexOf('变更')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input
                                            :disabled="!canEdit()"
                                            :required="required"
                                            auto-grow 
                                            uppercase
											v-if="ywdy.hddy.sjywmc.indexOf('存量房资金监管变更')<0"
                                            label="监管金额" 
                                            suffix="元"
                                            v-model="datainfo.zjjg.jgxx.cjjg"
                                            :rules="required?formRules.moneyRules:[]"
                                            @blur="jgpd"
                                        ></bit-input>
									</v-col>
									<!-- 变更业务的数据 -->
									<v-col v-if="ywdy.hddy.sjywmc.indexOf('变更')>=0&&versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									    <bit-input 
										    v-if="datainfo.hd.clfzjjgSfjgajk!=null"
                                            :disabled="!caneditinfo"
                                            :required="required"
                                            auto-grow 
                                            uppercase
                                            label="首付款监管金额" 
                                            suffix="元"
                                            v-model="clfskfje"
                                            :rules="required?formRules.moneyRules:[]"
                                            @blur="jgpd3"
                                        ></bit-input>
										<bit-input
                                            :disabled="!caneditinfo"
                                            :required="required"
                                            auto-grow 
                                            uppercase
											v-else
                                            label="监管金额" 
                                            suffix="元"
                                            v-model="datainfo.zjjg.jgxx.cjjg"
                                            :rules="required?formRules.moneyRules:[]"
                                            @blur="jgpd2"
                                        ></bit-input>
									</v-col>
									<v-col v-if="ywdy.hddy.sjywmc.indexOf('变更')>=0&&versionType.indexOf('重庆')>=0&&datainfo.hd.clfzjjgSfjgajk!=null" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-select
										    :disabled="!caneditinfo"
                                            :required="required"
                                            auto-grow 
                                            uppercase
                                            label="是否监管按揭款" 
                                            v-model="datainfo.hd.clfzjjgSfjgajk"
                                            :rules="required?formRules.NOEmpty:[]"
                                            :items="$selectList.boolean" 
											item-text="dickey" 
											item-value="dicvalue"
											:noDefault='true'
                                        ></bit-select>
									</v-col>
                                    <!-- 抵押业务的数据 -->
									<v-col v-if="ywdy.hddy.sjywmc.indexOf('抵')>=0&&versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input 
                                            :disabled="!canEdit()"
                                            :required="required"
                                            auto-grow 
                                            uppercase
                                            label="首付款监管金额" 
                                            suffix="元"
                                            v-model="clfskfje"
                                            :rules="required?formRules.moneyRules:[]"
                                            @blur="jgpd"
                                        ></bit-input>
									</v-col>
									<v-col v-if="ywdy.hddy.sjywmc.indexOf('抵')>=0&&versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-select
                                            :disabled="!canEdit()"
                                            :required="required"
                                            auto-grow 
                                            uppercase
                                            label="是否监管按揭款" 
                                            v-model="datainfo.hd.clfzjjgSfjgajk"
                                            :rules="required?formRules.NOEmpty:[]"
                                            :items="$selectList.boolean" 
											item-text="dickey" 
											item-value="dicvalue"
											:noDefault='true'
                                        ></bit-select>
									</v-col>
									<v-col v-if="versionType.indexOf('重庆')>=0"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date
											:disabled="!caneditinfo"
											:required="required"
											auto-grow 
											:label="'约定交款日期'"
											v-model="datainfo.hd.zjjgydjkrq"
											:rules="formRules.NOEmpty"
											color="success"
											:today="false"
											:allowed-dates="dateRuler.allowedDate"
										>
										</bit-date>
									</v-col>

									<v-col v-if="versionType.indexOf('连云港')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											label="监管账号户名" 
											v-model="jgzhmc"
											v-if="versionType.indexOf('重庆')>=0"
											auto-grow
										></bit-input>
										<bit-input
										    v-else
											:disabled="true"
											label="监管账号户名" 
											v-model="datainfo.zjjg.jgzhmc"
											auto-grow
										></bit-input>
									</v-col>
									<v-col v-if="versionType.indexOf('连云港')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<!-- 重庆要求展示监管主账户 由后台维护数据 -->
										<bit-input
										    v-if="versionType.indexOf('重庆')>=0"
											:disabled="true"
											label="监管账号" 
											v-model="jgzzh"
											auto-grow
										></bit-input>
										<bit-input
										    v-else
											:disabled="true"
											label="监管账号" 
											v-model="datainfo.zjjg.jgzzh"
											auto-grow
										></bit-input>
									</v-col>
									<v-col v-if="versionType.indexOf('连云港')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											label="监管账号余额" 
											v-model="datainfo.zjjg.zzhye"
											auto-grow 
											uppercase
											suffix="元"
										></bit-input>
									</v-col>
									<v-col v-if="versionType.indexOf('连云港')<0&&datainfo.zjjg.ykje&&(datainfo.zjjg.ykje+'')!='0'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											label="已用监管金额" 
											v-model="datainfo.zjjg.ykje"
											auto-grow 
											uppercase
											suffix="元"
										></bit-input>
									</v-col>

									<v-col v-if="versionType.indexOf('北海')>=0&&lb.indexOf('测试')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input  disabled label="自有资金"  v-model="zyzj" ></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" v-if="versionType.indexOf('重庆')<0&&versionType.indexOf('邢台')<0" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											label="利息金额" 
											v-model="datainfo.zjjg.lxje"
											auto-grow 
											uppercase
											suffix="元"
										></bit-input>
									</v-col>

								</template>
								<template v-if="yd_gr_data.length>0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											:disabled="!canEdit()"
											:required="required"
											:label="'卖方开户名称'" 
											v-model="datainfo.zjjg.ydzhxx.grqch"
											:items="yd_gr_data"
											itemText="grqch"
											itemValue="grqch"
											:rules="required?formRules.NOEmpty:[]"
											noDefault
											:append-icon="'mdi-camera'"
											@click:append="ydBank"
											@change="ydChange"
										></bit-select>
									</v-col>
									<v-col   class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!canEdit('变更')"
											:required="required"
											auto-grow 
											:label="'卖方储蓄卡号'"  
											v-model="datainfo.zjjg.ydzhxx.yhzh"
										    :rules="sellerRulers"
											:loading='!loading_seller'
											maxlength="20"
											@change='changeInfo'
											@input="changekahao('yd')"
											color="success"
											:hint="'此结算账户用于卖方在资金监管业务正常完结时收取监管资金'"
										></bit-input>
									</v-col> 
									<v-col class="pa-0 px-2"  @click="showbankdialogFn('seller')" v-if="versionType.indexOf('重庆')>=0"  cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="!canEdit()"
											:required="required"
											auto-grow 
											:label="'卖方开卡银行'"  
											v-model="datainfo.zjjg.ydzhxx.khyh"
											:rules="sellerRulers"
											:loading='!loading_seller'
											readonly
											color="success"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2"  @click="showbankdialogFn('seller')" v-else-if="versionType.indexOf('北海')>=0||versionType.indexOf('邢台')>=0"  cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="!canEdit('变更')"
											:required="required"
											auto-grow 
											:label="'卖方开卡银行'"  
											v-model="datainfo.zjjg.ydzhxx.khyh"
											:rules="sellerRulers"
											:loading='!loading_seller'
											readonly
											color="success"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" v-else cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="!canEdit('变更')"
											:required="required"
											auto-grow 
											:label="'卖方开卡银行'" 
											maxlength="50" 
											v-model="datainfo.zjjg.ydzhxx.khyh"
											:rules="formRules.NOEmpty"
											color="success"
										></bit-input>
									</v-col>
								</template>
								<template v-if="jd_gr_data.length>0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											:disabled="!canEdit()"
											:required="required"
											:label="'买方开户名称'"
											v-model="datainfo.zjjg.jdzhxx.grqch"
											:items="jd_gr_data"
											itemText="grqch"
											itemValue="grqch"
											:rules="required?formRules.NOEmpty:[]"
											noDefault
											@change="jdChange"
											:append-icon="'mdi-camera'"
											@click:append="jdBank"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!canEdit('变更')"
											:required="required"
											auto-grow 
											:label="'买方储蓄卡号'"
											v-model="datainfo.zjjg.jdzhxx.yhzh"
											:rules="buyersRulers"
											:loading='!loding_Buyers'
											@change='changeInfo'
											@input="changekahao('jd')"
											maxlength="20"
											color="success"
											:hint="'此结算账户用于买方向监管账户划付监管资金,以及监管解除时接收回退的监管资金'"
										></bit-input>
									</v-col>
									<v-col v-if="versionType.indexOf('重庆')>=0" @click="showbankdialogFn('buy')"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!canEdit()"
											:required="required"
											auto-grow 
											:label="'买方开卡银行'"
											v-model="datainfo.zjjg.jdzhxx.khyh"
											:rules="buyersRulers"
											:loading='!loding_Buyers'
											color="success"
											readonly
											:append-icon="($bit.deviceType=='PC'&&grInfo.dqdwlb.indexOf('资规') == -1&&grInfo.dqdwlb.indexOf('住建') == -1)?'':'mdi-camera'"
										>
										</bit-input>
									</v-col>
									<v-col v-else-if="versionType.indexOf('北海')>=0||versionType.indexOf('邢台')>=0" @click="showbankdialogFn('buy')"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!canEdit('变更')"
											:required="required"
											auto-grow 
											:label="'买方开卡银行'"
											v-model="datainfo.zjjg.jdzhxx.khyh"
											:rules="buyersRulers"
											:loading='!loding_Buyers'
											color="success"
											readonly
											:append-icon="($bit.deviceType=='PC'&&grInfo.dqdwlb.indexOf('资规') == -1&&grInfo.dqdwlb.indexOf('住建') == -1)?'':'mdi-camera'"
										>
										</bit-input>
									</v-col>
									<v-col v-else  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!canEdit('变更')"
											:required="required"
											auto-grow 
											:label="'买方开卡银行'"
											v-model="datainfo.zjjg.jdzhxx.khyh"
											:rules="formRules.NOEmpty"
											maxlength="50"
											color="success"
										>
										</bit-input>
									</v-col>
								</template>	
								<!-- <v-col v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select
										:disabled="!canEdit()"
										:required="required"
										auto-grow 
										uppercase
										label="是否带抵押交易" 
										v-model="datainfo.hd.zjjgcqddyjy"
										:rules="required?formRules.NOEmpty:[]"
										:items="$selectList.boolean" 
										item-text="dickey" 
										item-value="dicvalue"
										:noDefault='true'
									></bit-select>
								</v-col> -->
								<v-col v-if="datainfo.hd.zjjgcqddyjy==1&&versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input
										:disabled="!canEdit()"
                                        :required="required"
										label="原还款银行" 
										v-model="datainfo.hd.zjjgcqyhkyh"
										auto-grow 
									></bit-input>
								</v-col>
								<v-col v-if="datainfo.hd.zjjgcqddyjy==1&&versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input
										:disabled="!canEdit()"
                                        :required="required"
										label="还款银行账号" 
										v-model="datainfo.hd.zjjgcqyhkyhzh"
										auto-grow 
									></bit-input>
								</v-col>
								<v-col v-if="ywdy.hddy.sjywmc.indexOf('退款')>0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input 
                                    disabled
                                    label='退款金额'
                                    v-model="tuikuandata.hd.clfzjjgtkcjjg"
                                    suffix="元"
                                ></bit-input>
                            </v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</template>
			<v-card outlined v-if="versionType.indexOf('重庆')>=0&&datainfo.hd.sjywmc!='存量房资金监管'">
               <v-card-text>
				<v-row >
						<v-col   class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-select
								:disabled="!canEdit()" 
								noDefault
								:required="canEdit()" 
								auto-grow 
								label="是否带抵押过户" 
								v-model="sfddygh" 
								:items="$selectList.boolean" 
								itemValue="dicvalue"  
								itemText="dickey" 
								:rules="canEdit()?formRules.NOEmpty:[]"
								@change="changedy"
							></bit-select>
						</v-col>
						<v-col v-if="sfddygh==1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<!-- <bit-input
								:disabled="!canEdit()" 
								auto-grow 
								:required="(canEdit())"
								label="原还款银行名称" 
								:rules="formRules.NOEmpty"
								maxlength="200"
								v-model="datainfo.hd.mortgageInfo.grqc"
							></bit-input> -->
							<bit-select
								:disabled="!canEdit()"
								:required="required"
								label="原还款银行名称" 
								v-model="datainfo.hd.mortgageInfo.ydyqrmc"
								:items="jgyhData"
								itemText="dwqch"
								itemValue="dwqch"
								:rules="formRules.NOEmpty"
								:noDefault='true'
							></bit-select>
						</v-col>
						<v-col v-if="sfddygh==1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input
								:disabled="!canEdit()" 
								auto-grow 
								:required="(canEdit())"
								label="原贷款合同号" 
								:rules="formRules.NOEmpty"
								maxlength="200"
								v-model="datainfo.hd.mortgageInfo.ydkhtbh"
							></bit-input>
						</v-col>

						<v-col v-if="sfddygh==1&&datainfo.hd.hdmc!='申请'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input
								:disabled="!canEdit()" 
								auto-grow 
								:required="(canEdit())"
								label="原贷款合同总金额" 
								:rules="formRules.NOEmpty"
								maxlength="200"
								suffix="元"
								v-model="datainfo.hd.mortgageInfo.jkbj"
							></bit-input>
						</v-col>
						<v-col v-if="sfddygh==1&&datainfo.hd.hdmc!='申请'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input
								:disabled="!canEdit()" 
								auto-grow 
								:required="(canEdit())"
								label="贷款起始日期" 
								:rules="formRules.NOEmpty"
								maxlength="200"
								v-model="datainfo.hd.mortgageInfo.qssj"
							></bit-input>
						</v-col>
						<v-col v-if="sfddygh==1&&datainfo.hd.hdmc!='申请'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input
								:disabled="!canEdit()" 
								auto-grow 
								:required="(canEdit())"
								label="贷款结束日期" 
								:rules="formRules.NOEmpty"
								maxlength="200"
								v-model="datainfo.hd.mortgageInfo.zzsj"
							></bit-input>
						</v-col>
						<v-col v-if="sfddygh==1&&datainfo.hd.hdmc!='申请'"   class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-select
								disabled
								noDefault
								auto-grow 
								label="是否同意带抵押过户" 
								v-model="ydyghxx.SFTYDDYGH" 
								:items="$selectList.boolean" 
								itemValue="dicvalue"  
								itemText="dickey" 
								
							></bit-select>
						</v-col>
						<v-col v-if="sfddygh==1&&datainfo.hd.hdmc!='申请'"   class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-select
								disabled
								noDefault
								auto-grow 
								label="贷款是否结清" 
								v-model="ydyghxx.DKSFJQ" 
								:items="$selectList.boolean" 
								itemValue="dicvalue"  
								itemText="dickey" 
							></bit-select>
						</v-col>
						<v-col v-if="sfddygh==1&&datainfo.hd.hdmc!='申请'"   class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-select
								disabled
								noDefault
								auto-grow 
								label="原抵押业务是否注销" 
								v-model="ydyghxx.YDYYWSFZX" 
								:items="$selectList.boolean" 
								itemValue="dicvalue"  
								itemText="dickey" 
							></bit-select>
						</v-col>
				</v-row>
			    </v-card-text>
		    </v-card>
			<v-card outlined v-if="versionType.indexOf('重庆')>=0&&datainfo.hd.sjywmc=='存量房资金监管'">
				<v-card-text>
				<v-row>
						<v-col  cols="12" sm="12" md="6" lg="4">
							<bit-select
								:disabled="!canEdit()" 
								noDefault
								:required="canEdit()" 
								auto-grow 
								label="是否带抵押过户" 
								v-model="sfddygh" 
								:items="$selectList.boolean" 
								itemValue="dicvalue"  
								itemText="dickey" 
								:rules="canEdit()?formRules.NOEmpty:[]"
								@change="changedy"
							></bit-select>
						</v-col>
						<v-col v-if="sfddygh==1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<!-- <bit-input
								:disabled="!canEdit()" 
								auto-grow 
								:required="(canEdit())"
								label="原还款银行名称" 
								:rules="formRules.NOEmpty"
								maxlength="200"
								v-model="datainfo.hd.mortgageInfo.grqc"
							></bit-input> -->
							<bit-select
								:disabled="!canEdit()"
								:required="required"
								label="原还款银行名称" 
								v-model="maimaidata.hd.mortgageInfo.ydyqrmc"
								:items="jgyhData"
								itemText="dwqch"
								itemValue="dwqch"
								:rules="formRules.NOEmpty"
								:noDefault='true'
						
							></bit-select>
						</v-col>
						<v-col v-if="sfddygh==1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input
								:disabled="!canEdit()" 
								auto-grow 
								:required="(canEdit())"
								label="原贷款合同号" 
								:rules="formRules.NOEmpty"
								maxlength="200"
								v-model="maimaidata.hd.mortgageInfo.ydkhtbh"
							></bit-input>
						</v-col>

						<v-col v-if="sfddygh==1&&maimaidata.hd.hdmc!='申请'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input
								disabled
								auto-grow 
								:required="(canEdit())"
								label="原贷款合同总金额" 
								:rules="formRules.NOEmpty"
								maxlength="200"
								suffix="元"
								v-model="maimaidata.hd.mortgageInfo.jkbj"
							></bit-input>
						</v-col>
						<v-col v-if="sfddygh==1&&maimaidata.hd.hdmc!='申请'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input
								disabled
								auto-grow 
								:required="(canEdit())"
								label="贷款起始日期" 
								:rules="formRules.NOEmpty"
								maxlength="200"
								v-model="maimaidata.hd.mortgageInfo.qssj"
							></bit-input>
						</v-col>
						<v-col v-if="sfddygh==1&&maimaidata.hd.hdmc!='申请'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input
								disabled 
								auto-grow 
								:required="(canEdit())"
								label="贷款结束日期" 
								:rules="formRules.NOEmpty"
								maxlength="200"
								v-model="maimaidata.hd.mortgageInfo.zzsj"
							></bit-input>
						</v-col>
						<v-col v-if="sfddygh==1&&datainfo.hd.hdmc!='申请'"   class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-select
								disabled
								noDefault
								auto-grow 
								label="是否同意带抵押过户" 
								v-model="ydyghxx.SFTYDDYGH" 
								:items="$selectList.boolean" 
								itemValue="dicvalue"  
								itemText="dickey" 
							></bit-select>
						</v-col>
						<v-col v-if="sfddygh==1&&datainfo.hd.hdmc!='申请'"   class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-select
								disabled
								noDefault
								auto-grow 
								label="贷款是否结清" 
								v-model="ydyghxx.DKSFJQ" 
								:items="$selectList.boolean" 
								itemValue="dicvalue"  
								itemText="dickey" 
							></bit-select>
						</v-col>
						<v-col v-if="sfddygh==1&&datainfo.hd.hdmc!='申请'"   class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-select
								disabled
								noDefault
								auto-grow 
								label="原抵押业务是否注销" 
								v-model="ydyghxx.YDYYWSFZX" 
								:items="$selectList.boolean" 
								itemValue="dicvalue"  
								itemText="dickey" 
							></bit-select>
						</v-col>
				</v-row>
			    </v-card-text>
			</v-card>
			<template v-if="!zjjgxz && (versionType.indexOf('连云港')!=-1 || versionType.indexOf('邢台')!=-1 )">
				<div class="modules-content">
					<template v-if="htlj.indexOf('editContractCol') != -1">
						<htcol :isComponent="true" :urlStr="htlj" ref="htwh"></htcol>
					</template>
					<template v-else-if="htlj.indexOf('editContract') != -1">
						<htwh :isComponent="true" :urlStr="htlj" ></htwh>
					</template>
					<template v-else>
						<htyl :isComponent="true" :urlStr="htlj"></htyl>
					</template>
				</div>
			</template>
		</v-form>
	<v-row justify="center">
    <v-dialog
      v-model="dialog"
      width="600px"
	  persistent
    >
      <v-card>
        <v-card-title>
          <span class="text-h5">放弃资金监管-风险提示</span>
        </v-card-title>
        <v-card-text v-if="versionType.indexOf('重庆')<0">
          <p style="text-indent:28px">房屋交易、资金监管的常规程序是：买方将足额交易资金存入监管账户→交易双方办理过户登记→转移登记完成→交易保证机构向卖方划付房款。</p>
		  <p style="text-indent:28px">若交易双方不按照常规程序进行过户交易和资金划付，将自行承担以下风险责任：</p>
		  <p style="text-indent:28px">（一）先过户再存入交易资金：若交易双方先办理产权过户再存入交易资金，有可能导致卖方无法收取房款；所产生的法律责任和纠纷由交易双方自行承担。</p>
		  <p style="text-indent:28px">（二）买方办理贷款：买方办理贷款的，需办妥产权过户及抵押登记后银行方可发放贷款。卖方自愿先行办理过户，由买方办理贷款抵押手续，若买方不办理贷款或贷款因故无法办理，导致卖方无法收取尾款，由此产生的责任或风险由交易双方自行承担。</p>
		  <p style="text-indent:28px">（三）买方自行付款给卖方再办理过户：买方自行支付房款给卖方后再办理过户，如果特殊原因导致过户无法完成，所产生的法律责任和纠纷由交易双方自行承担。</p>
		  <p style="text-indent:28px">（四）签订“阴阳合同”：交易双方若以签订“阴阳合同”的方式，将与实际成交价不符的买卖合同进行网签备案登记，卖方或买方可能会以备案登记的合同价格作为交易价格主张权利，因此可能导致卖方无法收取实际成交价的售房尾款、或卖方要求买方支付高于实际成交价的房款。由此所产生的法律责任和纠纷由交易双方自行承担。</p>
		  <p v-if="versionType.indexOf('连云港')!=-1 || versionType.indexOf('邢台')!=-1" style="text-indent:28px;color: red;">（五）为了您的资金安全，请进行资金监管。主动放弃资金监管，产生的资金纠纷，需要自行承担，并且按要求填写交易资金免监管承诺书。</p>
		</v-card-text>
		<v-card-text v-else>
          <p style="text-indent:28px">您签订的《重庆市房屋买卖合同》选择放弃存量房交易资金监管服务，可能面临如下风险：</p>
		  <p style="text-indent:28px">（一）买方风险：买方直接支付定金、购房款给卖方，可能出现卖方终止交易或不具备办理产权转移条件，导致买方购房款难以追回，权益无法保障。</p>
		  <p style="text-indent:28px">（二）卖方风险：卖方在未收到全部房款时，即与买方办理产权转移，可能出现卖方无法收到剩余房款的风险，权益无法保障。</p>
		</v-card-text>

		
		<div class="wrap_btn">
			<template v-if="!zjtg_jd_agree">
				<div class="wrap_refuse">
					<template v-if="time>0">
						<v-btn
							color="error"
							@click="btnRefuse"
							disabled
						>
							我已知晓同意{{time}}s
						</v-btn>
					</template>
					<template v-else>
						<v-btn
							color="error"
							@click="btnRefuse"
							dark
						>
							我已知晓同意
						</v-btn>
					</template>
				</div>
				<div class="wrap_agree">
					<v-btn
						color="success"
						@click="btnAgree"
						dark
					>
						选择资金监管
					</v-btn>
				</div>
			</template>
			<template v-else>
				<div class="wrap_refuse">
					<v-btn
						color="success"
						@click="btnRefuseJD"
						dark
					>
						我已知晓
					</v-btn>
				</div>
			</template>
		</div>
      </v-card>
    </v-dialog>
    </v-row>

	 <bankselect :title='titleString' :showbank='showbankdialog' @bankid='khyhFn' @cancel='showbankdialog=false'></bankselect> 
	
	</div>
</template>
<script>
/*eslint-disable*/
import  htcol  from '@/pages/ctt/ht/edit-contractcol';
import  htwh  from '@/pages/ctt/ht/edit-contract';
import  htyl from '@/pages/pdfView/pdfView.vue';
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import { http_no_response } from '../../../common/http';
import bankselect from './bankselect.vue'
import Vue from 'vue';
export default {
	name: 'zjjg_clf',
	components:{
		bankselect,htcol,htwh,htyl
	},
	props: {
		datainfo: {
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
		htwh: {
		  type: Array,
		  default: () => {
		    return [];
		  },
		},
		htyl: {
		  type: Array,
		  default: () => {
		    return [];
		  },
		},
		caneditinfo:{
			type: Boolean,
			default: true
		},
		sscjjg:{
			type: [String, Number],
			default: ''
		},
		tuikuandata:{
			type: Object,
			default: () => {
				return {};
			}
		},
		maimaidata:{
			type: Object,
			default: () => {
				return {};
			}
		},
		sfdlr:{
			type: Boolean,
			default: false
		},
		sfkje:{
			type: [String, Number],
			default: () => {
				return 0;
			}
		},
		clfdkje:{
			type: [String, Number],
			default: () => {
				return 0;
			}
		},
		bg_mmcjjg:{
			type: [String, Number],
			default: () => {
				return 0;
			}
		},
	},
	watch:{
		datainfo:function(){
			this.jdDataFn()
		},
		'datainfo.zjjg.jdzhxx':{
            handler:function(){
				try{
					this.datainfo.hd.clfzjjgYhkhJdHm  = this.datainfo.zjjg.jdzhxx.grqch
					this.datainfo.hd.clfzjjgYhkhJdYhmc  = this.datainfo.zjjg.jdzhxx.khyh
					this.datainfo.hd.clfzjjgYhkhJdYhkh  = this.datainfo.zjjg.jdzhxx.yhzh
				}catch(e){}
            },
            deep: true
        },
        'datainfo.zjjg.ydzhxx':{
            handler:function(){
				try{
					this.datainfo.hd.clfzjjgYhkhYdHm = this.datainfo.zjjg.ydzhxx.grqch
					this.datainfo.hd.clfzjjgYhkhYdYhmc = this.datainfo.zjjg.ydzhxx.khyh
					this.datainfo.hd.clfzjjgYhkhYdYhkh = this.datainfo.zjjg.ydzhxx.yhzh
				}catch(e){}
               
                
            },
            deep: true
        },
		// sfdlr:function(){
		// 	console.log(this.sfdlr)
		// 	if(this.sfdlr){
		// 		this.firstval = ''
		// 	}else{
		// 		this.ydDataFn()
		// 		this.jdDataFn()
		// 	}
		// }
	},
	data() {
		return {
			//北海资金监管默认要选择方式
			zjjgxz:true,
			//
			show:false,
			formRules,
			nameExit,
			jgyhData:[],
			yd_gr_data:[],
			jd_gr_data:[],
			required:true,
			sfcs:window.baseConfig.lb,
		
			// 9.26
			zyzjjg:[{ text: '自愿接受资金监管', value: '自愿接受资金监管' }, { text: '自愿放弃资金监管', value: '自愿放弃资金监管' }],
			firstval:'',
			htlj:'',
			
			dialog:false,
			time:5,
			zjtg_jd_agree:false,//买方查看资金监管提示
			origin_data_zjjg:null,
		
			cordova:true,
			versionType: window.baseConfig.versionType,  
			
			grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),

			loading_seller:true,
			selle_ruler:true,

			Buyers_ruler:true,
			loding_Buyers:true,

			sellerRulers:[
				v => !!( v + '' ) || '不能为空',v => !!( v ) || '不能为空',v=>this.selle_ruler||'请输入正确的银行卡号和对应的开卡银行名称',
				    v=>this.loading_seller||'正在校验中',
				],
			buyersRulers:[
				v => !!( v + '' ) || '不能为空',v => !!( v ) || '不能为空',v=>this.Buyers_ruler||'请输入正确的银行卡号和对应的开卡银行名称',
				    v=>this.loding_Buyers||'正在校验中',
				],
			lsShow:false,

			showbankdialog:false,
			buyOrSeller:'',
			titleString:'',

			buyCheckJszh:true,
			sellerCheckJszh:true,

			dateRuler:{
				allowedDate :date=>{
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
			},
			jgzzh:'',
			jgzhmc:'',

			sfddygh:'0',
			diyaren:{},
			clfskfje:'',
			ydyghxx:{},
			zyzj:'',
			lb:window.baseConfig.lb,
		};
	},
	async created() {
			if(this.datainfo.hd.mortgageInfo&&this.datainfo.hd.mortgageInfo.ydkhtbh){
				this.sfddygh = 1
				this.hqydyghxx(this.datainfo.ywbh)
			}
			if(this.maimaidata&&this.maimaidata.hd&&this.maimaidata.hd.mortgageInfo&&this.maimaidata.hd.mortgageInfo.ydkhtbh){
				this.sfddygh = 1
				this.hqydyghxx(this.maimaidata.ywbh)
			}
			try {
				if((typeof this.maimaidata.jd_ql.syq[0].cjjg === 'number')&&(typeof this.maimaidata.hd.dkje === 'number')){
					this.zyzj = this.maimaidata.jd_ql.syq[0].cjjg - this.maimaidata.hd.dkje
				}else{
					this.zyzj = ''
				}
			 
			} catch (error) {
			  this.zyzj = ''
			}
	},
	async mounted() {
		await this.getDwListByDwlb();
	    
		//深拷贝
		this.origin_data_zjjg=JSON.parse(JSON.stringify(this.datainfo.zjjg))
		this.firstval=this.zyzjjg[0].value
		if(this.datainfo.zjjg&&this.datainfo.zjjg.jgxx&&this.datainfo.zjjg.jgxx.cjjg){//判断用户是否已经填了监管信息 如若填了 则不展示下拉框选项 9.26 李祥 北海需求
			this.firstval='自愿接受资金监管'
		}else{
			if(!this.canEdit()&&this.versionType.indexOf('延安')<0){
				this.time = 5
				this.zjjgxz=false
				this.firstval='自愿放弃资金监管'
				this.zjtg_jd_agree=true
				if(this.datainfo.hd.sjywmc.indexOf('注销')<0){
					if(this.versionType.indexOf('重庆')<0){
                        this.dialog=true
					}
					
				}
			}
		}

		//判断首付款金额 如果未监管贷款金额 则首付款金额等于总金额 否则等于总金额减去贷款金额
		if(this.ywdy.hddy.sjywmc.indexOf('存量房买卖抵(买卖)')!=-1){
			if(this.datainfo.hd.clfzjjgSfjgajk=='1'){
				try{
                    this.clfskfje =  (parseFloat( this.datainfo.zjjg.jgxx.cjjg)*100 -  parseFloat(this.clfdkje)*100)/100
				}catch(e){
					this.clfskfje = ''
				}
				
				
			}else{
				this.clfskfje = this.datainfo.zjjg.jgxx.cjjg
			}
		}

		//变更要求可以变更首付款金额
		if(this.ywdy.hddy.sjywmc.indexOf('变更')>=0){
			if(this.datainfo.hd.clfzjjgSfjgajk!=null){
				if(this.datainfo.hd.clfzjjgSfjgajk=='1'){
					try{
						this.clfskfje =  (parseFloat( this.datainfo.zjjg.jgxx.cjjg)*100 -  parseFloat(this.clfdkje)*100)/100
					}catch(e){
						this.clfskfje = ''
					}
				}else{
					this.clfskfje = this.datainfo.zjjg.jgxx.cjjg
				}
			}
		}
		//接收父组件合同信息传参赋值
		if(this.htwh){
			for(let i = 0; this.htwh.length > i; i++){
				if(this.htwh[i].mc.indexOf('放弃资管')!=-1){
					this.htlj=this.htwh[i].lj;
				}
			}
		}
		if(this.htyl){
			for(let i = 0; this.htyl.length > i; i++){
				if(this.htyl[i].mc.indexOf('放弃资管')!=-1){
					this.htlj=this.htyl[i].lj;
				}
			}
		}
		await this.ydDataFn();
		await this.jdDataFn();

	},
	methods: {
		//获取原抵押过户信息
		hqydyghxx(zjjgZxYwbh){
			this.$http.post('/clfzjjg/getYdyxx',{YTHYWBH:zjjgZxYwbh}).then(res=>{
                this.ydyghxx = res
			})
		},
		//改变监管总金额
		changeData(){
			if(this.ywdy.hddy.sjywmc.indexOf('抵')>=0&&	this.firstval=='自愿接受资金监管'){
            	if(this.datainfo.hd.clfzjjgSfjgajk == '1'){
					this.datainfo.zjjg.jgxx.cjjg = (parseFloat( this.clfdkje)*100 + parseFloat( this.clfskfje)*100)/100
				}else{
					this.datainfo.zjjg.jgxx.cjjg = this.clfskfje
				}
			}

			if(this.ywdy.hddy.sjywmc.indexOf('变更')>=0){
				if(this.datainfo.hd.clfzjjgSfjgajk!=null){
					if(this.datainfo.hd.clfzjjgSfjgajk == '1'){
						this.datainfo.zjjg.jgxx.cjjg = (parseFloat( this.clfdkje)*100 + parseFloat( this.clfskfje)*100)/100
					}else{
						this.datainfo.zjjg.jgxx.cjjg = this.clfskfje
					}
				}
			}
		
		},
		changekahao(str){
			if(str=='jd'){
				let kahao = this.datainfo.zjjg.jdzhxx.yhzh.replace(/\D/g,'')
				this.$nextTick(()=>{
					this.datainfo.zjjg.jdzhxx.yhzh = kahao
				})
			}
			if(str=='yd'){
				let kahao = this.datainfo.zjjg.ydzhxx.yhzh.replace(/\D/g,'')
				this.$nextTick(()=>{
					this.datainfo.zjjg.ydzhxx.yhzh = kahao
				})
			}
		},
		changeInfo(){
			this.$forceUpdate()
		},
		//保存合同信息
		async saveFQJGHtcol(callback){
			try {
				if(this.$refs['htwh']){
					this.$refs['htwh'].saveHtNolog()
				}
		 if(callback){
			 callback()
		 }
			}catch (err){

			}
		},
		showbankdialogFn(string){
			if(this.datainfo&&this.datainfo.zjjg&&this.datainfo.zjjg.jgzhmc&&this.ywdy.hddy.sjywmc.indexOf('变更')<0){
				return false
			}
			if(this.caneditinfo==false){
				return false
			}
			if(string=='buy'){
				if(this.datainfo.zjjg.jdzhxx.yhzh==''||this.datainfo.zjjg.jdzhxx.yhzh==null||this.datainfo.zjjg.jdzhxx.yhzh==undefined){
					this.$message.error('请先填写买方储蓄卡号')
					return false
				}else{
                    this.showbankdialog=true
			    	this.buyOrSeller='buy'
					this.titleString = '买方'
				}
			}else if(string=='seller'){
				if(this.datainfo.zjjg.ydzhxx.yhzh==''||this.datainfo.zjjg.ydzhxx.yhzh==null||this.datainfo.zjjg.ydzhxx.yhzh==undefined){
					this.$message.error('请先填写卖方储蓄卡号')
					return false
				}else{
					this.showbankdialog=true
					this.buyOrSeller='seller'
					this.titleString = '卖方'
				}
			}
		},
		//接受开户银行的信息
		khyhFn(obj){
			if(this.buyOrSeller=='buy'){
                this.datainfo.zjjg.jdzhxx.khyh = obj.yhmc
				this.datainfo.hd.clfzjjgYhkhJdLianHangHao = obj.lhh
				this.datainfo.hd.clfzjjgYhkhJdYhmc =  obj.yhmc
				this.validataBuyersFn()
			}else if(this.buyOrSeller=='seller'){
                this.datainfo.zjjg.ydzhxx.khyh = obj.yhmc
				this.datainfo.hd.clfzjjgYhkhYdLianHangHao = obj.lhh
				this.datainfo.hd.clfzjjgYhkhYdYhmc =  obj.yhmc
				this.validataSellerFn()
			}
		},
		//校验卖方的账号信息
        validataSellerFn(e){
			if(this.datainfo.zjjg.ydzhxx.khyh==''||this.datainfo.zjjg.ydzhxx.yhzh==''){
                return false
			}
			if(!this.sellerCheckJszh ){
				return false
			}
			this.sellerCheckJszh = false
			this.loading_seller = false
			this.$refs.form_zjjg.validate()
			//校验卖方账号信息
			let obj = {
                ckrxm:this.datainfo.zjjg.ydzhxx.grqch,
				ckrsfzhm:'',
				khyh:this.datainfo.zjjg.ydzhxx.khyh,
				yhkh:this.datainfo.zjjg.ydzhxx.yhzh,
				zjlx:"",
				yhlhh :this.datainfo.hd.clfzjjgYhkhYdLianHangHao,
				yhmc:''
			}
			this.jgyhData.forEach(item=>{
				if(this.datainfo.zjjg.jgxx&&this.datainfo.zjjg.jgxx&&this.datainfo.zjjg.jgxx.dwxh&&item.dwxh==this.datainfo.zjjg.jgxx.dwxh){
					obj.yhmc = item.dwqch
				}
			})
			this.yd_gr_data.forEach(item=>{
				if(item.grqch==this.datainfo.zjjg.ydzhxx.grqch){
                    obj.ckrsfzhm=item.zjhm
					obj.zjlx = item.zjlb
				}
			})
			try{
				http_no_response.post('/clfzjjg/checkJszh',{...obj}).then(res=>{
					this.loading_seller=true
					this.sellerCheckJszh = true
					if(res.data.type=='success'){
						this.selle_ruler = true
						if(res.data.data.state!='1'){
                            this.$confirm(`请确认开卡银行为:${obj.khyh},银行卡号为:${obj.yhkh}信息正确、可正常使用`,[
								{text:'确定',onPress:async ()=>{}},
							])
						}
					}else{
						this.selle_ruler = false
					}
					console.log(this.selle_ruler)
					this.$refs.form_zjjg.validate()
				})
			}catch(e){
				this.selle_ruler = true
				this.loading_seller=true
				this.$refs.form_zjjg.validate()
			}
        },
		//校验买方的账号信息
		validataBuyersFn(){
			if(this.datainfo.zjjg.jdzhxx.khyh==''||this.datainfo.zjjg.jdzhxx.yhzh==''){
                return false
			}
			if(!this.buyCheckJszh ){
				return false
			}
			this.buyCheckJszh = false
			this.loding_Buyers = false
			this.$refs.form_zjjg.validate()
			let obj = {
                ckrxm:this.datainfo.zjjg.jdzhxx.grqch,
				ckrsfzhm:'',
				khyh:this.datainfo.zjjg.jdzhxx.khyh,
				yhkh:this.datainfo.zjjg.jdzhxx.yhzh,
				zjlx:"",
				yhlhh :this.datainfo.hd.clfzjjgYhkhJdLianHangHao,
				yhmc:''
			}
			this.jd_gr_data.forEach(item=>{
				if(item.grqch==this.datainfo.zjjg.jdzhxx.grqch){
                    obj.ckrsfzhm=item.zjhm
					obj.zjlx = item.zjlb
				}
			})
			this.jgyhData.forEach(item=>{
				if(this.datainfo.zjjg.jgxx&&this.datainfo.zjjg.jgxx&&this.datainfo.zjjg.jgxx.dwxh&&item.dwxh==this.datainfo.zjjg.jgxx.dwxh){
					obj.yhmc = item.dwqch
				}
			})
			try{
				http_no_response.post('/clfzjjg/checkJszh',{...obj}).then(res=>{
					this.loding_Buyers = true
					this.buyCheckJszh = true
					if(res.data.type=='success'){
                        this.Buyers_ruler = true
						if(res.data.data.state!='1'){
                            this.$confirm(`请确认开卡银行为:${obj.khyh},银行卡号为:${obj.yhkh}信息正确、可正常使用`,[
								{text:'确定',onPress:async ()=>{}},
							])
						}
					}else{
						this.Buyers_ruler = false
					}
					this.$refs.form_zjjg.validate()
				})
			}catch(e){
				this.Buyers_ruler = true
				this.loding_Buyers = true
				this.$refs.form_zjjg.validate()
			}
			
		},
		//radio选择值
		selectType(e){
			if(e=='自愿接受资金监管'){
				this.zjjgxz=true
				this.datainfo.zjjg= JSON.parse(JSON.stringify(this.origin_data_zjjg)) 
				this.$emit('giveup',false)
			}
			else if(e=='自愿放弃资金监管'){
				this.dialog=true
				this.time = 5
				let timer=setInterval(() => {
					if(this.time==0){
						clearInterval(timer)
					}
					this.time=this.time-1
				}, 1000);
				// this.zjjgxz=false
			}
		},
		//04.19增加资金监管协议预览
		async printHt(){
			let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=5721&id=52171&ywbh=${this.datainfo.zjjg.zjjgywbh}`
			if(this.versionType.indexOf('北海')>=0 || this.versionType.indexOf('邢台')>=0 || (this.versionType.indexOf('重庆')>=0 && this.ywdy.hddy.sjywmc.indexOf('资金监管变更')!=-1)){
				if(this.datainfo.zjjg.zjjgywbh !='' && this.datainfo.zjjg.zjjgywbh !=null){
					await this.$http.post('v1/business/queryPdfForWorkflow', { ywbh: this.datainfo.zjjg.zjjgywbh }).then(async res => {
						let processHtData = res;
						if(processHtData.length>0){
							for(let i = 0; processHtData.length > i; i++) {
								for (let j = 0; processHtData[i].wj.length > j; j++) {
									if(processHtData[i].wj[j].mc=='资金委托协议' || processHtData[i].wj[j].mc.indexOf('服务协议(试行)')!=-1){
										pdfUrl=processHtData[i].wj[j].lj;
									}
								}
							}
						}
					});
				}else{
					that.$message.error("存量房资金监管业务编号不存在.00ZYX");
				}
				pdfUrl = window.baseConfig.baseUrl + pdfUrl;
			}
			if(this.versionType.indexOf('盐城')>=0){
				pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=6676&id=52183&ywbh=${this.datainfo.zjjg.zjjgywbh}`
			}
			const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
			console.log(allUrl)
			this.$router.push(allUrl) 
		},
		btnRefuse(){
			//放弃之后将jgxx置空防止保存到后台
			this.zjjgxz=false
			this.dialog=false
			this.datainfo.zjjg = {}
			this.$emit('giveup',false)
		},
		btnRefuseJD(){
			this.dialog=false
			this.$emit('giveup',false)
		},
		btnAgree(){
			this.dialog=false
			this.firstval=this.zyzjjg[0].value
			this.$emit('giveup',false)
		},
		//9.26 zjjg选择
		jgpd(){
			if(this.ywdy.hddy.sjywmc.indexOf('存量房买卖抵(买卖)')!=-1&&window.baseConfig.versionType.indexOf("盐城") != -1){
				//王剑峰20220408-002 增加校验：监管金额要大于等于贷款金额 目前只针对盐城
				if(Number(this.datainfo.zjjg.jgxx.cjjg)<Number(this.$parent.$parent.$children[4].$children[0].htnr.dkje.ycsjz)){
					this.$confirm('监管金额需大于等于贷款价格!',[
						{
							text:'知道了',
							onPress:()=>{
								this.datainfo.zjjg.jgxx.cjjg=''
							}
						}
					])
				}
			}else{
				if(window.baseConfig.versionType.indexOf("重庆") >=0){
					if(this.ywdy.hddy.sjywmc == '存量房资金监管'){
						if(this.maimaidata.hd.sjywmc.indexOf('抵')>=0){
                            if(Number(this.datainfo.zjjg.jgxx.cjjg)>Number(this.sfkje)){
								this.$confirm('监管金额不能大于首付款金额!',[
									{
										text:'知道了',
										onPress:()=>{
											this.datainfo.zjjg.jgxx.cjjg=''
										}
									}
								])
							}
						}else{
                            if(Number(this.datainfo.zjjg.jgxx.cjjg)>Number(this.maimaidata.yd_ql.syq[0].cjjg)){
								this.$confirm('监管金额不能大于成交价格!',[
									{
										text:'知道了',
										onPress:()=>{
											this.datainfo.zjjg.jgxx.cjjg=''
										}
									}
								])
							}
						}
					}
					else if(this.ywdy.hddy.sjywmc.indexOf('抵')>=0){
						if(Number(this.clfskfje)>Number(this.sfkje)){
							this.$confirm('监管金额不能大于首付款金额!',[
								{
									text:'知道了',
									onPress:()=>{
										this.datainfo.zjjg.jgxx.cjjg=''
										this.clfskfje = ''
									}
								}
							])
						}
					}else if(Number(this.datainfo.zjjg.jgxx.cjjg)>Number(this.datainfo.yd_ql.syq[0].cjjg)){
						this.$confirm('监管金额不能大于成交价格!',[
							{
								text:'知道了',
								onPress:()=>{
									this.datainfo.zjjg.jgxx.cjjg=''
								}
							}
						])
					}
				}else{
                    if(Number(this.datainfo.zjjg.jgxx.cjjg)>Number(this.datainfo.yd_ql.syq[0].cjjg)){
						this.$confirm('监管金额不能大于成交价格!',[
							{
								text:'知道了',
								onPress:()=>{
									this.datainfo.zjjg.jgxx.cjjg=''
								}
							}
						])
					}
				}
				
			}
		},
		jgpd2(){
			try{
				if(Number(this.bg_mmcjjg)>0&&Number(this.datainfo.zjjg.jgxx.cjjg)>Number(this.bg_mmcjjg)){
					this.$confirm('监管金额不能大于成交价格!',[
						{
							text:'知道了',
							onPress:()=>{
								this.datainfo.zjjg.jgxx.cjjg=''
							}
						}
					])
					return false
				}
				// if(Number(this.sfkje)>0&&Number(this.datainfo.zjjg.jgxx.cjjg)>Number(this.sfkje)){
				// 	this.$confirm('监管金额不能大于首付款金额!',[
				// 		{
				// 			text:'知道了',
				// 			onPress:()=>{
				// 				this.datainfo.zjjg.jgxx.cjjg=''
				// 			}
				// 		}
				// 	])
				// 	return false
				// }
			}catch(e){
				
			}
			
			
			if(Number(this.datainfo.zjjg.jgxx.cjjg)<Number(this.sscjjg)){
				this.$confirm('变更监管金额不能小于上手业务监管金额!',[
					{
						text:'知道了',
						onPress:()=>{
							this.datainfo.zjjg.jgxx.cjjg=Number(this.sscjjg)
						}
					}
				])
			}
		},
		//不能大于首付款金额 不能小于上手首付款监管金额
		jgpd3(){
			try{
				if(Number(this.bg_mmcjjg)>0&&Number(this.datainfo.zjjg.jgxx.cjjg)>Number(this.bg_mmcjjg)){
					this.$confirm('监管金额不能大于成交价格!',[
						{
							text:'知道了',
							onPress:()=>{
								this.datainfo.zjjg.jgxx.cjjg=''
							}
						}
					])
					return false
				}
			}catch(e){}
			if(Number(this.clfskfje)<Number(this.sscjjg-this.clfdkje)){
				this.$confirm('变更监管金额不能小于上手业务首付款监管金额!',[ 
					{
						text:'知道了',
						onPress:()=>{
							this.clfskfje=Number(this.sscjjg-this.clfdkje)
						}
					}
				])
			}
			if(Number(this.clfskfje)>Number(this.sfkje)){
				this.$confirm('监管金额不能大于首付款金额!',[
					{
						text:'知道了',
						onPress:()=>{
							this.datainfo.zjjg.jgxx.cjjg=''
							this.clfskfje = ''
						}
					}
				])
			}
		},
		//获取资金监管银行
		async getDwListByDwlb(){
			await this.$loading.show();
			await this.$api.queryDwListInfoByDwlb({dwlb:'监管银行',js:'存量房监管账户'}).then(async res=>{
				if(window.baseConfig.versionType.indexOf('重庆')<0){
                    this.jgyhData = [{dwqch:'请选择监管银行',khyh:'请选择监管银行',dwxh:''},...res];
				}else{
					this.jgyhData = res
				}
				this.$emit('change_jgyh',res)
				this.jgyhData.forEach(item=>{
					if(this.datainfo.zjjg.jgxx&&this.datainfo.zjjg.jgxx&&this.datainfo.zjjg.jgxx.dwxh&&item.dwxh==this.datainfo.zjjg.jgxx.dwxh){
                        this.jgzzh = item.yhzh
						this.jgzhmc  = item.zzzjqc
					}
				})
				this.show = true;
				await this.$loading.hide();
			})
		},
		reset() {
			this.$refs.form_zjjg.reset();
		},
		validate() {
			return this.$refs.form_zjjg.validate();
		},
		srcollInput(){
				return this.$bit.validateScroll(this.$refs.form_zjjg)
			},
		async ydDataFn(){
			if(this.ywdy.hddy.sjywmc=='存量房资金监管注销'||this.ywdy.hddy.sjywmc=='存量房资金监管'||this.ywdy.hddy.sjywmc=='存量房资金监管变更'||this.ywdy.hddy.sjywmc.indexOf('退款')>=0){
				let gr = []
				this.datainfo.yd_gr.forEach(dw=>{
					gr  = [...gr,...dw.grxx]
				})
				this.yd_gr_data =  gr
				let grqch = []
				this.yd_gr_data.forEach(item=>{
					if(grqch.indexOf(item.grqch)<0){
						grqch.push(item.grqch)
					}
				})
				this.datainfo.yd_gr.forEach(item=>{
					if(grqch.indexOf(item.dwqch)<0){
						if(item.grqch==''||item.grqch==undefined||item.grqch==null){
							item.grqch = item.dwqch
						}
						this.yd_gr_data.push(item)
					}

				})
				
			}else{
				this.yd_gr_data = []
				let grxx =  this.datainfo.yd_gr.filter(val=>{
					if(val.qllb==this.ywdy.hddy.hdczqllb&&((val.qllb=='所有权'&&val.grlb=='受让方')||(val.qllb=='所有权'&&val.grlb=='出让方')||(val.qllb=='抵押权'&&val.grlb=='抵押人'))){
						return val;
					}
				})
				grxx.forEach(gr=>{
					
					let isdlr = false
					this.datainfo.zjr.forEach(zjr=>{
						if(this.datainfo.hd.agentInfo&&this.datainfo.hd.agentInfo[gr.zjhm]&&this.datainfo.hd.agentInfo[gr.zjhm].indexOf(zjr.zjhm)>=0){
							this.yd_gr_data.push(zjr)
							isdlr = true
						}
				    })
					if(!isdlr){
						this.yd_gr_data.push(gr)
					}
				})
			}
			try{
				this.datainfo.zjr.forEach(item=>{
				if(item.grlb=='出让方法定代理'){
                    this.yd_gr_data.push(item)
				}
			})
			}catch(e){}
			
			
		},
		async jdDataFn(){
			if(this.ywdy.hddy.sjywmc=='存量房资金监管注销'||this.ywdy.hddy.sjywmc=='存量房资金监管'||this.ywdy.hddy.sjywmc=='存量房资金监管变更'||this.ywdy.hddy.sjywmc.indexOf('退款')>=0){
				let gr = []
				this.datainfo.jd_gr.forEach(dw=>{
					gr  = [...gr,...dw.grxx]
				})
				this.jd_gr_data =  gr
				
				let grqch = []
				this.jd_gr_data.forEach(item=>{
					if(grqch.indexOf(item.grqch)<0){
						grqch.push(item.grqch)
					}
				})
				this.datainfo.jd_gr.forEach(item=>{
					if(grqch.indexOf(item.dwqch)<0){
						if(item.grqch==''||item.grqch==undefined||item.grqch==null){
							item.grqch = item.dwqch
						}
						this.jd_gr_data.push(item)
					}
				})
			}else{
				this.jd_gr_data= []
                let grxx =  this.datainfo.jd_gr.filter(val=>{
					if(val.grqch!=''&&val.qllb==this.ywdy.hddy.hdczqllb&&((val.qllb=='所有权'&&val.grlb=='出让方')||(val.qllb=='所有权'&&val.grlb=='受让方')||(val.qllb=='抵押权'&&val.grlb=='抵押权人'))){
						return val;
					}
				})
				grxx.forEach(gr=>{
					if(gr.grqch==''||gr.grqch==undefined||gr.grqch==null){
						gr.grqch = gr.dwqch
					}
					let isdlr = false
					this.datainfo.zjr.forEach(zjr=>{
						if(this.datainfo.hd.agentInfo&&this.datainfo.hd.agentInfo[gr.zjhm]&&this.datainfo.hd.agentInfo[gr.zjhm].indexOf(zjr.zjhm)>=0){
							this.jd_gr_data.push(zjr)
							isdlr = true
						}
				    })
					if(!isdlr){
						this.jd_gr_data.push(gr)
					}
				})
			}
            try{
				this.datainfo.zjr.forEach(item=>{
					if(item.grlb=='受让方法定代理'){
						this.jd_gr_data.push(item)
					}
				})
			}catch(e){}
		
			
			
			console.log('jd_gr_data=========',this.jd_gr_data)
		},
		yhChange(e){
			if(e){
				this.jgyhData.forEach(val=>{
					if(val.dwxh==e){
						this.required = true;
						this.datainfo.zjjg.jgxx.dwxh=val.dwxh;
						this.datainfo.zjjg.jgxx.dwqch=val.dwqch;
						if(this.versionType.indexOf('重庆')>=0){
							this.jgzzh = val.yhzh
							this.jgzhmc = val.zzzjqc
							this.$forceUpdate()
						}
					}
				})
			}else{
				this.required = false;
				this.datainfo.zjjg.jgxx = {};
				this.datainfo.zjjg.ydzhxx = {};
				this.datainfo.zjjg.jdzhxx = {};
			}
		},
		ydChange(e){
			if(e){
				this.yd_gr_data.forEach(val=>{
					console.log(e)
					console.log(val)
					if(val.grqch==e){
						this.datainfo.zjjg.ydzhxx.grqch=val.grqch;
						this.datainfo.zjjg.ydzhxx.zjhm=val.zjhm;
						this.datainfo.zjjg.ydzhxx.zjlb=val.zjlb;
						this.datainfo.zjjg.ydzhxx.grxh=val.grxh;
						this.datainfo.hd.clfzjjgYhkhYdZjhm =this.datainfo.zjjg.ydzhxx.zjhm
					}
				})
			}else{
				this.datainfo.zjjg.ydzhxx.grqch='';
				this.datainfo.zjjg.ydzhxx.zjhm='';
				this.datainfo.zjjg.ydzhxx.zjlb='';
			}
		},
		jdChange(e){
			if(this.datainfo.zjjg&&this.datainfo.zjjg.jdzhxx&&this.datainfo.zjjg.jdzhxx.grqch){
				if(e){
					this.jd_gr_data.forEach(val=>{
						if(val.grqch==e){
							this.datainfo.zjjg.jdzhxx.grqch=val.grqch;
							this.datainfo.zjjg.jdzhxx.zjhm=val.zjhm;
							this.datainfo.zjjg.jdzhxx.zjlb=val.zjlb;
							this.datainfo.zjjg.jdzhxx.grxh=val.grxh;
							this.datainfo.hd.clfzjjgYhkhJdZjhm =this.datainfo.zjjg.jdzhxx.zjhm
						}
					})
				}else{
					this.datainfo.zjjg.jdzhxx.grqch='';
					this.datainfo.zjjg.jdzhxx.zjhm='';
					this.datainfo.zjjg.jdzhxx.zjlb='';
					this.datainfo.zjjg.jdzhxx.grxh='';
				}
			}else{
				return false
			}
			
		},
		canEdit(str){
			if(this.ywdy.hddy.sjywmc.indexOf('存量房资金监管变更')>=0&&str=='变更'&&this.versionType.indexOf('北海')>=0){
				if(this.caneditinfo){
					return true
				}
			}
			if(this.datainfo&&this.datainfo.zjjg&&this.datainfo.zjjg.jgzhmc){
				return false
			}
			if(this.caneditinfo){
				return true
			}else{
				return  false
			}
            
			
		},
		//读取已登银行卡信息
		ydBank(){
			this.cameraFunc('yd')
		},
		//读取将登银行卡信息
		jdBank(){
			this.cameraFunc('jd')
		},
		//拍照事件
	    cameraFunc(type){
			let cordova = window.cordova;
			const that = this;
			if (cordova) {
				navigator.camera.getPicture(takeSuccess, onFail, {
				quality: 50, //像素质量[0,100]
				destinationType: Camera.DestinationType.DATA_URL,
				});
				//成功回调
				function takeSuccess(imageData) {
					that.$bit.dealImage(
						"data:image/jpeg;base64," + imageData,
						1400,
						(dataurl) => {
							that.bankOcr(dataurl,type)
						}
					);
				}
				//失败回调
				function onFail(message) {
					that.$message.error("拍照失败.014MDX");
				}
			} else {
				that.$message.error("请在app中进行操作.014MDX");
			}
		},
		//调用OCR-银行卡接口
		async bankOcr(dataurl,type){
			await this.$http.post("/idcardorc/backCardOrc", {
				backCard: dataurl,
			}).then(res=>{
				if(type=='yd'){
					this.datainfo.zjjg.ydzhxx.khyh=res.bank
					this.datainfo.zjjg.ydzhxx.yhzh=res.number
				}else{
					this.datainfo.zjjg.jdzhxx.khyh=res.bank
					this.datainfo.zjjg.jdzhxx.yhzh=res.number
				}
			})
		},
		changedy(e){
			if(this.firstval=='自愿放弃资金监管'&&e ==1){
				this.$message.error('带抵押过户必须选择资金监管!')
				this.$nextTick(()=>{
					if(!this.datainfo.hd.mortgageInfo){
						this.datainfo.hd.mortgageInfo = {}
					}
                    this.sfddygh = 0
					this.$forceUpdate()
				})
				
			}
			if(e==0){
				this.datainfo.hd.mortgageInfo = {} 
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
	.tip-span{
		padding: 0 8px;
		font-size: 16px;
		display: inline-block;
		text-indent: 5px;
		color: #F0AD4E;
		line-height: 20px;
	}
	.add-btn {
		min-width: initial !important;
		padding: 0 !important;
		margin-right: 4px;
	}
	.del-btn-div{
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
	.wrap_btn{
		width: 100%;
		height: auto;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.wrap_refuse{
		margin-bottom: 4px;
	}
	.wrap_agree{
		margin-bottom: 4px;
	}
</style>
