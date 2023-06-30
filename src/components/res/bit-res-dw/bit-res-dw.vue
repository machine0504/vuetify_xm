<template>
	<div>
	
		<template v-if="isHanZhong">
			<v-row class="pa-0 ma-0">
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-select required noDefault label="所属银行" :disabled="!ifEdit" v-model="dw.fjdwxh"   item-text="dwqch"
					 item-value="dwxh" :rules="validateRules.NOEmpty" :items="hzDwArr"></bit-select>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-select required noDefault label="区县" :disabled="!ifEdit" v-model="dw.xzqhxh"   item-text="dickey"
					 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="xzqhdmArr"></bit-select>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="名称" :disabled="!ifEdit" v-model="dw.dwqch" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="统一社会信用代码" :disabled="!ifEdit" v-model="dw.zjhm" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="联行号" :disabled="!ifEdit" v-model="dw.yhzh" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="金融许可证机构编码" :disabled="!ifEdit" v-model="dw.zzzjhm" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
				</v-col>
				<template  v-for="(lxObj,j) in dw.lx">
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" :key="'index_lxxxdz_'+j">
						<bit-input required label="地址" :disabled="!ifEdit" v-model="lxObj.lxxxdz" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" :key="'index_gddhhm_'+j">
						<bit-input required label="联系电话" :disabled="!ifEdit" v-model="lxObj.gddhhm" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
					</v-col>
				</template>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="法定代表人全称" :disabled="!ifEdit" v-model="dw.grqch" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="法定代表人证件号码" :disabled="!ifEdit" v-model="dw.grzjhm" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="法定代表人电话" :disabled="!ifEdit" v-model="dw.grlxdh" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="负责人全称" :disabled="!ifEdit" v-model="dw.dlrqch" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="负责人证件号码" :disabled="!ifEdit" v-model="dw.dlrzjhm" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="负责人电话" :disabled="!ifEdit" v-model="dw.dlrlxdh" :rules="validateRules.NOEmpty" clearable auto-grow></bit-input>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-date required :today="false" label="中标时间" placeholder="" v-model="dw.jstcsj" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-date required :today="false" label="有效起始日期" placeholder="" v-model="dw.zzsx1rq" :max="dw.zzsx2rq" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-date required :today="false" label="有效终止日期" placeholder="" v-model="dw.zzsx2rq" :min="dw.zzsx1rq" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
				</v-col>
			</v-row>
		</template>
		<template v-else>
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
					<bit-select :noDefault='true' required label="行政区划"  readonly  v-model="dw.xzqhxh" :disabled="!ifEdit" :items="allXzqh"
					item-text="dickey" item-value="dicvalue"  :rules="validateRules.NOEmpty"></bit-select>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-select required noDefault label="单位类别" :disabled="!ifEdit" v-model="dw.dwlb"   item-text="dickey"
					 item-value="dickey" @change='changedw' :rules="validateRules.NOEmpty" :items="dwlb"></bit-select>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-input required label="单位全称" :disabled="!ifEdit" v-model="dw.dwqch" :rules="validateRules.NOEmpty"
					 maxlength="50" :counter="50" clearable auto-grow></bit-input>
				</v-col>
				<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
					<bit-select required label="证件类别" :noDefault='true' :disabled="!ifEdit" v-model="dw.zjlb"   item-text="dickey"
					 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="dwzjlb" @change="selectZjlb"
					 :hint="dw.zjlb=='营业执照'?'证件号码请输入营业执照上的统一社会信用代码':''"></bit-select>
				</v-col>
				<template v-if="zjlbHasVlue">
					<template v-if="isXyGetAdi">
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input required label="证件号码" :disabled="!ifEdit" v-model="dw.zjhm" maxlength="50" :rules="validateRules.NOEmpty"
							append-icon="mdi-text-box-search" @click:append="searchDwInfo" hint="输入单位全称和证件号码后,点击右边图标,可查询单位基本信息"
							:counter="50" clearable auto-grow @blur="searchDwInfo"></bit-input>
						</v-col>
					</template>
					<template v-else>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input required label="证件号码" :disabled="!ifEdit" v-model="dw.zjhm" maxlength="50" :rules="validateRules.NOEmpty"
							:counter="50" clearable auto-grow></bit-input>
						</v-col>
					</template>
				</template>
				<template v-if="showMore">
					<!-- 20220731 12:32:56祥哥说 隐藏角色字段 -->
					<!-- <v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="角色" :disabled="!ifEdit" v-model="dw.js" maxlength="50"
						:counter="50" clearable auto-grow></bit-input>
					</v-col> -->
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-select v-model="dw.sshy" :disabled="!ifEdit" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"></bit-select>
					</v-col>
					<v-col v-if="!isChongQing&&!isbeiHai" class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="发证机关" :disabled="!ifEdit" v-model="dw.fzjg" maxlength="50" :counter="50"
						auto-grow></bit-input>
					</v-col>
					<template v-if="isShowZzxx">
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" v-if="!isbeiHai">
							<bit-input v-if="dw.dwlb=='经纪企业'" v-model="dw.zzzjqc" required maxlength="50" :counter="50" 
							label="资质证件全称" disabled :rules="validateRules.NOEmpty" clearable auto-grow ></bit-input>
							<bit-input v-if="dw.dwlb!='经纪企业'" v-model="dw.zzzjqc" :required="isBiedit()" maxlength="50" :counter="50"
							label="资质证件全称" :disabled="!ifEdit" :rules="zzzjRule()" clearable auto-grow ></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.zzzjhm" :required="isBiedit()" maxlength="50" @click:append="zzquery" append-icon="mdi-magnify" :rules="zzzjRule()" :counter="50" label="资质证件号码" :disabled="!ifEdit" clearable auto-grow 
							:hint="zjjgzjhm?'请输入房地产经纪机构备案证明编号':''"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" v-if="dw.dwlb!='经纪企业'">
							<bit-date  :today="false" label="资质生效日期" placeholder="" v-model="dw.zzsx1rq" :rules="validateRules.dateIsBefore(dw.zzsx2rq)" :disabled="!ifEdit"></bit-date>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" v-if="dw.dwlb!='经纪企业'">
							<bit-date  :today="false" label="资质失效日期" placeholder="" v-model="dw.zzsx2rq" :rules="validateRules.dateIsAfter(dw.zzsx1rq)" :disabled="!ifEdit"></bit-date>
						</v-col>
					</template>
					<v-col   class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input required label="法定代表人姓名" v-model="dw.grqch" :rules="validateRules.nameRules"
						maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-select
							:noDefault='true'
							:disabled="!ifEdit"
                            label="法定代表人证件类别"
							required
                            v-model="dw.grzjlb"
                            :items="zjitems"
                            item-text="dickey" 
							item-value="dicvalue"
                            :rules="validateRules.NOEmpty"
							@change="selectGrzjlb"
							>
                        </bit-select>
					</v-col>
					<template v-if="showsfz">
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input required label="法定代表人证件号码" v-model="dw.grzjhm" :rules="qtzjhmRules" 
							maxlength="18" :counter="18" :disabled="!ifEdit" clearable auto-grow @change="zjhmJc(dw.grzjhm,1)"></bit-input>
						</v-col>
					</template>
					<template v-else>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input required label="法定代表人证件号码" v-model="dw.grzjhm" :rules="validateRules.NOEmpty" 
							maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
						</v-col>
					</template>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input required label="法定代表人联系电话" v-model="dw.grlxdh" :rules="Mobilerules"
						maxlength="11" :counter="11" :disabled="!ifEdit" clearable auto-grow></bit-input>
					</v-col>
					<v-col   class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input required :label="dlrorglyxm" v-model="dw.dlrqch" :rules="validateRules.nameRules"
						maxlength="50" :counter="50" :disabled="!ifEdit" clearable auto-grow></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input required :label="dlrorglyzjhm" v-model="dw.dlrzjhm" :rules="qtzjhmRules" 
						maxlength="18" :counter="18" :disabled="!ifEdit" clearable auto-grow @change="zjhmJc(dw.dlrzjhm,2)"></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input required :label="dlrorglylxdh" v-model="dw.dlrlxdh" :rules="Mobilerules"
						maxlength="11" :counter="11" :disabled="!ifEdit" clearable auto-grow></bit-input>
					</v-col>
					<v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input label="说明" :disabled="!ifEdit" v-model="dw.shm"  maxlength="100" :counter="100" clearable auto-grow ></bit-input>
					</v-col>
				</template>	
			</v-row>
			<template v-if="showMore">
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
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" v-if="!isbeiHai && dwlb_zjqy ">
						<bit-input required v-model="lxObj.lxjdb" :disabled="!ifEdit" maxlength="50" :counter="50" label="街道办" clearable :rules="validateRules.NOEmpty" auto-grow></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" v-if="!isbeiHai && dwlb_zjqy">
						<bit-input v-model="lxObj.sq" :disabled="!ifEdit" maxlength="50" :counter="50" label="社区（街坊）" clearable auto-grow></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
						<bit-input required v-model="lxObj.lxxxdz" :disabled="!ifEdit" maxlength="100" :counter="100" label="详细地址" clearable :rules="validateRules.NOEmpty" auto-grow></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" v-if="isAppear">
						<bit-input required auto-grow v-model="lxObj.yzbm" :disabled="!ifEdit" maxlength="6" :counter="6" label="邮政编码" clearable :rules="validateRules.postcodeRules"></bit-input>
					</v-col>
				</v-row>
			</template>
		</template>
		<bit-res-xzqh :ifEdit="ifEdit" @getXzqh="getXzqhdw" :dialog="dia" v-if="ywxh=='7643'"></bit-res-xzqh>
	</div>
