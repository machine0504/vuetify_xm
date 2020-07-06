<template>
	<v-container fluid>
		<!-- 期幢 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12">
					<v-card v-if="zhxx" class="pa-3">
						<v-row>
							<!-- 楼栋信息 -->
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="幢序号" v-model="zhxx.zxh" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-select label="建筑物状态" v-model="zhxx.jzhwzht" item-text="text" item-value="value" :items="qxfItems" disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="幢登记单元代码" v-model="zhxx.zhdjdydm" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="幢编码" v-model="zhxx.zhbm" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-select label="宗地坐落" v-model="zhxx.zdxh" item-text="zl" item-value="zdxh" :items="zdxhItems" disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="项目名称" v-model="zhxx.xmmc" maxlength="50" :counter="50" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="开发单位" v-model="zhxx.kfdwmc" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="路街巷" v-model="zhxx.ljx" maxlength="100" :counter="100" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="小区/院号" v-model="zhxx.xqyh" maxlength="20" :counter="20" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="楼号" v-model="zhxx.lh" maxlength="100" :counter="100" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="坐落" v-model="zhxx.zl" maxlength="100" :counter="100" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="总层数" v-model="zhxx.zcs" maxlength="3" :counter="3" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="地上层数" v-model="zhxx.dscs" maxlength="3" :counter="3" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="地下层数" v-model="zhxx.dxcs" maxlength="3" :counter="3" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-date label="建成年代" :value="zhxx.jcnd" disabled></bit-date>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-select label="面积单位" v-model="zhxx.mjdw" item-text="dickey" item-value="dickey" :items="$selectList.mjdw"
								 disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="建筑面积" v-model="zhxx.jzmj" maxlength="15" :counter="15" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="地上面积" v-model="zhxx.dsmj" maxlength="15" :counter="15" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="地下面积" v-model="zhxx.dxmj" maxlength="15" :counter="15" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-select label="建筑结构" v-model="zhxx.jzjg1" item-text="dickey" item-value="dickey" :items="$selectList.jzjg"
								 disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-select label="规划用途" v-model="zhxx.ghyt1" item-text="dickey" item-value="dickey" :items="$selectList.ghyt"
								 disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="分摊系数" v-model="zhxx.ftxs" maxlength="15" :counter="15" type="number" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="共有土地面积" v-model="zhxx.gytdmj" maxlength="15" :counter="15" type="number" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="分摊土地面积" v-model="zhxx.fttdmj" maxlength="15" :counter="15" type="number" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="独用土地面积" v-model="zhxx.dytdmj" maxlength="15" :counter="15" type="number" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="幢图元序号" v-model="zhxx.ztyxh" maxlength="20" :counter="20" type="number" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="幢图元编码" v-model="zhxx.ztybm" maxlength="100" :counter="100" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="说明" v-model="zhxx.shm" maxlength="100" :counter="100" disabled auto-grow></bit-input>
							</v-col>
						</v-row>
					</v-card>
				</v-col>
			</v-row>
		</v-container>
		<!-- 现幢 -->
		<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12">
					<v-form ref="form" v-model="valid_zh">
						<v-card v-if="zhxx_xf" class="pa-3">
							<v-row>
								<!-- 楼栋信息 -->
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢序号" v-model="zhxx_xf.zxh" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="建筑物状态" v-model="zhxx_xf.jzhwzht" item-text="text" item-value="value" :items="qxfItems"
									 disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢登记单元代码" v-model="zhxx_xf.zhdjdydm" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢编码" v-model="zhxx_xf.zhbm" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="宗地坐落" v-model="zhxx_xf.zdxh" item-text="zl" item-value="zdxh" :items="zdxhItems"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="项目名称" v-model="zhxx_xf.xmmc" :rules="validateRules.NOEmpty" maxlength="50" :counter="50"
									 clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="开发单位" v-model="zhxx_xf.kfdwmc" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="路街巷" v-model="zhxx_xf.ljx" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
									 clearable auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="小区/院号" v-model="zhxx_xf.xqyh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20"
									 clearable auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="楼号" v-model="zhxx_xf.lh" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
									 clearable auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="坐落" v-model="zhxx_xf.zl" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
									 clearable auto-grow disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="总层数" v-model="zhxx_xf.zcs" :rules="validateRules.NOEmpty" maxlength="3" :counter="3"
									 clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地上层数" v-model="zhxx_xf.dscs" :rules="validateRules.NOEmpty" maxlength="3" :counter="3"
									 clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地下层数" v-model="zhxx_xf.dxcs" :rules="validateRules.NOEmpty" maxlength="3" :counter="3"
									 clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-date label="建成年代" :value="zhxx_xf.jcnd" :rules="validateRules.NOEmpty"></bit-date>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="面积单位" v-model="zhxx_xf.mjdw" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
									 :items="$selectList.mjdw" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="建筑面积" v-model="zhxx_xf.jzmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地上面积" v-model="zhxx_xf.dsmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地下面积" v-model="zhxx_xf.dxmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="建筑结构" v-model="zhxx_xf.jzjg1" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
									 :items="$selectList.jzjg"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="规划用途" v-model="zhxx_xf.ghyt1" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
									 :items="$selectList.ghyt"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="分摊系数" v-model="zhxx_xf.ftxs" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 type="number" clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="共有土地面积" v-model="zhxx_xf.gytdmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 type="number" clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="分摊土地面积" v-model="zhxx_xf.fttdmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 type="number" clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="独用土地面积" v-model="zhxx_xf.dytdmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 type="number" clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢图元序号" v-model="zhxx_xf.ztyxh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20"
									 type="number" clearable></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢图元编码" v-model="zhxx_xf.ztybm" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
									 clearable auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="说明" v-model="zhxx_xf.shm" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
									 clearable auto-grow></bit-input>
								</v-col>
							</v-row>
						</v-card>
					</v-form>
				</v-col>
			</v-row>
		</v-container>
		<!-- 期幢-户列表 -->

		<v-container v-show="activeBtn == 2" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12" sm="12">
					<div class="bit-title">
						<bit-title title="期户"></bit-title>
					</div>
					<v-expansion-panels>
						<v-expansion-panel v-show="!huItem._is_biangeng && !huItem._is_hebing" v-for="(huItem,i) in oldHuList" :key="i"
						 active-class="">
							<v-row>
								<v-col v-show="!huItem._is_biangeng" class="pa-0 " cols="2" sm="2">
									<v-checkbox class="d-block ml-8" v-model="huItem._check">
									</v-checkbox>
								</v-col>
								<v-col class="pa-0 " cols="10" sm="10">
									<v-expansion-panel-header>户序号{{huItem.hxh}}
										<v-btn :disabled="huItem._check" float max-width="50" right class="ml-12 blue lighten-1 float-right" rounded
										 dark @click.stop="bianGeng(i,huItem)">变更</v-btn>
									</v-expansion-panel-header>
								</v-col>
							</v-row>
							<v-expansion-panel-content>
								<v-card class="pa-4">
									<v-row>
										<!-- 户信息 -->
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="户序号" v-model="huItem.hxh" disabled></bit-input>
										</v-col>
										<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="幢坐落" v-model="huItem.zxh" disabled></bit-input>
										</v-col> -->
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-select label="建筑物状态" v-model="huItem.jzhwzht" item-text="text" item-value="value" :items="qxfItems"
											 disabled></bit-select>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="户登记单元代码" v-model="huItem.hdjdydm" auto-grow disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="户编码" v-model="huItem.fbm" auto-grow disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="户号" v-model="huItem.hh" :rules="validateRules.intRules" maxlength="6" :counter="6"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="起始层" v-model="huItem.qsc" :rules="validateRules.floorRules" maxlength="3" :counter="3"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="终止层" v-model="huItem.zhzhc" :rules="validateRules.floorRules" maxlength="3" :counter="3"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="名义层" v-model="huItem.mylc" :rules="validateRules.floorRules" maxlength="3" :counter="3"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="单元" v-model="huItem.dy" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="室号/部位" v-model="huItem.fh" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="坐落" v-model="huItem.zl" auto-grow disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-select label="建筑结构" v-model="huItem.jzjg" :items="$selectList.jzjg" item-text="dickey" item-value="dickey"
											 :rules="validateRules.NOEmpty" disabled></bit-select>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-select label="规划用途" v-model="huItem.ghyt" :items="$selectList.ghyt" item-text="dickey" item-value="dickey"
											 :rules="validateRules.NOEmpty" disabled></bit-select>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-select label="房屋类型" v-model="huItem.fwlx" :items="$selectList.fwlx" item-text="dickey" item-value="dickey"
											 :rules="validateRules.NOEmpty" disabled></bit-select>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-select label="户型" v-model="huItem.hx" :items="$selectList.hx" item-text="dickey" item-value="dickey"
											 :rules="validateRules.NOEmpty" disabled></bit-select>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-select label="户型结构" v-model="huItem.hxjg" :items="$selectList.hxjg" item-text="dickey" item-value="dickey"
											 :rules="validateRules.NOEmpty" disabled></bit-select>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-select label="面积单位" v-model="huItem.mjdw" :items="$selectList.mjdw" item-text="dickey" item-value="dickey"
											 :rules="validateRules.NOEmpty" disabled></bit-select>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="建筑面积" v-model="huItem.jzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="套内建筑面积" v-model="huItem.tnjzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="分摊建筑面积" v-model="huItem.ftjzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="地下部分建筑面积" v-model="huItem.dxbfjzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="其他建筑面积" v-model="huItem.qtjzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="分摊系数" v-model="huItem.ftxs" :rules="validateRules.mjRules" maxlength="15" :counter="15"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="共有土地面积" v-model="huItem.gytdmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="分摊土地面积" v-model="huItem.fttdmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="独用土地面积" v-model="huItem.dytdmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
											 disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="说明" v-model="huItem.shm" :rules="validateRules.NOEmpty" auto-grow maxlength="500" :counter="500"
											 disabled></bit-input>
										</v-col>
									</v-row>
								</v-card>
							</v-expansion-panel-content>
						</v-expansion-panel>
					</v-expansion-panels>
					<v-btn v-show="!is_success" class="nav_btn_fab_b_1" color="blue lighten-1" fab fixed dark right bottom @click="hebing()">
						合并
					</v-btn>
				</v-col>
			</v-row>
		</v-container>

		<!-- 现幢-户列表 -->
		<v-container v-show="activeBtn == 3" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12" sm="12">
					<div class="bit-title">
						<bit-title title="现户"></bit-title>
					</div>
					<v-form ref="form2" v-model="valid_hu">
						<v-expansion-panels>
							<v-expansion-panel v-for="(huItem,i) in newHuList" :key="i" active-class="">
								<v-expansion-panel-header>
									{{huItem.biaoti}}
									<!-- 变更的对象显示拆分:拿儿子条件判断，因为父亲的条件，儿子生成时会带过去 -->
									<v-btn v-if="!huItem._is_chaifen && !huItem._oldArray" float max-width="50" right class="ml-2 blue lighten-1 float-right"
									 rounded dark @click.stop="chaifen(i,huItem)">拆分</v-btn>
									<!-- 1.变更/拆分的情况，如何显示还原：拿儿子条件判断，因为父亲的条件，儿子生成时会带过去；2.合并的情况显示还原。 -->
									<v-btn v-if="(!huItem._is_chaifen && huItem._sun == 1) || huItem._oldArray" float max-width="50" right class="ml-2 blue lighten-1 float-right"
									 rounded dark @click.stop="huanyuan(i,huItem)">还原</v-btn>
									<!-- 拆分后的对象才显示删除 -->
									<v-btn v-if="huItem._is_chaifen" float max-width="50" right class="ml-2 red lighten-1 float-right" rounded
									 dark @click.stop="shanchu(i,huItem)">删除</v-btn>

								</v-expansion-panel-header>
								<v-expansion-panel-content>
									<v-card class="pa-4">
										<v-row>
											<!-- 户信息 -->
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="户序号" v-model="huItem.hxh" disabled></bit-input>
											</v-col>
											<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="幢坐落" v-model="huItem.zxh" disabled></bit-input>
											</v-col> -->
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="建筑物状态" v-model="huItem.jzhwzht" item-text="text" item-value="value" :items="qxfItems"
												 disabled></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="户登记单元代码" v-model="huItem.hdjdydm" auto-grow disabled></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="户编码" v-model="huItem.fbm" auto-grow disabled></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="户号" v-model="huItem.hh" :rules="validateRules.intRules" maxlength="6" :counter="6"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="起始层" v-model="huItem.qsc" :rules="validateRules.floorRules" maxlength="3" :counter="3"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="终止层" v-model="huItem.zhzhc" :rules="validateRules.floorRules" maxlength="3" :counter="3"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="名义层" v-model="huItem.mylc" :rules="validateRules.floorRules" maxlength="3" :counter="3"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="单元" v-model="huItem.dy" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="室号/部位" v-model="huItem.fh" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="坐落" v-model="huItem.zl" auto-grow disabled></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="建筑结构" v-model="huItem.jzjg" :items="$selectList.jzjg" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="规划用途" v-model="huItem.ghyt" :items="$selectList.ghyt" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="房屋类型" v-model="huItem.fwlx" :items="$selectList.fwlx" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="户型" v-model="huItem.hx" :items="$selectList.hx" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="户型结构" v-model="huItem.hxjg" :items="$selectList.hxjg" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="面积单位" v-model="huItem.mjdw" :items="$selectList.mjdw" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty" disabled></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="建筑面积" v-model="huItem.jzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="套内建筑面积" v-model="huItem.tnjzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="分摊建筑面积" v-model="huItem.ftjzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="地下部分建筑面积" v-model="huItem.dxbfjzmj" :rules="validateRules.mjRules" maxlength="15"
												 :counter="15"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="其他建筑面积" v-model="huItem.qtjzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="分摊系数" v-model="huItem.ftxs" :rules="validateRules.mjRules" maxlength="15" :counter="15"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="共有土地面积" v-model="huItem.gytdmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="分摊土地面积" v-model="huItem.fttdmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="独用土地面积" v-model="huItem.dytdmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="说明" v-model="huItem.shm" :rules="validateRules.NOEmpty" auto-grow maxlength="500"
												 :counter="500"></bit-input>
											</v-col>
										</v-row>
									</v-card>
								</v-expansion-panel-content>
							</v-expansion-panel>
						</v-expansion-panels>
						<v-btn v-show="!is_success" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="qzx()">
							保存
						</v-btn>
					</v-form>

				</v-col>
			</v-row>
		</v-container>

		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>期幢</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
			<v-btn>
				<span>现幢</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
			<v-btn>
				<span>期户</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>
			<v-btn>
				<span>现户</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>
		</v-bottom-navigation>
	</v-container>
