<template>
	<v-container>
		<!-- 合并前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-expansion-panels>
				<v-expansion-panel v-for="(c1Item,i) in oldItems" :key="i" active-class="light-blue lighten-3">
					<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
					<v-expansion-panel-content>
						<v-card class="light-blue lighten-3">
							<v-row>
								<!-- 层信息 -->
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层序号" v-model="c1Item.zrzh" readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select label="幢坐落" v-model="c1Item.ch" :items="zh1" readonly item-text="zl" item-value="zxh"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="自然起始层" v-model="c1Item.zrqsc" maxlength="20" :counter="20" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="自然终止层" v-model="c1Item.zrzzc" maxlength="20" :counter="20" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="名义层" v-model="c1Item.myc" maxlength="50" :counter="50" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层建筑面积" v-model="c1Item.cjzmj" maxlength="15" :counter="15" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层套内建筑面积" v-model="c1Item.ctnjzmj" maxlength="15" :counter="15" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层阳台面积" v-model="c1Item.cytmj" maxlength="15" :counter="15" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层共有建筑面积" v-model="c1Item.cgyjzmj" maxlength="15" :counter="15" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层分摊建筑面积" v-model="c1Item.cftjzmj" maxlength="15" :counter="15" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层半墙面积" v-model="c1Item.cbqmj" maxlength="15" :counter="15" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="层高" v-model="c1Item.cg" maxlength="15" :counter="15" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="水平投影面积" v-model="c1Item.sptymj" maxlength="15" :counter="15" 
									readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="说明" v-model="c1Item.sm" maxlength="500" :counter="500" 
									auto-grow readonly></bit-input>
								</v-col>
							</v-row>
						</v-card>
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
		</v-container>
		<!-- 合并后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-card v-if="obj" class="light-blue lighten-3 pa-3">
					<v-row>
						<!-- 层信息 -->
						<v-col v-show="obj.zrzh" class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层序号" v-model="obj.zrzh" disabled></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select label="幢坐落" v-model="obj.ch" :items="zh1" :readonly="!isEditing_2" item-text="zl" item-value="zxh"
							:rules="validateRules.NOEmpty"></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="自然起始层" v-model="obj.zrqsc" :rules="validateRules.floorRules" maxlength="20" :counter="20" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="自然终止层" v-model="obj.zrzzc" :rules="validateRules.floorRules" maxlength="20" :counter="20" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="名义层" v-model="obj.myc" :rules="validateRules.NOEmpty" maxlength="50" :counter="50" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层建筑面积" v-model="obj.cjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层套内建筑面积" v-model="obj.ctnjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层阳台面积" v-model="obj.cytmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层共有建筑面积" v-model="obj.cgyjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层分摊建筑面积" v-model="obj.cftjzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层半墙面积" v-model="obj.cbqmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="层高" v-model="obj.cg" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="水平投影面积" v-model="obj.sptymj" :rules="validateRules.floatRules" maxlength="15" :counter="15" 
							:readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="说明" v-model="obj.sm" :rules="validateRules.NOEmpty" maxlength="500" :counter="500" 
							auto-grow :readonly="!isEditing_2" :clearable="isEditing_2"></bit-input>
						</v-col>
					</v-row>
					<v-col class="py-0 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="blue darken-1" dark v-show="!is_success" @click="mergeSave()">保存</v-btn>
					</v-col>
				</v-card>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>合并前</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>

			<v-btn>
				<span>合并后</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
		</v-bottom-navigation>
	</v-container>
</template>

<script>
	import {NOEmpty,floorRules,floatRules} from '../../../common/validate-rules'
	import {zy_querybycjrzh, c1Merge} from '../../../apis/c1'
	
	export default {
		data: () => ({
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_2: true, //合并后区域
			//是否变更成功
			is_success: false,
			zh1: [],
			obj: null, //合并后户
			oldItems: [], //合并前户集合
			valid: true, //form表单校验结果
			current_dscs:null,
			current_dxcs:null,
			//校验规则
			validateRules: {
			    NOEmpty,
			    floorRules,
			    floatRules
			}
		}),
		computed: {
		},
		created() {
			//获取幢
			zy_querybycjrzh("zh1").then(resp => {
				for(let i in resp){
					resp[i].zxh=resp[i].zxh+""
				}
				this.zh1 = resp;
			}).catch((err) => {
				this.$message.error(err);
			});
			//vuex获取待合并层信息
			this.oldItems=this.$store.state.CTTYw.zy.origins;
			console.log(this.oldItems)
			//默认将第一个待合并户信息复制到合并后的户
			this.obj = JSON.parse(JSON.stringify(this.oldItems[0]))
			this.obj.ywbh = null;
			this.obj.zrzh = null;
		},
		watch: {

		},
		methods: {
			/**
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					//校验层是否合理
					if(this.obj&&this.obj.ch){
						let _zrqsc = parseInt(this.obj.zrqsc)
						let _zrzzc = parseInt(this.obj.zrzzc)
						for(let i in this.zh1){
							let zh=this.zh1[i]
							if(this.obj.ch==zh.zxh){
								this.current_dscs=zh.dscs
								this.current_dxcs=zh.dxcs
								break
							}
						}
						if(_zrqsc>_zrzzc){
							this.$message.error('层的自然起始层('+_zrqsc+')不能大于自然终止层('+_zrzzc+')，请确认!')
							return false
						}else if(_zrzzc>this.current_dscs){
							this.$message.error('层的自然终止层('+_zrzzc+')不能大于当前幢的地上层数('+this.current_dscs+')，请确认!')
							return false
						}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > this.current_dxcs)){
							this.$message.error('层的自然起始层('+_zrqsc+')不能在当前幢地下层数('+this.current_dxcs+')之下，请确认!')
							return false
						}
					}
					c1Merge(this.oldItems, this.obj).then(resp => {
						let c1 = resp.c1[0]
						this.obj.zrzh = c1.zrzh
						this.is_success = true
						this.isEditing_2 = false
						this.$message.success(this.$CT.OPER_SUCCESS)
					}).catch((err) => {
						this.$message.error(err);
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
