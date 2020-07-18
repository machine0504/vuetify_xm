<template>
	<div class="page-detail pa-3">
	<!-- 业务基本信息 -->
	<template v-if="ywbh_yw">
		<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
		<div class="seller-content">
			<div class="seller-div mb-3">
				<v-card class="pt-2">
					<v-card-text class="py-2 px-0 pb-0" elevation="5">
						<v-row class="pa-0 ma-0">
							<template>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled label="业务编号" :value="ywbh_yw"></bit-input>
								</v-col>
							</template>
						</v-row>
					</v-card-text>
				</v-card>
			</div>
		</div>
	</template>
	<template>
		<div class="bit-title"><bit-title title="户信息"></bit-title></div>
		<div class="seller-content">
			<div class="seller-div mb-3">
				<v-card class="pa-3" v-show="activeBtn == 0">
		<!-- 拆分前 -->
		<v-container class="pa-0 mb-12 pb-4">
				<v-row class="pa-0 ma-0">
					<v-col v-show="obj.hxh" class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="户序号" v-model="obj.hxh" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-select label="幢坐落" v-model="obj.zxh" :items="zh1" disabled item-text="zl" item-value="zxh"></bit-select>
					</v-col>
					<v-col v-show="jzhwzht" class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="建筑物状态" v-model="jzhwzht" disabled></bit-input>
					</v-col>
					<v-col v-show="obj.hdjdydm" class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="户登记单元代码" v-model="obj.hdjdydm" auto-grow disabled></bit-input>
					</v-col>
					<v-col v-show="obj.fbm" class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="户编码" v-model="obj.fbm" auto-grow disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="户号" v-model="obj.hh" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="起始层" v-model="obj.qsc" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="终止层" v-model="obj.zhzhc" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="名义层" v-model="obj.mylc" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="单元" v-model="obj.dy" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="室号/部位" v-model="obj.fh" disabled></bit-input>
					</v-col>
					<v-col v-show="obj.zl" class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="坐落" v-model="obj.zl" auto-grow disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-select label="建筑结构" v-model="obj.jzjg" :items="$selectList.jzjg" 
						disabled item-text="dickey" item-value="dickey"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-select label="规划用途" v-model="obj.ghyt" :items="$selectList.ghyt"
						disabled item-text="dickey" item-value="dickey"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-select label="房屋类型" v-model="obj.fwlx" :items="$selectList.fwlx"
						disabled item-text="dickey" item-value="dickey"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-select label="户型" v-model="obj.hx" :items="$selectList.hx"
						disabled item-text="dickey" item-value="dickey"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-select label="户型结构" v-model="obj.hxjg" :items="$selectList.hxjg"
						disabled item-text="dickey" item-value="dickey"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-select label="面积单位" v-model="obj.mjdw" :items="$selectList.mjdw"
						disabled item-text="dickey" item-value="dickey"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="建筑面积" v-model="obj.jzmj" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="套内建筑面积" v-model="obj.tnjzmj" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="分摊建筑面积" v-model="obj.ftjzmj" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="地下部分建筑面积" v-model="obj.dxbfjzmj" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="其他建筑面积" v-model="obj.qtjzmj" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="分摊系数" v-model="obj.ftxs" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="共有土地面积" v-model="obj.gytdmj" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="分摊土地面积" v-model="obj.fttdmj" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="独用土地面积" v-model="obj.dytdmj" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="说明" v-model="obj.shm" auto-grow disabled></bit-input>
					</v-col>
				</v-row>
		</v-container>
		</v-card>
		<!-- 拆分后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
				<v-expansion-panels v-model="panel">
					<v-expansion-panel v-for="(huItem,i) in newItems" :key="i" active-class="">
						<v-expansion-panel-header>序号{{i+1}}
							<v-btn v-show="is_show_btn" absolute right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
						</v-expansion-panel-header>
						<v-expansion-panel-content>
							<v-row>
								<v-col v-show="huItem.hxh" class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="户序号" v-model="huItem.hxh" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="幢坐落" v-model="huItem.zxh" :items="zh1" disabled item-text="zl" item-value="zxh"></bit-select>
								</v-col>
								<v-col v-show="jzhwzht" class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="建筑物状态" v-model="jzhwzht" disabled></bit-input>
								</v-col>
								<v-col v-show="huItem.hdjdydm" class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="户登记单元代码" v-model="huItem.hdjdydm" auto-grow disabled></bit-input>
								</v-col>
								<v-col v-show="huItem.fbm" class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="户编码" v-model="huItem.fbm" auto-grow disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="户号" v-model="huItem.hh" :rules="validateRules.intRules" 
									maxlength="6" :counter="6" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="起始层" v-model="huItem.qsc" :rules="validateRules.floorRules" 
									maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="终止层" v-model="huItem.zhzhc" :rules="validateRules.floorRules"
									maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="名义层" v-model="huItem.mylc" :rules="validateRules.floorRules"
									maxlength="3" :counter="3" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="单元" v-model="huItem.dy" :rules="validateRules.NOEmpty"
									maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="室号/部位" v-model="huItem.fh" :rules="validateRules.NOEmpty"
									maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col v-show="huItem.zl" class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="坐落" v-model="huItem.zl" auto-grow disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="建筑结构" v-model="huItem.jzjg" :items="$selectList.jzjg" :disabled="is_success" 
									item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="规划用途" v-model="huItem.ghyt" :items="$selectList.ghyt" :disabled="is_success"
									item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="房屋类型" v-model="huItem.fwlx" :items="$selectList.fwlx" :disabled="is_success"
									item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="户型" v-model="huItem.hx" :items="$selectList.hx" :disabled="is_success"
									item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="户型结构" v-model="huItem.hxjg" :items="$selectList.hxjg" :disabled="is_success"
									item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="面积单位" v-model="huItem.mjdw" :items="$selectList.mjdw" :disabled="is_success"
									item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="建筑面积" v-model="huItem.jzmj" :rules="validateRules.mjRules"
									maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="套内建筑面积" v-model="huItem.tnjzmj" :rules="validateRules.mjRules"
									maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="分摊建筑面积" v-model="huItem.ftjzmj" :rules="validateRules.mjRules"
									maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="地下部分建筑面积" v-model="huItem.dxbfjzmj" :rules="validateRules.mjRules"
									maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="其他建筑面积" v-model="huItem.qtjzmj" :rules="validateRules.mjRules"
									maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="分摊系数" v-model="huItem.ftxs" :rules="validateRules.mjRules"
									maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="共有土地面积" v-model="huItem.gytdmj" :rules="validateRules.mjRules"
									maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="分摊土地面积" v-model="huItem.fttdmj" :rules="validateRules.mjRules"
									maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="独用土地面积" v-model="huItem.dytdmj" :rules="validateRules.mjRules"
									maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="说明" v-model="huItem.shm" :rules="validateRules.NOEmpty" auto-grow
									maxlength="500" :counter="500" :disabled="is_success" :clearable="!is_success"></bit-input>
								</v-col>
							</v-row>
						</v-expansion-panel-content>
					</v-expansion-panel>
				</v-expansion-panels>
				<v-btn v-show="is_show_btn" class="nav_btn_fab_b_2" color="blue darken-3" fab fixed dark right bottom @click="addNew()">
					添加
				</v-btn>
				<v-btn v-show="is_show_btn" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="splitSave()">
					保存
				</v-btn>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>拆分前</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>

			<v-btn>
				<span>拆分后</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>
		</v-bottom-navigation>
		
			</div>
			</div>
		</template>
		</div>
