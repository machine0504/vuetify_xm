<template>
	<div>
	<v-row class="pa-0 ma-0">
		<!-- 单位信息 -->
		<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-autocomplete v-show="isAdd" label="父级单位名称" :disabled="!ifEdit" v-model="dw.fjdwxh" select :items="autocompleteQuery" :text="dw.fjdwqch"
							 item-text="dwqch" item-value="dwxh" clearable  auto-grow></bit-autocomplete>
			<bit-input v-show="!isAdd" label="父级单位名称" v-model="dw.fjdwqch" disabled auto-grow></bit-input>				 
		</v-col> -->
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" @click="dia.text = !dia.text">
			<!-- <bit-input label="行政区划代码" :disabled="!ifEdit" v-model="dw.xzqhxh" 
			 maxlength="6" :counter="6" clearable auto-grow ></bit-input> -->
			<bit-select :noDefault='true' required label="行政区划"  readonly  v-model="dw.xzqhxh" :disabled="!ifEdit" :items="$CT.xzqhItem"
			item-text="dickey" item-value="dicvalue"  :rules="validateRules.NOEmpty"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required :noDefault='true' label="单位类别" :disabled="!ifEdit" v-model="dw.dwlb"   item-text="dickey"
			 item-value="dickey" @change='changedw' :rules="validateRules.NOEmpty" :items="dwlb"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="单位全称" :disabled="!ifEdit" v-model="dw.dwqch" :rules="validateRules.NOEmpty"
			 maxlength="50" :counter="50" clearable auto-grow @blur="selectDwDetail"></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required label="证件类别" :noDefault='true' :disabled="!ifEdit" v-model="dw.zjlb"   item-text="dickey"
			 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.orgzjlb"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="证件号码" :disabled="!ifEdit" v-model="dw.zjhm" maxlength="50" :rules="validateRules.NOEmpty"
			 :counter="50" clearable auto-grow></bit-input>
		</v-col>
		<!-- 20220731 12:32:56祥哥说 隐藏角色字段 -->
		<!-- <v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="角色" :disabled="!ifEdit" v-model="dw.js" maxlength="50"
			 :counter="50" clearable auto-grow></bit-input>
		</v-col> -->
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select v-model="dw.sshy" :disabled="!ifEdit" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"></bit-select>
		</v-col>
		<v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="发证机关" :disabled="!ifEdit" v-model="dw.fzjg" maxlength="50" :counter="50"
			 auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input v-model="dw.zzzjqc" maxlength="50" :counter="50" label="资质证件全称" :disabled="!ifEdit" clearable auto-grow ></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input v-model="dw.zzzjhm" maxlength="50" @click:append="zzquery" append-icon="mdi-magnify" :counter="50" label="资质证件号码" :disabled="!ifEdit" clearable auto-grow ></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-date  :today="false" label="资质生效日期" placeholder="" v-model="dw.zzsx1rq" :rules="validateRules.dateIsBefore(dw.zzsx2rq)" :disabled="!ifEdit"></bit-date>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-date  :today="false" label="资质失效日期" placeholder="" v-model="dw.zzsx2rq" :rules="validateRules.dateIsAfter(dw.zzsx1rq)" :disabled="!ifEdit"></bit-date>
		</v-col>
		<v-col   class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="法定代表人姓名" v-model="dw.grqch" :rules="validateRules.nameRules"
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="法定代表人证件号码" v-model="dw.grzjhm" :rules="validateRules.IDRules" 
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="法定代表人联系电话" v-model="dw.grlxdh" :rules="validateRules.NOEmpty"
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col   class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="委托代理人姓名" v-model="dw.dlrqch" :rules="validateRules.nameRules"
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="委托代理人证件号码" v-model="dw.dlrzjhm" :rules="validateRules.IDRules" 
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="委托代理人联系电话" v-model="dw.dlrlxdh" :rules="validateRules.NOEmpty"
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="说明" :disabled="!ifEdit" v-model="dw.shm"  maxlength="100" :counter="100" clearable auto-grow ></bit-input>
		</v-col>		
	</v-row>
			<!-- 联系信息 -->
	<v-row v-for="(lxObj,j) in dw.lx" :key="j" class="pa-0 ma-0">
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required auto-grow v-model="lxObj.gddhhm" :disabled="!ifEdit" maxlength="15" :counter="15" label="固定电话" clearable  :rules="validateRules.fixedPhoneRules"></bit-input>
		</v-col>
		<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
			<bit-input required auto-grow v-model="lxObj.yddhhm" :disabled="!ifEdit" maxlength="11" :counter="11" label="移动电话" clearable :rules="validateRules.mobileRules"  outlined dense></bit-input>
		</v-col> -->
		<!-- <v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required auto-grow v-model="lxObj.qqh" :disabled="!ifEdit" maxlength="20" :counter="20" label="QQ号" clearable :rules="validateRules.intRules" ></bit-input>
		</v-col>
		<v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required auto-grow v-model="lxObj.wxh" :disabled="!ifEdit" maxlength="50" :counter="50" label="微信号" clearable :rules="validateRules.NOEmpty" ></bit-input>
		</v-col>
		<v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required auto-grow v-model="lxObj.yx" :disabled="!ifEdit" maxlength="50" :counter="50" label="邮箱" clearable :rules="validateRules.emailRules" ></bit-input>
		</v-col> -->
		<!-- <v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required v-model="lxObj.lxs" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxs(lxObj)" label="省"
				:rules="validateRules.NOEmpty" ></bit-select>
		</v-col>
		<v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required v-model="lxObj.lxshi" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxshi(lxObj)" label="市"
				:rules="validateRules.NOEmpty" ></bit-select>
		</v-col>
		<v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required v-model="lxObj.lxqx" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxqx(lxObj)" label="区县"
				:rules="validateRules.NOEmpty" ></bit-select>
		</v-col> -->
		<!-- <v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input v-model="lxObj.lxgj" :disabled="!ifEdit" maxlength="20" :counter="20" label="国家" clearable :rules="validateRules.NOEmpty" auto-grow></bit-input>
		</v-col> -->
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" v-if="dwlb_zjqy">
			<bit-input required v-model="lxObj.lxjdb" :disabled="!ifEdit" maxlength="50" :counter="50" label="街道办" clearable :rules="validateRules.NOEmpty" auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" v-if="dwlb_zjqy">
			<bit-input v-model="lxObj.sq" :disabled="!ifEdit" maxlength="50" :counter="50" label="社区（街坊）" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required v-model="lxObj.lxxxdz" :disabled="!ifEdit" maxlength="100" :counter="100" label="详细地址" clearable :rules="validateRules.NOEmpty" auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input v-if='!isChongQing' required auto-grow v-model="lxObj.yzbm" :disabled="!ifEdit" maxlength="6" :counter="6" label="邮政编码" clearable :rules="validateRules.postcodeRules"></bit-input>
		</v-col>
	</v-row>
	<bit-res-xzqh :ifEdit="ifEdit" @getXzqh="getXzqhM" :dialog="dia"></bit-res-xzqh>
	</div>
