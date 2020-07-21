<template>
	<v-container fluid>
		<!-- 业务基本信息 -->
		<template>
			<div class="bit-title">
				<bit-title title="业务信息"></bit-title>
			</div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="6">
										<bit-input disabled label="业务编号" :value="ywbh"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="6">
										<bit-input disabled label="业务名称" :value="yewuMap.llywmc"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 期幢 -->
		<v-container v-if="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12">
					<div class="bit-title">
						<bit-title title="期幢"></bit-title>
					</div>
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
								<bit-input label="幢登记单元代码" v-model="zhxx.zhdjdydm" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="幢编码" v-model="zhxx.zhbm" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="宗地坐落" v-model="zhxx.zdzl" auto-grow disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="项目名称" v-model="zhxx.xmmc" maxlength="50" :counter="50" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="开发单位" v-model="zhxx.kfdwmc" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="测绘单位" v-model="zhxx.chdwmc" disabled auto-grow></bit-input>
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
		<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12">
					<div class="bit-title">
						<bit-title title="现幢"></bit-title>
					</div>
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
									<bit-input label="幢登记单元代码" v-model="zhxx_xf.zhdjdydm" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢编码" v-model="zhxx_xf.zhbm" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="宗地坐落" v-model="zhxx_xf.zdzl" auto-grow disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="项目名称" v-model="zhxx_xf.xmmc" :rules="validateRules.NOEmpty" maxlength="50" :counter="50"
									 clearable :disabled="!ifEdit" auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="开发单位" v-model="zhxx_xf.kfdwmc" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="测绘单位" v-model="zhxx_xf.chdwmc" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="路街巷" v-model="zhxx_xf.ljx" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
									 clearable auto-grow :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="小区/院号" v-model="zhxx_xf.xqyh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20"
									 clearable auto-grow :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="楼号" v-model="zhxx_xf.lh" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
									 clearable auto-grow :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="坐落" v-model="zhxx_xf.zl" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
									 clearable auto-grow disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="总层数" v-model="zhxx_xf.zcs" :rules="validateRules.NOEmpty" maxlength="3" :counter="3"
									 clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地上层数" v-model="zhxx_xf.dscs" :rules="validateRules.NOEmpty" maxlength="3" :counter="3"
									 clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地下层数" v-model="zhxx_xf.dxcs" :rules="validateRules.NOEmpty" maxlength="3" :counter="3"
									 clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-date label="建成年代" :value="zhxx_xf.jcnd" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="面积单位" v-model="zhxx_xf.mjdw" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
									 :items="$selectList.mjdw" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="建筑面积" v-model="zhxx_xf.jzmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地上面积" v-model="zhxx_xf.dsmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地下面积" v-model="zhxx_xf.dxmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="建筑结构" v-model="zhxx_xf.jzjg1" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
									 :items="$selectList.jzjg" :disabled="!ifEdit"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="规划用途" v-model="zhxx_xf.ghyt1" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
									 :items="$selectList.ghyt" :disabled="!ifEdit"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="分摊系数" v-model="zhxx_xf.ftxs" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 type="number" clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="共有土地面积" v-model="zhxx_xf.gytdmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 type="number" clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="分摊土地面积" v-model="zhxx_xf.fttdmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 type="number" clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="独用土地面积" v-model="zhxx_xf.dytdmj" :rules="validateRules.NOEmpty" maxlength="15" :counter="15"
									 type="number" clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢图元序号" v-model="zhxx_xf.ztyxh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20"
									 type="number" clearable :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢图元编码" v-model="zhxx_xf.ztybm" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
									 clearable auto-grow :disabled="!ifEdit"></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="说明" v-model="zhxx_xf.shm" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
									 clearable auto-grow :disabled="!ifEdit"></bit-input>
								</v-col>
							</v-row>
						</v-card>
					</v-form>
				</v-col>
			</v-row>
		</v-container>
		<!-- 期幢-户列表 -->

		<v-container v-if="activeBtn == 2" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12" sm="12">
					<div class="bit-title">
						<bit-title title="期户"></bit-title>
					</div>
					<v-expansion-panels>
						<v-expansion-panel v-for="(huItem,i) in oldHuList" :key="i" active-class="">
							<v-expansion-panel-header>
								{{'期户序号'+huItem.hxh}}
							</v-expansion-panel-header>
							<v-expansion-panel-content>
								<v-card class="pa-4">
									<v-row>
										<!-- 户信息 -->
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input label="户序号" v-model="huItem.hxh" disabled></bit-input>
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
				</v-col>
			</v-row>
		</v-container>

		<!-- 现幢-户列表 -->
		<v-container v-if="activeBtn == 3" class="pa-0 mb-12 pb-4" fluid>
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
								</v-expansion-panel-header>
								<v-expansion-panel-content>
									<v-card class="pa-4">
										<v-row>
											<!-- 户信息 -->
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="户序号" v-model="huItem.hxh" disabled></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="户登记单元代码" v-model="huItem.hdjdydm" auto-grow disabled></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="户编码" v-model="huItem.fbm" auto-grow disabled></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="户号" v-model="huItem.hh" :rules="validateRules.intRules" maxlength="6" :counter="6"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="起始层" v-model="huItem.qsc" :rules="validateRules.floorRules" maxlength="3" :counter="3"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="终止层" v-model="huItem.zhzhc" :rules="validateRules.floorRules" maxlength="3" :counter="3"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="名义层" v-model="huItem.mylc" :rules="validateRules.floorRules" maxlength="3" :counter="3"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="单元" v-model="huItem.dy" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="室号/部位" v-model="huItem.fh" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="坐落" v-model="huItem.zl" auto-grow disabled></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="建筑结构" v-model="huItem.jzjg" :items="$selectList.jzjg" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="规划用途" v-model="huItem.ghyt" :items="$selectList.ghyt" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="房屋类型" v-model="huItem.fwlx" :items="$selectList.fwlx" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="户型" v-model="huItem.hx" :items="$selectList.hx" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="户型结构" v-model="huItem.hxjg" :items="$selectList.hxjg" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-select label="面积单位" v-model="huItem.mjdw" :items="$selectList.mjdw" item-text="dickey" item-value="dickey"
												 :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="建筑面积" v-model="huItem.jzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="套内建筑面积" v-model="huItem.tnjzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="分摊建筑面积" v-model="huItem.ftjzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="地下部分建筑面积" v-model="huItem.dxbfjzmj" :rules="validateRules.mjRules" maxlength="15"
												 :counter="15" clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="其他建筑面积" v-model="huItem.qtjzmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="分摊系数" v-model="huItem.ftxs" :rules="validateRules.mjRules" maxlength="15" :counter="15"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="共有土地面积" v-model="huItem.gytdmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="分摊土地面积" v-model="huItem.fttdmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="独用土地面积" v-model="huItem.dytdmj" :rules="validateRules.mjRules" maxlength="15" :counter="15"
												 clearable :disabled="!ifEdit"></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="6" lg="4">
												<bit-input label="说明" v-model="huItem.shm" :rules="validateRules.NOEmpty" auto-grow maxlength="500"
												 :counter="500" clearable :disabled="!ifEdit"></bit-input>
											</v-col>
										</v-row>
									</v-card>
								</v-expansion-panel-content>
							</v-expansion-panel>
						</v-expansion-panels>
					</v-form>
				</v-col>
			</v-row>
		</v-container>
		<v-btn v-show="!is_success && showCancelBtn == true" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark
		 right bottom @click="qzxCancel()">
			注销
		</v-btn>
		<v-btn v-show="!is_success && ifEdit" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom
		 @click="qzx()">
			保存
		</v-btn>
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
	} from '@/common/validate-rules'
	import {
		getZh1ByTj,
		zh1Split
	} from '@/apis/ctt-zh'
	import {
		zy_query,
	} from '@/apis/ctt-yw/zy.js'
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
			zhuxiao_hs: [],//用于期转现注销，反转对象
			valid_zh: false, //form表单校验结果
			valid_hu: false, //form2表单校验结果
			qxfItems: [{
					text: '期房',
					value: "2",
				},
				{
					text: '现房',
					value: "3",
				}
			],

			paramObj: null,
			ywbh: null,
			ywxh: null,
			yewuMap: {},
			ifEdit: null, //能否编辑保存
			showCancelBtn: null //注销
		}),
		created() {
			this.paramObj = this.$bit.router.get(this);
			console.log("created", this.paramObj)
			this.ywbh = this.paramObj.ywbh;
			this.ywxh = this.paramObj.ywxh;
			this.ifEdit = this.paramObj.ifEdit;
			this.showCancelBtn = this.paramObj.showCancelBtn;
			this.zhuxiaoYwxh = this.paramObj.zhuxiaoYwxh;
			this.doFresh();
		},
		watch: {

		},
		methods: {
			//刷新
			doFresh() {
				//置空
				this.zhxx = null; //期幢
				this.zhxx_xf = null; //现幢
				this.oldHuList = []; //期幢下户的集合
				this.newHuList = [];
				// 通过接口获取
				let pData = {
					"query": {}
				}
				pData.query.zxh = this.zxh
				pData.query.issfyx = "1"

				//获取业务相关的业务信息、资源信息（期幢、现幢、期户列表、现户列表）
				this.$http.post("/businesszy/zh1/queryywdetail", {
					"ywbh": this.ywbh
				}).then(res => {
					console.log("queryywdetail", res);
					this.yewuMap = res;
					this.zhxx = res.oldzh1 ? res.oldzh1[0] : {}; //期幢
					this.zhxx.jzhwzht = this.zhxx.jzhwzht + "";
					this.zhxx_xf = res.zh1 ? res.zh1[0] : {}; //现幢
					this.zhxx_xf.jzhwzht = this.zhxx_xf.jzhwzht + "";
					for (let oneOper of res.hs) {
						//用于注销时反转对象
						let temp = {
							oldh: [],
							h: []
						};
						temp.oldh.push(JSON.parse(JSON.stringify(oneOper.h[0])));
						temp.h.push(JSON.parse(JSON.stringify(oneOper.oldh[0])));
						this.zhuxiao_hs.push(temp);
						//用于底部导航，期户、现户分开展示需要的两个list。
						this.oldHuList = this.oldHuList.concat(oneOper.oldh);
						//将老的hu信息挂靠到新户上
						oneOper.h[0]._oldObj = oneOper.oldh[0]; //默认只能一对一期转现，所以取第一个
						oneOper.h[0].biaoti = `期户序号${oneOper.oldh[0].hxh}【现户序号${oneOper.h[0].hxh}】`
						console.log("新户是否挂靠老户信息", oneOper.h[0])
						this.newHuList = this.newHuList.concat(oneOper.h);
					}
				});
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
				this.$refs.form2.validate();
				if (!this.valid_hu) {
					this.$message.error("每个现户的可输入信息都不能为空！");
					return false;
				}
				//建筑面积校验
				for (let newHu of this.newHuList) {
					if (newHu.jzmj != parseFloat(newHu.tnjzmj) + parseFloat(newHu.ftjzmj)) {
						this.$message.error('存在户，[' + newHu.biaoti + ']，建筑面积必须等于分摊建筑面积与套内建筑面积之和,请确认!')
						return false
					}
				}
				//准备户操作数据
				let hs = [];
				for (let hu of this.newHuList) {
					let temp = {
						oldh: [],
						h: []
					};
					temp.oldh.push(hu._oldObj);
					temp.h.push(hu);
					hs.push(temp);
				}
				console.log("新=幢数据", this.zhxx_xf);
				console.log("初步校验通过", this.newHuList);
				console.log("新=户数据hs", hs);
				let postData = {
					ywxh: this.yewuMap.ywxh,
					ywbh: this.ywbh,
					oldzh1: [this.zhxx],
					zh1: [this.zhxx_xf],
					hs: hs
				};
				this.$http.post("/businesszy/qzx", postData).then(res => {
					this.is_success = true;
					// this.doFresh();
					this.$message.success("操作成功");
				}).catch(err => {
					this.$message.error(err);
				});
			},
			//注销
			qzxCancel() {
				console.log("注销");
				//oldzh1：传现幢,zh1：传期幢；幢的jzhwzht得变为对应的字段。
				let p_oldzh1 = JSON.parse(JSON.stringify(this.zhxx_xf));
				let p_zh1 = JSON.parse(JSON.stringify(this.zhxx));
				//hs里，oldh：传现房；h：传期房。在查询接口返回里，已经处理完成，封装在this.zhuxiao_hs
				let postData = {
					ywxh: this.zhuxiaoYwxh,
					ywbh: null,
					oldzh1: [p_oldzh1],
					zh1: [p_zh1],
					hs: this.zhuxiao_hs,
				};
				this.$http.post("/businesszy/qzxZx", postData).then(res => {
					this.is_success = true;
					this.$message.success("操作成功");
				}).catch(err => {
					this.$message.error(err);
				});
			}
		}
	}
</script>
<style>
</style>