</template>

<script>
	import {
		NOEmpty,
		IDRules,
		nameRules,
		mobileRules,
		pasRules,
		validateCodeRules,
		mjRules,
		int3Rules,
		intRules,
		floorRules
	} from '@/common/validate-rules';
	import {zy_queryywdetail,zySplit} from '@/apis/ctt-yw/zy.js'
	
	export default {

		data: () => ({
			panel:0,
			paramObj:{},
			ywbh_yw:null,
			ywobj:{},
			hherr:true,
			fherr:true,
			zzl:'',
			jzhwzht:'',
			is_show_btn:true,
			zh1: [],
			rows: 1,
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
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				mjRules,
				int3Rules,
				intRules,
				floorRules
			},
			obj: {}, //拆分前户
			newItems: [], //拆分后单位集合
			valid: true, //form表单校验结果
		}),
		computed: {
		},
		created() {
			
			this.paramObj = this.$bit.router.get(this);
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//初始化幢数据
			this.$http.post("/businesszy/zh1/querybycjr", {"query":{"issfyx":"1"}})
			.then(resp => {
				this.zh1 = resp.rows;
				for(let i in this.zh1){
					if (this.obj.zxh == this.zh1[i].zxh){
						this.jzhwzht = this.zh1[i].qxfmc
						return null;
					}
				}
			})
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zycf'){
					//获取待拆分户信息
					if(this.paramObj.item.hxh){
						this.obj = this.paramObj.item
						//默认将原户信息复制两份到拆分后的户
						let newHu1 = JSON.parse(JSON.stringify(this.obj));
						newHu1.ywbh = null;
						newHu1.hxh = null;
						newHu1.hdjdydm = null;
						newHu1.fbm = null;
						newHu1.zl = null;
						this.newItems.push(newHu1);
						let newHu2 = JSON.parse(JSON.stringify(newHu1));
						this.newItems.push(newHu2);
					}else{
						this.$message.error("列表界面至拆分详情界面数据为空,请核实")
					}
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至拆分详情界面type参数为空,请核实")
			}
		},
		watch: {

		},
		methods: {
			getQxf(zxh){
				for(let i in this.zh1){
					if (zxh == this.zh1[i].zxh){
						this.jzhwzht = this.zh1[i].qxfmc
						break;
					}
				}
			},
			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
				}
				zy_queryywdetail('h',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.hs && resp.hs.length>0){
						let hs = resp.hs[0]
						if(hs.oldh && hs.oldh.length>0){
							this.obj=hs.oldh[0]
						}
						if(hs.h){
							this.newItems=hs.h
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 8063){
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zycf'){//新建first
					this.is_success = false
					this.is_show_btn=true
				}else{
					this.is_success = true
					this.is_show_btn=false
				}
			},
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newHu1 = JSON.parse(JSON.stringify(this.obj));
					newHu1.ywbh = null;
					newHu1.hxh = null;
					newHu1.hdjdydm = null;
					newHu1.fbm = null;
					newHu1.zl = null;
					this.newItems.push(newHu1);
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
					if(this.newItems.length < 2){
						this.$message.error("拆分后的户不应少于2个，请确认")
						return false
					}
					for (let i = 0; i < this.newItems.length-1; i++) {
						if(this.newItems[i].fh==this.newItems[i+1].fh){
							this.$message.error('拆分后序号'+(i+1)+'的户室号/部位与序号'+(i+2)+'的户室号/部位相同,需变更!')
							return false
						}
					}
					
					for (let i=0;i<this.newItems.length;i++) {
						let obj = this.newItems[i]
						if(obj.jzmj != parseFloat(obj.tnjzmj) + parseFloat(obj.ftjzmj)){
							this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
							return false
						}
						if(this.obj.fh == obj.fh){
							this.$message.error('拆分后序号'+(i+1)+'的户室号/部位与拆分前的户相同,需变更!')
							return false
						}
						let _zrqsc = parseInt(obj.qsc)
						let _zrzzc = parseInt(obj.zhzhc)
						let current_dscs = 0
						let current_dxcs = 0
						for(let i in this.zh1){
							let zh=this.zh1[i]
							if(obj.zxh==zh.zxh){
								current_dscs=zh.dscs
								current_dxcs=zh.dxcs
								break
							}
						}
						if(_zrqsc>_zrzzc){
							this.$message.error('序号'+(i+1)+'的户起始层('+_zrqsc+')不能大于终止层('+_zrzzc+')，请确认!')
							return false
						}else if(_zrzzc>current_dscs){
							this.$message.error('序号'+(i+1)+'的户终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
							return false
						}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
							this.$message.error('序号'+(i+1)+'的户起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
							return false
						}
					}
					let postData = {
						ywxh: this.ywdl,
						ywbh:this.ywbh_yw,
						"hs":[{
							"oldh": [this.obj],
							"h": this.newItems
						}]
					}
					zySplit('h', postData).then(resp => {
						this.ywbh_yw=resp.ywbh
						this.newItems = resp.hs[0].h
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			},
		}
	}
</script>
<style>
</style>