</template>
<script>
	import validateRules from '@/common/validate-rules'
	import { zy_query } from '@/apis/ctt-yw/zy.js'
	export default {
		props: {
			dw: {
				type: Object,
				default: () => ({})
			},
			//单位新建填写开发单位
			isAdd: {
				type: Boolean,
				default: false
			},
			ifEdit: {
				type: Boolean,
				default: false
			},
			class_in: {
				type: String,
				default: "py-0"
			},
		},
		data() {
			return {
				//校验规则
				validateRules: {
					...validateRules
				},
				ywxh: null,
				dia:{
					text:false
				},
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
				isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
				dwlb:[],
				//马玉杰20220630-004
				dwlb_zjqy:true
			}
		},
		watch: {
			'dw':{
				deep: true,
				async handler(nVal, oVal){
					this.dw = nVal;
					this.$set(this.dw,'grzjhm',this.dw.grzjhm);
					this.$set(this.dw,'grqch',this.dw.grqch);
					this.$set(this.dw,'grlxdh',this.dw.grlxdh);
					this.$set(this.dw,'dlrzjhm',this.dw.dlrzjhm);
					this.$set(this.dw,'dlrqch',this.dw.dlrqch);
					this.$set(this.dw,'dlrlxdh',this.dw.dlrlxdh);
				}
			}
		},
		created() {
			console.log("公共户组件", this.dw)
			if(this.isChongQing){
                try{
					this.dwlb =  JSON.parse(localStorage.getItem('tempSelectList')).dwlx;
					let text = ['开发企业','经纪企业','银行','住建/房管','公积金中心','担保企业','房地产协会','保证企业']
					this.dwlb =  this.dwlb.filter(item=>{
						return text.indexOf(item.dickey)>=0
					})
				}catch(e){

				}
			}else{
				this.dwlb =  JSON.parse(localStorage.getItem('tempSelectList')).dwlx;
			}
			console.log('单位类型=====',this.grInfo);
			if(this.grInfo){
				this.dw.dlrzjhm =this.grInfo.zjhm;
				this.dw.dlrqch = this.grInfo.grqch;
				this.dw.dlrlxdh = this.grInfo.lxdh;
			}		

		},
		methods: {
			//查询单位详情 马玉杰20220630-004
			selectDwDetail(){
				if(window.baseConfig.versionType.indexOf('重庆') != -1&&this.dw.dwlb.indexOf('经纪企业')!=-1){
					try {
						this.$http.post("/adimsg/getEnterpriseInfo", {
						name: this.dw.dwqch
						})
						.then((res) => {
							console.log(res);
							if (res.type == "success" && JSON.stringify(res.data) == "{}") {

							} else if (res.type == "fail") {

							} else {
								this.dw.zjhm=res.data.YWXX.TYSHXYDM
								this.dw.grqch=res.data.YWXX.FDDBR
								this.dw.lx[0].lxxxdz=res.data.YWXX.ZS
								this.$forceUpdate()
							}
						}).catch((e) => {
							console.log(e)
						});
					} catch (e) {
						console.log(e)
					}
				}
			},
			changedw(){
				let dwlb = ''
				this.dwlb.forEach(item=>{
					if(item.dicvalue==this.dw.dwlb){
						dwlb = item.dickey
					}
				})
				//马玉杰20220630-004
				if(dwlb.indexOf('经纪企业')!=-1){
					this.dwlb_zjqy=false
				}else{
					this.dwlb_zjqy=true
				}
				this.$emit('changedwt',dwlb)
			},
			autocompleteQuery(v){
			    return this.$http.post("/organization/query", {
			            dwqch: v
			        })
			},
			getXzqhM(xzqh) {
				this.dw.xzqhxh = xzqh.xzqhxh;
				this.$forceUpdate();
			},
			zzquery(){
				this.$loading.show()
				this.$http.post('/adiAllPost/dsj-zj-qyzzdjzs',{zsbh:this.dw.zzzjhm}).then(res=>{
					this.$loading.hide()
					if(res.JCXX){
						this.dw.zzsx1rq = res.JCXX.FZRQ
						this.dw.zzsx2rq = res.JCXX.YXJZRQ
						this.$forceUpdate();
					}else{
						this.$message.error('该资质登记证书编号未查询到数据')
					}
					
				})
			}
		}
	}
</script>
<style lang="scss" scoped>
</style>