</template>
<script>
	import validateRules from '@/common/validate-rules'
	import {checkCard} from '@/common/idcardcheck';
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
			ywbh:{
				type: String,
			}
		},
		data() {
			return {
				//校验规则
				validateRules: {
					...validateRules
				},
				qtzjhmRules: [
					v => !!v || "身份证不能为空",
					v =>
					/(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
					"身份证格式不正确"
				],
				Mobilerules: [
					v => !!v || "手机号不能为空",
					v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
				],
				ywxh: null,
				dia:{
					text:false
				},
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
				isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
				isbeiHai:window.baseConfig.versionType.indexOf('北海') != -1,
				isHanZhong: window.baseConfig.versionType.indexOf('汉中') != -1,
				dwlb:[],
				sbzz:[],
				xzqhdmArr:[],
				hzDwArr:[],//汉中银行字典
				//马玉杰20220630-004
				dwlb_zjqy:true,
				zjlbHasVlue:false,
				isXyGetAdi:false,
				showMore:false,
				isAppear:true,
				isShowZzxx:true,
				
				dlrorglyxm:'委托代理人姓名',
				dlrorglyzjhm:'委托代理人证件号码',
				dlrorglylxdh:'委托代理人联系电话',
				
				govermoment:['住建/房管','资规局','行政审批局','法院','公积金中心'],
				allXzqh:[],
				zjjgzjhm:false,
				jgsfba:false,
				//数据字典
				zjitems: JSON.parse(window.localStorage.getItem("tempSelectList")).personzjlb,
				dwzjlb:[],
				showsfz:true
			}
		},
		watch: {
			'dw':{
				deep: true,
				async handler(nVal, oVal){
					this.dw = nVal;
					this.$set(this.dw,'grzjhm',this.dw.grzjhm);
					this.$set(this.dw,'grzjlb',this.dw.grzjlb);
					this.$set(this.dw,'grqch',this.dw.grqch);
					this.$set(this.dw,'grlxdh',this.dw.grlxdh);
					this.$set(this.dw,'dlrzjhm',this.dw.dlrzjhm);
					this.$set(this.dw,'dlrqch',this.dw.dlrqch);
					this.$set(this.dw,'dlrlxdh',this.dw.dlrlxdh);
				}
			}
		},
		async created() {
			if(!this.dw.grzjlb){
				this.dw.grzjlb=this.zjitems[0].dickey
			}
			await this.$http.post("/queryBusinesszy/getAllXzqh", {}).then(res=>{
				this.allXzqh=res
			})
			if(this.isbeiHai){
				this.dwzjlb = this.$selectList.orgzjlb.filter(item=>{
					return item.dickey!='营业执照'
				})
			}else{
				this.dwzjlb = this.$selectList.orgzjlb
			}
			this.ywxh=JSON.parse(sessionStorage.getItem(this.$route.query.paramId)).ywxh
			console.log("公共户组件", this.dw)
			if(this.isHanZhong){
				this.sbzz = JSON.parse(localStorage.getItem('tempSelectList')).sbzz;
				this.xzqhdmArr = this.$bit.returnQXArrFn('610700');
				this.dw.dwlb = '监管银行';
				this.dw.zzzjqc = '金融许可证';
				this.dw.zjlb = '统一社会信用代码';
				await this.$http.get('/organization/getSSYH').then(res=>{
					this.hzDwArr = res;
				})
			}else if(this.isChongQing){
                try{
					this.dwlb =  JSON.parse(localStorage.getItem('tempSelectList')).dwlx;
					let text = ['开发企业','经纪企业','住建/房管','银行','公积金中心','担保企业','房地产协会','保证企业']
					this.dwlb =  this.dwlb.filter(item=>{
						return text.indexOf(item.dickey)>=0
					})
				}catch(e){

				}
			}else{
				this.dwlb =  JSON.parse(localStorage.getItem('tempSelectList')).dwlx;
			}
			if(this.isChongQing || this.isbeiHai){
				this.isAppear= false;
			}
			//是否显示资质信息
			if(this.isChongQing && this.dw.dwlb == '住建/房管'){
				this.isShowZzxx = false;
			}
			
			if(this.isbeiHai){
				this.dlrorglyxm= "单位管理员姓名";
				this.dlrorglyzjhm= "单位管理员证件号码";
				this.dlrorglylxdh= "单位管理员联系电话";
			}else{
				this.dlrorglyxm= "委托代理人姓名";
				this.dlrorglyzjhm= "委托代理人证件号码";
				this.dlrorglylxdh= "委托代理人联系电话";
			}
			
			console.log('dwlb=====',this.dwlb);
			console.log('单位类型=====',this.grInfo);
			if(this.dw.dlrzjhm=='' || this.dw.dlrzjhm==null){
				if(this.grInfo&&!this.isHanZhong){
					this.dw.dlrzjhm =this.grInfo.zjhm;
					this.dw.dlrqch = this.grInfo.grqch;
					this.dw.dlrlxdh = this.grInfo.lxdh;
				}
			}	

		},
		methods: {
			zjhmJc(zjhm,i){
				if(!checkCard(zjhm.toLocaleUpperCase())){
					if(i==1){
						this.dw.grzjhm=''
					}else{
						this.dw.dlrzjhm=''
					}
				}
			},
			zzzjRule(){
				if(this.dw.dwlb=='有房单位'){
					return [];
				}else{
					return [...this.validateRules.NOEmpty];
				}
			},
			isBiedit(){
				if(this.dw.dwlb=='有房单位'){
					return false;
				}else{
					return true;
				}
			},
			searchDwInfo(){
				if(this.govermoment.indexOf(this.dw.dwlb)!=-1){
					try {
					    this.$http
						.post(`/adiAllPost/dsj-bb-sydwxzjg`, {
							//adiAllPost/dsj-bb-xzjgxxcx 行政机关
							//adiAllPost/dsj-bb-sydwxx 事业单位
							//adiAllPost/dsj-bb-sydwxzjg 行政机关、事业单位统一接口
							name: this.dw.dwqch?this.dw.dwqch:'',
							tyshxydm: this.dw.zjhm?this.dw.zjhm:''
						})
						.then((res) => {
							if (!res.multiThreadResponses[1].YWXX){
								this.showMore=true
							} else {
								this.showMore=true
								res.multiThreadResponses.forEach((v) => {
									if (v.YWXX) {
									this.dw.zjhm = v.YWXX.TYSHXYDM;
									this.dw.grqch = v.YWXX.FZR;
									this.dw.lx[0].lxxxdz = v.YWXX.JGDZ;
									}
								});
								this.$forceUpdate()
							}
						})
						.catch((e) => {
							this.showMore=true
						});
					} catch (e) {
						this.showMore=true
					}
				}else{
					try {
						this.$http.post("/adimsg/getEnterpriseInfo", {
						name: this.dw.dwqch?this.dw.dwqch:'',
						tyshxydm:this.dw.zjhm?this.dw.zjhm:''
						})
						.then((res) => {
							console.log(res);
							if (res.type == "success" && JSON.stringify(res.data) == "{}") {
								this.showMore=true
							} else if (res.type == "fail") {
								this.showMore=true
							} else {
								this.showMore=true
								this.dw.zjhm=res.data.YWXX.TYSHXYDM
								this.dw.grqch=res.data.YWXX.FDDBR
								this.dw.lx[0].lxxxdz=res.data.YWXX.ZS
								this.$forceUpdate()
							}
							//重庆调用租赁接口返回经纪机构备案证明编号
							if(this.isChongQing && (this.dw.dwlb.indexOf("经纪")!=-1 || this.dw.dwlb.indexOf("租赁")!=-1)){
								this.jjjgbazmbhcx();
							}
						}).catch((e) => {
							this.showMore=true
						});
					} catch (e) {
						this.showMore=true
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
				if(this.dw.dwlb.indexOf('经纪企业')!=-1){
					this.dwlb_zjqy=false
					this.dw.zzzjqc = '房地产经纪机构备案证明';
					this.zjjgzjhm=true
				}else{
					this.dwlb_zjqy=true
					//this.dw.zzzjqc = '';
					this.zjjgzjhm=false
				}
				//是否显示资质信息
				if(this.isChongQing && this.dw.dwlb.indexOf('住建/房管')!=-1){
					this.isShowZzxx = false;
				}else{
					this.isShowZzxx = true;
				}
				this.$emit('changedwt',dwlb)
			},
			selectGrzjlb(){
				console.log(this.dw.grzjlb)
				if(this.dw.grzjlb=='居民身份证'){
					this.showsfz=true
				}else{
					this.showsfz=false
				}
			},
			selectZjlb(){
				if(this.ywbh){
					//不能编辑
					this.zjlbHasVlue=true
					this.isXyGetAdi=false
					this.showMore=true
				}else{
					if(!this.ifEdit){
						//不能编辑
						this.zjlbHasVlue=true
						this.isXyGetAdi=false
						this.showMore=true
					}else{
						if(this.dw.zjlb.indexOf('营业执照')!=-1||this.dw.zjlb.indexOf('统一社会信用')!=-1){
							this.zjlbHasVlue=true
							this.isXyGetAdi=true
							this.showMore=false
						}else{
							this.zjlbHasVlue=true
							this.isXyGetAdi=false
							this.showMore=true
						}
					}
				}
			},
			canZzzzhmEdit(){
				if(!this.ifEdit){
					//不能编辑
					return false;
				}else{
					if(this.isChongQing && (this.dw.dwlb.indexOf("经纪")!=-1 || this.dw.dwlb.indexOf("租赁")!=-1)){
						if(this.jgsfba){
							return false;
						}else{
							return true;
						}
					}else{
						return this.ifEdit;
					}
				}
			},
			autocompleteQuery(v){
			    return this.$http.post("/organization/query", {
			            dwqch: v
			        })
			},
			getXzqhdw(xzqh) {
				console.log(xzqh)
				this.dw.xzqhxh = xzqh.lxqx;
				this.$forceUpdate();
			},
			zzquery(){
				this.$loading.show()
				if(this.isChongQing && (this.dw.dwlb.indexOf("经纪")!=-1 || this.dw.dwlb.indexOf("租赁")!=-1)){
					this.jjjgbazmbhcx();
				}else{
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
			},
			//经纪机构备案证明编号
			jjjgbazmbhcx(){
				this.$loading.show()
				let dwlb;
				if(this.dw.dwlb.indexOf("经纪")!=-1){
					dwlb='02';
				}else if(this.dw.dwlb.indexOf("租赁")!=-1){
					dwlb='01';
				}else{
					dwlb='99';
				}
				let sendzl_Post={
					"DWQCH":this.dw.dwqch,
					"ZJHM":this.dw.zjhm,
					"DWLB":dwlb
				}
				this.$http.post('/adiAllPost/rent-check-jjjgzzba',sendzl_Post).then(res=>{
					this.$loading.hide()
					if(res.ZZBAXX && res.ZZBAXX.length>0){
						res.ZZBAXX.forEach( val => {
							console.log('租赁接口返回信息',val);
							if (val.ZT =='已备案') {
								console.log('已备案');
								this.dw.zzzjhm = val.ZZBAH;
								this.jgsfba = true;
								this.$forceUpdate();
							}else{
								this.$message.error('该经纪机构未完成备案')
							}
						});
					}else{
						this.$message.error('该经纪机构备案未查询到数据')
					}
				})
			}
		}
	}
</script>
<style lang="scss" scoped>
</style>