</template>

<script>
	import {
		NOEmpty,
		floatRules,
		float3Rules,
		float6Rules,
		intRules,
		mjRules
	} from '../../../../../../common/validate-rules'
	import {
		getZh1ByTj,
		zh1Split
	} from '../../../../../../apis/ctt-zh'
	import {
		zy_query,
		zy_querybycjr
	} from '../../../../../../apis/ctt-hu.js'
	export default {
		data: () => ({
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_1: false, //期幢、期房的区域
			//是否操作成功
			is_success: false,
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float3Rules,
				float6Rules,
				intRules,
				mjRules
			},
			zhxx: null, //期幢
			zhxx_xf: null, //现幢
			oldHuList: [], //期幢下户的集合
			newHuList: [],
			valid_zh: false, //form表单校验结果
			valid_hu: false, //form2表单校验结果
			menu1: false, //日期组件
			qxfItems: [{
					text: '期房',
					value: 2,
				},
				{
					text: '现房',
					value: 3,
				}
			],
			zdxhItems: [],
			//新户是否操作完毕老户
			operedHxhList: [],
			chaifen_sunList: {},
			zhujian: 0,
			
			paramObj: null,
			ywxh: null,
			zxh: null,
		}),
		created() {
			//获取宗地
			console.log("created")
			this.paramObj = this.$bit.router.get(this)
			this.ywxh = this.paramObj.ywxh;
			this.zxh = this.paramObj.zxh;
			this.$http.post("/businesszy/zd/query", {
					"query": {
						"issfyx": "1"
					}
				})
				.then(res => {
					this.zdxhItems = res
				});
			// 通过接口获取
			let pData = {
				"query": {}
			}
			pData.query.zxh = this.zxh
			pData.query.issfyx = "1"
			getZh1ByTj(pData).then(resp => {
				//获取数据并校验数据
				console.log(pData)
				this.zhxx = resp.rows[0];
				console.log(this.zhxx)
				this.zhxx.jzhwzht = this.zhxx.jzhwzht + "";
				//默认将原幢信息复制两份到拆分后的幢
				this.zhxx_xf = JSON.parse(JSON.stringify(this.zhxx));
				//现房的信息修改
				this.zhxx_xf.jzhwzht = "3";
				this.zhxx_xf.zxh = null;
			});
			zy_querybycjr("h", this.pageNo, 9999, {
				zxh: this.zxh
			}).then(resp => {
				this.oldHuList = resp.rows;
			})
		},
		watch: {

		},
		methods: {
			/**变更
			 * @param {Object} i
			 */
			bianGeng(i, huItem) {
				console.log("变更")
				huItem._is_biangeng = true;
				let newHu1 = JSON.parse(JSON.stringify(huItem));
				newHu1.biaoti = "原户序号" + newHu1.hxh + "-变更"
				newHu1.old_hxh = newHu1.hxh;
				//新房某些信息置空
				newHu1.hxh = null;
				newHu1.ywbh = null;
				newHu1.jzhwzht = 3;
				newHu1._oldObj = huItem;
				newHu1._sun = 1; //注意
				newHu1._sunList = [];
				newHu1._pk = 0;
				this.chaifen_sunList[newHu1.old_hxh] = [];
				this.chaifen_sunList[newHu1.old_hxh].push(newHu1);
				this.newHuList.push(newHu1);
			},
			//拆分
			chaifen(i, huItem) {
				console.log("拆分" + i);
				let newHu1 = JSON.parse(JSON.stringify(huItem));
				this.zhujian = this.zhujian + 1;
				newHu1._pk = this.zhujian;
				newHu1.biaoti = newHu1._pk; //拆分的标题
				newHu1._is_chaifen = true;
				newHu1._sun = null;
				//将拆分对象挂靠到界面对象上
				console.log("儿子数量", this.chaifen_sunList[huItem.old_hxh].length)
				this.newHuList.splice(i + this.chaifen_sunList[huItem.old_hxh].length, 0, newHu1);
				this.chaifen_sunList[huItem.old_hxh].push(newHu1);
				huItem._sun = this.chaifen_sunList[huItem.old_hxh].length; //更新儿子数量
				console.log("儿子数量", this.chaifen_sunList[huItem.old_hxh].length)
				//新户list增加拆分对象
				// this.newHuList.splice(i + 1, 0, newHu1);

			},
			/**删除
			 * @param {Object} i
			 */
			shanchu(i, sunObj) {
				console.log("shanchu")
				this.newHuList.splice(i, 1);
				for (let index in this.chaifen_sunList[sunObj.old_hxh]) {
					console.log("删除判断");
					if (this.chaifen_sunList[sunObj.old_hxh][index]._pk == sunObj._pk) {
						this.chaifen_sunList[sunObj.old_hxh].splice(index, 1);
					}
				}
				this.chaifen_sunList[sunObj.old_hxh][0]._sun = this.chaifen_sunList[sunObj.old_hxh].length;
			},
			//勾选
			gouXuan(i) {
				console.log("勾选", this.oldHuList[i])
				this.oldHuList[i]._check = !this.oldHuList[i]._check;
			},
			//合并
			hebing() {
				let newHu1 = null; //定义一个合并操作对象
				for (let old of this.oldHuList) {
					if (old._check && old._is_hebing != true) {
						// old._is_hebing = true; //标记为合并
						if (!newHu1) {
							newHu1 = JSON.parse(JSON.stringify(old)); //以第一个选中的为对象进行复制
							//新房某些信息置空
							newHu1.hxh = null;
							newHu1.ywbh = null;
							newHu1.jzhwzht = 3;
							newHu1.hdjdydm = null;
							newHu1.fbm = null;
							newHu1._oldArray = [];
						}
						newHu1._oldArray.push(old);
					}
				}
				if (!newHu1 || newHu1._oldArray.length == 1) {
					this.$message.error("请至少选中两个进行合并！");
					return false;
				}
				//标记位合并，使之隐藏
				for (let old of newHu1._oldArray) {
					old._is_hebing = true; //标记为合并
				}
				newHu1.biaoti = "原户序号(" + (newHu1._oldArray.map(item => item.hxh)) + ")-合并";
				this.newHuList.push(newHu1);
			},
			//还原
			huanyuan(i, obj) {
				if (obj._oldObj) { //变更，拆分而来的
					obj._oldObj._is_biangeng = false;
				} else { //合并来的
					for (let old_hebing of obj._oldArray) {
						old_hebing._is_hebing = false;
						old_hebing._check = false;
					}
				}

				this.newHuList.splice(i, 1);
			},

			/**
			 * 保存
			 */
			qzx() {
				console.log("期转现保存")
				//校验幢信息
				this.$refs.form.validate();
				if (!this.valid_zh) {
					this.$message.error("现幢必填信息不能为空！");
					this.activeBtn = 1;
					return false;
				}
				let dsmj = parseFloat(this.zhxx_xf.dsmj)
				let jzmj = parseFloat(this.zhxx_xf.jzmj)
				let dxmj = parseFloat(this.zhxx_xf.dxmj)
				let dscs = parseInt(this.zhxx_xf.dscs)
				let zcs = parseInt(this.zhxx_xf.zcs)
				let dxcs = parseInt(this.zhxx_xf.dxcs)
				if (dsmj > jzmj) {
					this.$message.error('地上面积大于建筑面积，不合理，请确认!')
					return false
				} else if (dxmj > jzmj) {
					this.$message.error('地下面积大于建筑面积，不合理，请确认!')
					return false
				} else if (jzmj != (dsmj + dxmj)) {
					this.$message.error('建筑面积不等于地上面积加地下面积，不合理，请确认!')
					return false
				}
				if (dscs > zcs) {
					this.$message.error('地上层数大于总层数，不合理，请确认!')
					return false
				} else if (dxcs > zcs) {
					this.$message.error('地下层数大于总层数，不合理，请确认!')
					return false
				} else if (zcs != (dscs + dxcs)) {
					this.$message.error('总层数不等于地上层数加地下层数，不合理，请确认!')
					return false
				}
				//未操作期户列表
				if (this.newHuList.length == 0) {
					this.$message.error("请操作期户列表，完成期转现！");
					this.activeBtn = 2;
					return false;
				}
				//准备户操作数据
				let hs = [];
				//校验-户是否变更完毕
				this.operedHxhList = [];
				for (let hu of this.newHuList) {
					if (hu.old_hxh) { //变更或拆分来的
						if (this.operedHxhList.indexOf(hu.old_hxh) > -1) {
							console.log("已经包含");
						} else {
							this.operedHxhList.push(hu.old_hxh);
						}
						//组装发送数据
						if (hu._sun == 1) { //一对一变更
							let temp = {
								oldh: [],
								h: []
							};
							temp.oldh.push(hu._oldObj);
							temp.h.push(hu);
							hs.push(temp);
						} else if (hu._sun > 1) { //一对多变更
							let temp = {
								oldh: [],
								h: []
							};
							temp.oldh.push(hu._oldObj);
							temp.h = this.chaifen_sunList[hu._oldObj.hxh];
							hs.push(temp);
						}
					} else {
						for (let oldHu of hu._oldArray) {
							if (this.operedHxhList.indexOf(oldHu.hxh) > -1) {
								console.log("已经包含");
							} else {
								this.operedHxhList.push(oldHu.hxh);
							}
						}
						//组装一对多变更数据
						let temp = {
							oldh: [],
							h: []
						};
						temp.oldh = hu._oldArray;
						temp.h.push(hu);
						hs.push(temp);
					}
				}
				if (this.operedHxhList.length !== this.oldHuList.length) {
					this.$message.error("还有户没有完成期转现！");
					return false;
				}
				//完全转换后，判断现户数据，基本校验是否通过
				this.$refs.form2.validate();
				if (!this.valid_hu) {
					this.$message.error("现户列表必填信息不能为空！");
					return false;
				}
				//建筑面积校验
				for (let i in this.newHuList) {
					if (this.newHuList[i].jzmj != parseFloat(this.newHuList[i].tnjzmj) + parseFloat(this.newHuList[i].ftjzmj)) {
						this.$message.error('存在户标题[' + this.newHuList[i].biaoti + ']，建筑面积必须等于分摊建筑面积与套内建筑面积之和,请确认!')
						return false
					}
				}
				console.log("初步校验通过", this.newHuList);
				console.log("临时数据_sunList", this.chaifen_sunList)
				console.log("新=幢数据", this.zhxx_xf);
				console.log("新=户数据hs", hs);
				let postData = {
					ywxh: 6733,
					ywbh: null,
					oldzh1: [this.zhxx],
					zh1: [this.zhxx_xf],
					hs: hs
				};
				console.log("封装请求数据postData", postData);
				this.$http.post("/xxx", postData).then(res => {
					this.$message.success("操作成功");
				}).catch(err => {
					this.$message.error(err);
				});
			}
		},
	}
</script>
<style>
</style>
