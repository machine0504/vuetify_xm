<template>
	<v-container>
		<!-- 期幢 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-card v-if="zhxx" class="pa-3">
				<v-row>
					<!-- 楼栋信息 -->
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="幢序号" v-model="zhxx.zxh" clearable outlined dense disabled></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="建筑物状态" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zhxx.jzhwzht" hint="必填"
						 persistent-hint item-text="text" item-value="value" :items="qxfItems" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="幢登记单元代码" v-model="zhxx.zhdjdydm" auto-grow outlined :rows="rows" dense disabled></v-textarea>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="幢编码" v-model="zhxx.zhbm" clearable outlined dense disabled></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="宗地坐落" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zhxx.zdxh" hint="必填"
						 persistent-hint item-text="zl" item-value="zdxh" :items="zdxhItems" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="项目名称" maxlength="50" :counter="50" v-model="zhxx.xmmc" :readonly="!isEditing_1" :clearable="isEditing_1"
						 outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="路街巷" v-model="zhxx.ljx" maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_1"
						 :clearable="isEditing_1" auto-grow outlined :rows="rows" dense></v-textarea>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="小区/院号" v-model="zhxx.xqyh" maxlength="20" :counter="20" hint="必填" persistent-hint :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="楼号" v-model="zhxx.lh" maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="坐落" v-model="zhxx.zl" auto-grow outlined :rows="rows" dense disabled></v-textarea>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="总层数" v-model="zhxx.zcs" maxlength="6" :counter="6" hint="必填" persistent-hint :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="地上层数" v-model="zhxx.dscs" maxlength="4" :counter="4" hint="必填" persistent-hint :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="地下层数" v-model="zhxx.dxcs" maxlength="4" :counter="4" hint="必填" persistent-hint :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-menu v-model="menu1" :close-on-content-click="false" :nudge-right="40" transition="scale-transition" offset-y
						 min-width="290px">
							<template v-slot:activator="{ on, attrs }">
								<v-text-field outlined label="建成年代" color="#9575cd" v-model="zhxx.jcnd" v-bind="attrs" v-on="on" dense disabled></v-text-field>
							</template>
							<v-date-picker v-model="zhxx.jcnd" @input="menu1 = false"></v-date-picker>
						</v-menu>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="面积单位" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zhxx.mjdw" hint="必填"
						 persistent-hint item-text="dickey" item-value="dickey" :items="$selectList.mjdw" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="建筑面积" v-model="zhxx.jzmj" maxlength="15" :counter="15" hint="必填" persistent-hint :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="地上面积" v-model="zhxx.dsmj" maxlength="15" :counter="15" hint="必填" persistent-hint :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="地下面积" v-model="zhxx.dxmj" maxlength="15" :counter="15" hint="必填" persistent-hint :readonly="!isEditing_1"
						 :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="建筑结构" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zhxx.jzjg1" hint="必填"
						 persistent-hint item-text="dickey" item-value="dickey" :items="$selectList.jzjg" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="规划用途" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zhxx.ghyt1" hint="必填"
						 persistent-hint item-text="dickey" item-value="dickey" :items="$selectList.ghyt" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="分摊系数" v-model="zhxx.ftxs" :readonly="!isEditing_1" :clearable="isEditing_1" type="number"
						 maxlength="15" :counter="15" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="共有土地面积" v-model="zhxx.gytdmj" :readonly="!isEditing_1" :clearable="isEditing_1" type="number"
						 maxlength="15" :counter="15" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="分摊土地面积" v-model="zhxx.fttdmj" :readonly="!isEditing_1" :clearable="isEditing_1" type="number"
						 maxlength="15" :counter="15" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="独用土地面积" v-model="zhxx.dytdmj" :readonly="!isEditing_1" :clearable="isEditing_1" type="number"
						 maxlength="15" :counter="15" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="幢图元序号" v-model="zhxx.ztyxh" :readonly="!isEditing_1" :clearable="isEditing_1" type="number"
						 maxlength="20" :counter="20" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="幢图元编码" v-model="zhxx.ztybm" :readonly="!isEditing_1" :clearable="isEditing_1" maxlength="100"
						 :counter="100" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="说明" v-model="zhxx.shm" :rows="rows" :readonly="!isEditing_1" :clearable="isEditing_1"
						 maxlength="500" :counter="500" auto-grow outlined dense></v-textarea>
					</v-col>
				</v-row>
			</v-card>
		</v-container>
		<!-- 期幢-户列表 -->

		<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
			<v-expansion-panels>
				<v-expansion-panel v-for="(zhItem,i) in newItems" :key="i" active-class="light-blue lighten-3">
					<v-expansion-panel-header>序号{{i+1}}
						<v-btn v-show="i > 1 && !is_success" absolute="" right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
					</v-expansion-panel-header>
					<v-expansion-panel-content>
						<v-card class="light-blue lighten-3">
							<v-row>
								<!-- 户信息 -->
								<v-col class="py-0" cols="12" sm="6">
									<v-text-field label="幢序号" v-model="zhItem.zxh" clearable outlined dense disabled></v-text-field>
								</v-col>

							</v-row>
						</v-card>
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
			<v-btn v-show="!is_success" class="nav_btn_fab_b_2" color="blue darken-3" fab fixed dark right bottom @click="addNew()">
				添加
			</v-btn>
			<v-btn v-show="!is_success" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="splitSave()">
				保存
			</v-btn>
		</v-container>


		<!-- 现幢 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 2" class="pa-0 mb-12 pb-4">
				<v-card v-if="zhxx" class="pa-3">
					<v-row>
						<!-- 楼栋信息 -->
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="幢序号" v-model="zhxx_xf.zxh" clearable outlined dense disabled></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="建筑物状态" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zhxx_xf.jzhwzht" hint="必填"
							 persistent-hint item-text="text" item-value="value" :items="qxfItems" outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="幢登记单元代码" v-model="zhxx_xf.zhdjdydm" auto-grow outlined :rows="rows" dense disabled></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="幢编码" v-model="zhxx_xf.zhbm" clearable outlined dense disabled></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="宗地坐落" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zhxx_xf.zdxh" hint="必填"
							 persistent-hint item-text="zl" item-value="zdxh" :items="zdxhItems" outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="项目名称" maxlength="50" :counter="50" v-model="zhxx_xf.xmmc" :readonly="!isEditing_1"
							 :clearable="isEditing_1" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="路街巷" v-model="zhxx_xf.ljx" maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_1"
							 :clearable="isEditing_1" auto-grow outlined :rows="rows" dense></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="小区/院号" v-model="zhxx_xf.xqyh" maxlength="20" :counter="20" hint="必填" persistent-hint
							 :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="楼号" v-model="zhxx_xf.lh" maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_1"
							 :clearable="isEditing_1" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="坐落" v-model="zhxx_xf.zl" auto-grow outlined :rows="rows" dense disabled></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="总层数" v-model="zhxx_xf.zcs" maxlength="6" :counter="6" hint="必填" persistent-hint :readonly="!isEditing_1"
							 :clearable="isEditing_1" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地上层数" v-model="zhxx_xf.dscs" maxlength="4" :counter="4" hint="必填" persistent-hint :readonly="!isEditing_1"
							 :clearable="isEditing_1" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地下层数" v-model="zhxx_xf.dxcs" maxlength="4" :counter="4" hint="必填" persistent-hint :readonly="!isEditing_1"
							 :clearable="isEditing_1" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-menu v-model="menu1" :close-on-content-click="false" :nudge-right="40" transition="scale-transition" offset-y
							 min-width="290px">
								<template v-slot:activator="{ on, attrs }">
									<v-text-field outlined label="建成年代" color="#9575cd" v-model="zhxx_xf.jcnd" v-bind="attrs" v-on="on" dense
									 disabled></v-text-field>
								</template>
								<v-date-picker v-model="zhxx_xf.jcnd" @input="menu1 = false"></v-date-picker>
							</v-menu>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="面积单位" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zhxx_xf.mjdw" hint="必填"
							 persistent-hint item-text="dickey" item-value="dickey" :items="$selectList.mjdw" outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="建筑面积" v-model="zhxx_xf.jzmj" maxlength="15" :counter="15" hint="必填" persistent-hint
							 :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地上面积" v-model="zhxx_xf.dsmj" maxlength="15" :counter="15" hint="必填" persistent-hint
							 :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地下面积" v-model="zhxx_xf.dxmj" maxlength="15" :counter="15" hint="必填" persistent-hint
							 :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="建筑结构" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zhxx_xf.jzjg1" hint="必填"
							 persistent-hint item-text="dickey" item-value="dickey" :items="$selectList.jzjg" outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="规划用途" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zhxx_xf.ghyt1" hint="必填"
							 persistent-hint item-text="dickey" item-value="dickey" :items="$selectList.ghyt" outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊系数" v-model="zhxx_xf.ftxs" :readonly="!isEditing_1" :clearable="isEditing_1" type="number"
							 maxlength="15" :counter="15" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="共有土地面积" v-model="zhxx_xf.gytdmj" :readonly="!isEditing_1" :clearable="isEditing_1" type="number"
							 maxlength="15" :counter="15" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊土地面积" v-model="zhxx_xf.fttdmj" :readonly="!isEditing_1" :clearable="isEditing_1" type="number"
							 maxlength="15" :counter="15" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="独用土地面积" v-model="zhxx_xf.dytdmj" :readonly="!isEditing_1" :clearable="isEditing_1" type="number"
							 maxlength="15" :counter="15" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="幢图元序号" v-model="zhxx_xf.ztyxh" :readonly="!isEditing_1" :clearable="isEditing_1" type="number"
							 maxlength="20" :counter="20" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="幢图元编码" v-model="zhxx_xf.ztybm" :readonly="!isEditing_1" :clearable="isEditing_1" maxlength="100"
							 :counter="100" outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="说明" v-model="zhxx_xf.shm" :rows="rows" :readonly="!isEditing_1" :clearable="isEditing_1"
							 maxlength="500" :counter="500" auto-grow outlined dense></v-textarea>
						</v-col>
					</v-row>
				</v-card>
			</v-container>


		</v-form>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>期幢</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
			<v-btn>
				<span>期幢-户列表</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>
			<v-btn>
				<span>现幢</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
			<v-btn>
				<span>现幢-户列表</span>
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
		intRules
	} from '../../../common/validate-rules'
	import {
		getZh1ByTj,
		zh1Split
	} from '../../../apis/ctt-zh'
	import DatePicker from '@/components/date/DatePicker.vue'
	export default {
		components: {
			// DatePicker
		},
		data: () => ({
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_1: false, //拆分前区域
			isEditing_2: true, //拆分后区域
			//是否变更成功
			is_success: false,
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float3Rules,
				float6Rules,
				intRules
			},
			zhxx: null, //期幢
			zhxx_xf: null, //现幢
			newItems: [], //拆分后幢集合
			valid: true, //form表单校验结果
			rows: 1, //textarea默认一行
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
		}),
		created() {
			//获取宗地
			console.log("created")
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
			pData.query.zxh = this.$route.query.zxh
			pData.query.issfyx = "1"
			getZh1ByTj(pData).then(resp => {
				//获取数据并校验数据
				console.log(pData)
				this.zhxx = resp[0];
				console.log(this.zhxx)
				//默认将原幢信息复制两份到拆分后的幢
				this.zhxx_xf = JSON.parse(JSON.stringify(this.zhxx));
				this.zhxx_xf.jzhwzht = 3;
			});
		},
		watch: {

		},
		methods: {
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newZh1 = JSON.parse(JSON.stringify(this.zhxx));
					newZh1.ywbh = null;
					newZh1.zxh = null;
					newZh1.zhdjdydm = null;
					newZh1.zhbm = null;
					newZh1.zl = null;
					this.newItems.push(newZh1);
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
			},
			/**
			 * 拆分
			 */
			splitSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					for (let i = 0; i < this.newItems.length; i++) {
						let dsmj = parseFloat(this.newItems[i].dsmj)
						let jzmj = parseFloat(this.newItems[i].jzmj)
						let dxmj = parseFloat(this.newItems[i].dxmj)
						let dscs = parseInt(this.newItems[i].dscs)
						let zcs = parseInt(this.newItems[i].zcs)
						let dxcs = parseInt(this.newItems[i].dxcs)
						if (dsmj > jzmj) {
							this.$message.error('序号' + (i + 1) + '的幢的地上面积大于建筑面积，不合理，请确认!')
							return false
						} else if (dxmj > jzmj) {
							this.$message.error('序号' + (i + 1) + '的幢的地下面积大于建筑面积，不合理，请确认!')
							return false
						} else if (jzmj != (dsmj + dxmj)) {
							this.$message.error('序号' + (i + 1) + '的幢的建筑面积不等于地上面积加地下面积，不合理，请确认!')
							return false
						}
						if (dscs > zcs) {
							this.$message.error('序号' + (i + 1) + '的幢的地上层数大于总层数，不合理，请确认!')
							return false
						} else if (dxcs > zcs) {
							this.$message.error('序号' + (i + 1) + '的幢的地下层数大于总层数，不合理，请确认!')
							return false
						} else if (zcs != (dscs + dxcs)) {
							this.$message.error('序号' + (i + 1) + '的幢的总层数不等于地上层数加地下层数，不合理，请确认!')
							return false
						}
					}
					zh1Split(this.zhxx, this.newItems).then(resp => {
						console.log(resp)
						if (resp && resp.zh1 && resp.zh1.length > 0) {
							this.newItems = resp.zh1
						}
						this.is_success = true;

						this.$message.success("拆分成功");
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		},
	}
</script>
<style>
</style>
