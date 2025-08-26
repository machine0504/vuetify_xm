<template>
	<div class="page-detail" ref="pageDetail" v-if="!isLoad">
		<!-- 滚动提示 -->
		<!-- <template v-if="ywdy.hddy.hdwzh=='首活动'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1">
			<notice ref="notice" text="温馨提示：提交管理部门受理后，请购房人再交款。"></notice>
			<div style="width:0;height: 21px;"></div>
		</template> -->
	<div  ref="steper"  v-if="versionType.indexOf('铜陵')>=0&&(ywdy.hddy.sjywmc == '不动产在建工程抵押注销'||ywdy.hddy.sjywmc == '存量房转移（买卖）'||ywdy.hddy.sjywmc == '存量房抵押'||ywdy.hddy.sjywmc == '存量房最高额抵押'||ywdy.hddy.sjywmc == '存量房抵押变更'||ywdy.hddy.sjywmc == '预购商品房预告登记注销')" class='steper'>
      <bitstepper :ywdy="ywdy" :tlqzzt='tlqzzt' :stepperIndex="stepperIndex"></bitstepper>
    </div>
		<v-tabs
			ref="bitTabs"
			v-model="tab"
			class="bit-tabs"
			dark
			center-active
			:centered="false"
			:grow="false"
			:prev-icon="undefined"
			:next-icon="undefined"
			 v-if="!qianZiScan"
		  >
			<!-- 2020-12-22 最新排序 -->
			<!-- 业务 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'hd'">
						<v-tab :href="`#tab_hd_${index}`" :key="'index_hd' + index">
							<span>{{configName.group_hd_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_hd_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_hd_${index}`" :key="'index_hd' + index">
							
							<hd2 notitle :ref="`tab_hd_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></hd2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 已登房 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'yd_f'">
						<v-tab :href="`#tab_yd_f_${index}`" :key="'index_yd_f' + index">
							<span>{{configName.group_yd_f_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_yd_f_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_yd_f_${index}`" :key="'index_yd_f' + index">
							<ydF2 notitle :ref="`tab_yd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydF2>
							<!-- <template v-if="ywdy.hddy.llywmc.indexOf('期房')!=-1">
								1111111
							</template>
							<template v-else>
								<ydF2 notitle :ref="`tab_yd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydF2>
							</template> -->
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 将登房 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'jd_f'">
						<v-tab :href="`#tab_jd_f_${index}`" :key="'index_jd_f' + index">
							<span>{{configName.group_jd_f_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_jd_f_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_jd_f_${index}`" :key="'index_jd_f' + index">
							<jdF2 :isGW="ywxh==15811&&grInfo.dqdwlb=='开发企业'" notitle :ref="`tab_jd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdF2>
						</v-tab-item>
					</template>
				</template>
			</template> 
			
			<!-- 已登权利 -->
			<!-- 首次抵押时，不显示此分组；二次抵押时，显示分组名称为：老抵押权。存量房抵押登记申请表v20201128-1 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'yd_ql'&&(ywdy.hddy.hdczqllb!='抵押权'||(ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '否'))">
						<v-tab :href="`#tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
							<span v-if="ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '否'">老抵押权</span>
							<span v-else>{{configName.group_yd_ql_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_yd_ql_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
							<ydQl2 notitle :ref="`tab_yd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydQl2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 已登人 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'yd_gr'">
						<v-tab :href="`#tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
							<span>{{configName.group_yd_gr_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_yd_gr_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
							<ydGr2 :isGR="ywxh==15802&&grInfo.dqdwlb=='开发企业'" notitle :ref="`tab_yd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydGr2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 家庭详情 -->
			<!-- <template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="grInfo.dwinfo.dwlb.indexOf('有房家庭')!==-1">
					<v-tab :href="`#tab_jtcy_0`">
						<span>家庭成员</span>
						<span class="bit-hidden">{{initTabFn(`tab_jtcy_0`)}}</span>
					</v-tab>
					<v-tab-item :value="`tab_jtcy_0`">
						<homedataxf :addmember="ywdy.hddy.hdwzh == '首活动'" :ref="`tab_jtcy_0`"></homedataxf>
					</v-tab-item>
				</template>
			</template> -->
			
			<!-- 将登人 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'jd_gr'&&modulesData.jd_gr.length>0">
						<v-tab :href="`#tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
							<span>{{configName.group_jd_gr_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_jd_gr_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
							<jdGr2 :isGR="ywxh==15802&&grInfo.dqdwlb=='开发企业'" notitle :ref="`tab_jd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdGr2>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 将登权利 -->
			<!-- 首次抵押时，显示分组名称为：抵押权；二次抵押时，显示分组名称为：新抵押权。 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'jd_ql'&&((ywdy.hddy.hdczqllb=='所有权'&&modulesData.jd_ql.syq.length>0)||(ywdy.hddy.hdczqllb=='抵押权'&&modulesData.jd_ql.dyq.length>0)||(ywdy.hddy.hdczqllb=='用益权'&&modulesData.jd_ql.yyq.length>0)||(ywdy.hddy.hdczqllb=='限制权'&&modulesData.jd_ql.xzq.length>0))">
						<v-tab :href="`#tab_jd_ql_${index}`" :key="'index_jd_ql' + index">
							<span v-if="ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '是'">抵押权</span>
							<span v-else-if="ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '否'">新抵押权</span>
							<span v-else>{{configName.group_jd_ql_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_jd_ql_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_jd_ql_${index}`" :key="'index_jd_ql' + index">
							<jdQl2 notitle :ref="`tab_jd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdQl2>
						</v-tab-item>
					</template>
				</template>
			</template>
			<!-- 解除限制方 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'jd_gr'&&ywdy.hddy.hdczqllb == '限制权'&&ywdy.hddy.llywmc.indexOf('注销')!=-1&&versionType.indexOf('邢台')!=-1">
						<v-tab :href="`#tab_jcxzf_${index}`" :key="'index_jcxzf' + index" title="解除限制方">
							<span>解除限制方</span>
							<span class="bit-hidden">{{ initTabFn(`tab_jcxzf_${index}`) }}</span>
						</v-tab>
						<v-tab-item :value="`tab_jcxzf_${index}`" :key="'index_jcxzf' + index">
							<jcxzf :ref="`tab_jcxzf_${index}`" title="解除限制方" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jcxzf>
						</v-tab-item>
					</template>
				</template>
			</template>
			<!-- 解除限制权-->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'jd_ql'&&ywdy.hddy.hdczqllb == '限制权'&&ywdy.hddy.llywmc.indexOf('注销')!=-1&&versionType.indexOf('邢台')!=-1">
						<v-tab :href="`#tab_jcxzq_${index}`" :key="'index_jcxzq' + index" title="解除限制权">
							<span>解除限制权</span>
							<span class="bit-hidden">{{ initTabFn(`tab_jcxzq_${index}`) }}</span>
						</v-tab>
						<v-tab-item :value="`tab_jcxzq_${index}`" :key="'index_jcxzq' + index">
							<jcxzq :ref="`tab_jcxzq_${index}`" title="解除限制权" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jcxzq>
						</v-tab-item>
					</template>
				</template>
			</template>
			<!-- 合同维护 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template>
					<template v-for="(ht, index) in htwh">
						<v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
							<span>{{ht.mc}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_htwh_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 合同预览 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template>
					<template v-for="(ht, index) in htyl">
						<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
							<span>{{ht.mc}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_htyl_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- 水电气 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="$bitconfig.showGH(ywdy.hddy)">
					<template>
						<v-tab :href="`#tab_gh_0`">
							<span>水电气</span>
							<span class="bit-hidden">{{initTabFn(`tab_gh_0`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_gh_0`">
							<gh notitle :ref="`tab_gh_0`" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></gh>
						</v-tab-item>
					</template>
				</template>
			</template>
						
			<!-- 上传资料 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="zjlbData.length>0">
					<template>
						<v-tab :href="`#tab_zjlb_0`">
							<span>上传资料</span>
							<span class="bit-hidden">{{initTabFn(`tab_zjlb_0`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_zjlb_0`">
							<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :data="modulesData"  :uploadAble="ywdy.hddy.xtmc == '一体化'&&ywdy.hddy.hdwzh == '首活动'" :confirm="confirmData" :hddy="ywdy.hddy"></up-load>
						</v-tab-item>
					</template>
				</template>
			</template>
			
			<!-- ems -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="$bitconfig.showEMS(ywdy.hddy,confirmData)&&modulesData.kdxx.length>0">
					<template>
						<v-tab :href="`#tab_ems_0`">
							<span>EMS</span>
							<span class="bit-hidden">{{initTabFn(`tab_ems_0`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_ems_0`">
							<ems notitle :ref="`tab_ems_0`" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData" :configName="configName"></ems>
						</v-tab-item>
					</template>
				</template>
			</template>
			
		</v-tabs>
		
		<!-- 按钮 -->
		<scan :ywbh="$route.query.ywbh" :ywxh="$route.query.ywxh" v-if="qianZiScan" @closeSan="close" :grType="grType" :signType="signType" :confirm="confirmData"></scan>
		<btn ref="btn" :btnType="btnType"></btn>
		
		<v-dialog class='qzxx-box' v-model="showQzlj" style="height: 600px!important;overflow: hidden!important;"  max-width="600" >
			<v-card class='qzxx-box-content'  max-width="600" >
			<v-card-title>
				<span class="text-h6 font-weight-bold">签字链接</span>
			</v-card-title>
			<v-card-text  >
				<span>请您确认与此业务相关所有人，如果有谁没有收到e签宝的短信而无法完成电子签署的，请将下面该人员对应的签字链接点“复制”按钮，或直接选全该链接复制下来，发给该人员（此签署网址需用浏览器打开）</span>
			</v-card-text>
			<v-card-text  v-for='(item,index) in qzxx' :key="index+'i'"  >
				<v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
					<v-col cols="5" class="text-left"><span style="font-weight: bold;color: #000;">姓名:</span></v-col>
					<v-col cols="7" class="text-right">{{item.userName}}</v-col>
				</v-row>
				<v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
					<v-col cols="5" class="text-left"><span style="font-weight: bold;color: #000;">签字链接:</span></v-col>
					<v-col cols="7" class="text-right">
						<v-textarea
						solo
						name="input-7-4"
						label="Solo textarea"
						:value="item.signUrl"
						:id="'signUrl'+index"
						></v-textarea>
					</v-col>
				</v-row>
				<v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
					<v-col cols="5" class="text-left"><span style="font-weight: bold;color: #000;">操作:</span></v-col>
					<v-col cols="7" class="text-right"><v-btn
						color="green"
						class='qz-btn'
						@click="copy(index)"
					>
						复制
					</v-btn></v-col>
				</v-row>
			</v-card-text>
			
			</v-card>
			<v-card>
			<v-card-actions>
				<v-spacer></v-spacer>
				<v-btn class="ml-1 l0" color="primary"  @click="showQzlj=!showQzlj" >
				关闭
				</v-btn>
			</v-card-actions>
			</v-card>
		</v-dialog>
	</div>
</template>
<script>
import hd2 from '@/components/modules/hd2.vue';
import jdGr2 from '@/components/modules/jd-gr2.vue';
import jcxzf from '@/components/modules/jcxzf.vue';
import jdQl2 from '@/components/modules/jd-ql2.vue';
import jcxzq from '@/components/modules/jcxzq.vue';
import jdF2 from '@/components/modules/jd-f2.vue';
import ydF2 from '@/components/modules/yd-f2.vue';
import ydGr2 from '@/components/modules/yd-gr2.vue';
import ydQl2 from '@/components/modules/yd-ql2.vue';
import btn from '@/components/modules/btn';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import upLoad from '@/components/uploads/zjdata';
import ems from '@/components/modules/ems2.vue';
import scan from '@/components/modules/scan.vue';
import bitstepper from '@/components/stepper/bitstepper';
import { updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import notice from '@/components/notice/notice.vue';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { hd2,jdGr2,jcxzf,jdQl2,jcxzq,jdF2,ydF2,ydGr2,ydQl2,btn,htcol,htwh,htyl,upLoad,ems,scan,bitstepper},
	data() {
		return {
			tabArr:[],
			tab:'',
			updateWdTb,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad: true,
			pageConfig: null,
			configName:{},
			ywbh: '',
			ywxh: '',
			ywdy: null,
			confirmData:{},
			modulesData: {},
			zjlbData:[],
			htwh:[],
			htyl:[],
			isFQR:'',
			btnType:{},
			//新增
			qianZiScan:false,
			grType:null,
			signType:null,
			confirmDataResItems:[],
			ssywData:{},
			isXingTai: window.baseConfig.versionType.indexOf('邢台') != -1,

			qianzi:{},
			dyzlData:{},
            
			tlqzzt:'否',
			qianZhangObj:{},
            QianZiZhuangTai:{},
      		stepperIndex:1,
			showQzlj:false,
            qzxx:[]
		};
	},
	async activated() {
		console.log(8995566)
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		this.grInfo = grInfo;
		this.qianZiScan=false
		if(this.versionType.indexOf('铜陵')>=0){
		    this.$eventBus.$on("dzqzqz", this.changeDzqz)
		}
		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			await this.init();
		}else{
			await this.$confirm('参数错误!', [
				{
					text: '知道了'
				}
			]);
		}
	},
	async beforeRouteLeave(to, from, next) {
		this.hiddenLoadFn(false);
		next();
	},
	watch:{
		'modulesData.hd.ywxlxh'(nVal,oVal){
			console.log(nVal,oVal)
			this.ywxlChangeFn(nVal);
		}
	},
	methods: {
		//新增
		close(data){
			this.qianZiScan=data;
			this.init();
		},
		//初始化tab
		initTabFn(refTab){
			if(this.tabArr.indexOf(refTab)==-1){
				this.tabArr.push(refTab);
			}
			return '';
		},
		async copy(index){
		    let id = 'signUrl' + index
		    var copycode = document.getElementById(id);
			copycode.select(); // 选择对象
			document.execCommand("Copy"); // 执行浏览器复制命令
			this.$message.success("链接复制成功!");
		},
		changeDzqz(e){
			if(e == '是'||e == '远程签名'){
				this.tlqzzt = '是'
				this.btnTypeFn();
			}
			if(e == '否'){
				this.tlqzzt = '否'
				this.btnTypeFn();
			}
		},
		async newQianZiZhang(callback){
		//铜陵签字状态
		if(this.versionType.indexOf('铜陵')>=0){
			let qzqz = await this.$http.post('/jgdzqz/hqywqzzt', { ywbh: this.ywbh })
			if(qzqz&&(qzqz.ywsfxyqz=='是'||qzqz.ywsfxyqz=='远程签名')){
			this.tlqzzt = '是'
			}
		}
		if(this.versionType.indexOf('铜陵')<0||this.tlqzzt != '是'){
			if(callback){
				callback()
			}
			return false
		}
				let qianzhang =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
				let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
				if(qianzhang.isExist&&qianzhangdata.type=='fail'){
					if(qianzhang.signData.isFinish){ 
					await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
					await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
					}
				}
				this.qianZhangObj = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
				if(this.qianZhangObj.status=='2'){
					let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}),
										this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})])
			if(resArr[0].isExist&&resArr[1].type=='fail'){
				if(resArr[0].signData.isFinish){ 
					await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
					await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
				}
			}
			this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
				}
				if(callback){
					callback()
				}
			},
		//初始化
		async init() {
			if (this.ywxh&&this.ywbh) {
				await this.$loading.show();
				this.hiddenLoadFn(true);
				this.isLoad = true;
				this.tabArr = [];
				
				await this.getYwdyFn(async () => {
					if(this.versionType.indexOf('邢台')>=0||this.versionType.indexOf('铜陵')>=0){
						this.$bit.kaiqiDianZi(this.ywbh,this.ywdy);
					}
					if(this.isXingTai){
						this.qianzi =  await this.$http.post('/jgdzqz/hqywqzzt', {ywbh: this.ywbh},{ bitload: false });
					}
					if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
						this.qianzi =  await this.$http.post('/jgdzqz/hqywqzzt', {ywbh: this.ywbh},{ bitload: false });
					}
					//20221014 根据ywbh获取抵押信息 抵押直连
					if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'){
						this.dyzlData = await this.$http.post('/jgdzqz/dyzlQz', {ywbh: this.ywbh},{ bitload: false });
						console.log(this.dyzlData)
					}
					
					await this.$loading.show();
					await this.newQianZiZhang(async ()=>{
						await this.getPageConfigFn(async () => {
							await this.getDetailDataFn(async ()=>{
								await this.getRightHolderConfirmData(async ()=>{
									await this.getSSYWBH(async()=>{
										await this.getHtFn(async ()=>{
											await this.getZjlbFn(async ()=>{
												this.btnTypeFn();
											});
										})
									})	
								});
							})
								
						})
					});
				});
			} else {
				await this.$loading.hide();
				await this.$confirm('参数错误,缺少ywxh!', [
					{
						text: '知道了'
					}
				]);
			}
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback, ywxlxh) {
			if (!ywxlxh) {
				ywxlxh = this.ywdy.ywxl[0].ywdyxh;
			}
			await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, ywxlxh).then(async res => {
				if (res.sort.length > 0) {
					this.pageConfig = res;
					this.configName = this.$bit.returnConfigNameFn(this.pageConfig,this.ywdy.hddy);
					if (callback) {
						callback();
					}
				} else {
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [
						{
							text: '知道了'
						}
					]);
				}
			});
		},
		//根据业务编号获取是否同意
		async getRightHolderConfirmData(callback) {
			if (this.ywbh) {
				await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
						this.confirmDataResItems = res.items;
						this.confirmData = this.$bit.confirmDataFn(res,this.modulesData,this.ywdy.hddy);
						if(callback){
							callback();
						}
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$confirm('缺少业务编号', [
					{
						text: '知道了'
					}
				]);
			}
		},
		//获取业务详情
		async getDetailDataFn(callback){
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.modulesData = await this.$bit.modulesDataFn(res,this.ywdy.hddy);
				this.modulesData = this.$bit.initKDXXFn(this.modulesData);
				
				if(this.versionType.indexOf('盐城')>=0&&window.baseConfig.lb.indexOf('测试')!=-1){
                    this.modulesData.zjjg.needXnzzh = 0
				}
				this.isFQR = this.$bit.isFQRFn(res,this.ywdy.hddy);
			})
			if (callback) {
				callback();
			}
		},
		//根据业务编号获取资金监管子账户
		//目前只有开发企业发起的时候才判断
		//期房买卖   期房买卖抵（买卖）
		async getzjjgzzhData(ywbh,ywxh,handle,callback) {
			if(handle == void 0){
				handle = false;
			}
			if(ywbh && ywxh && (ywxh==15791 || ywxh==17554)){
				let getZzhData = {
					"ywbh": ywbh,
					"hjVersion":window.baseConfig.versionType
					//"hjVersion":"盐城"
				};
				await this.$http.post('/spfzjjg/getXnzzh', getZzhData,{ bitload: false,errorHandle: false }).then(async (res) => {
					if(handle){
						await this.$message.success('同步监管信息成功!');
						if(callback){
							callback(); 
						}
					}else{
						if(callback){
							callback(); 
						}
					}	
				}).catch(async (error) => {
					if(handle){
						this.$confirm(error.msg, [
							{
								text: "知道了",
							},
						]); 
					}else{
						await this.$loading.show();
						if(callback){
							callback(); 
						}
					}
				});
			}else{
				if(callback){
					callback(); 
				}
			}
		},
		
		//根据ywbh获取合同
		async getHtFn(callback) {
			this.htwh = [];
			this.htyl = [];
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
			if(this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '已登';
			}
			if(this.$bit.isJDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '将登';
			}
			let sfkbj = this.$bit.canEditYDFn(this.modulesData,this.confirmData)?1:0;
			await this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj}).then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : [];
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : [];
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			this.zjlbData = [];
			await this.$api.getZjList({ywbh: `${this.ywbh}`}).then(async res => {
					this.zjlbData = res.total;
					if (callback) {
						callback();
					} else {
						await this.$loading.hide();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//业务细类change
		async ywxlChangeFn(e){
			if (!this.isLoad&&this.ywbh) {
				console.log('业务细类change')
				await this.$loading.show();
				this.hiddenLoadFn(true);
				this.isLoad = true;
				this.tabArr = [];
				//切换业务细类后重新保存并获取证件列表
				this.modulesData.ywbh = this.ywbh;
				await this.$api.saveData(this.modulesData).then(async res1=>{
					this.ywbh = res1;
					//获取合同
					await this.getPageConfigFn(async () => {
						await this.getDetailDataFn(async ()=>{
							await this.getRightHolderConfirmData(async ()=>{
								await this.getHtFn(async ()=>{
									await this.getZjlbFn(async()=>{
										this.btnTypeFn();
									});
								})
							});
						})
					},e);
					
				}).catch(async err => {
					this.isLoad = false;
					await this.$loading.hide();
				});
			}
		},
		//获取上手业务编号
		async getSSYWBH(callback){
			if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
				await this.$api.getSSYWBH({ywbh:this.ywbh}).then(async res=>{
					this.ssywData = res;
					if(this.ssywData!=''&&this.ssywData!=null&&this.ssywData!=undefined){
                        this.ssywData.isFQR = '';
						if(this.ssywData.xgr&&this.ssywData.xgr.yd_xgr){
							if(this.ssywData.xgr.yd_xgr.dwlb===this.grInfo.dwinfo.dwlb&&this.ssywData.xgr.yd_xgr.dwqch===this.grInfo.dwinfo.dwqch&&this.ssywData.xgr.yd_xgr.grqch===this.grInfo.grqch&&this.ssywData.xgr.yd_xgr.zjhm===this.grInfo.zjhm){
								this.ssywData.isFQR = '是';
							}
						}
						if(callback){
							callback();
						}
					}else{
						if(callback){
							callback();
						}
					}
				})
			}else{
				if(callback){
					callback();
				}
			}
			
		},
		//按钮判断
		async btnTypeFn(){
			//期房买卖
			//开发企业发起  开发企业->买方确认->开发企业提交
			//流程图请参考 《期房买卖流程图v20201209-1.pdf》
			this.btnType = {};
			let shareConfig1={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请共有人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
			}
			let shareConfig2={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.jdStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
			}
			let shareConfig3={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请${this.configName.ydStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
			}
			let isCA = (this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案'&&this.modulesData.sfcjdyyw=='是')?true:false;
			console.log('同意状态:',this.confirmData)
			// 商品期房
			if(this.ywdy.hddy.llywmc.indexOf('期房')!=-1||this.ywdy.hddy.ywdyxh=='92300'){
				//所有权转移
				if(this.ywdy.hddy.hdczqllb=='所有权'&&(this.ywdy.hddy.hdbgdnr.indexOf('注销')!=-1||this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1||this.ywdy.hddy.hdbgdnr.indexOf('更内容')!=-1||this.ywdy.hddy.hdbgdnr.indexOf('更名')!=-1||this.ywdy.hddy.hdbgdnr.indexOf('更物')!=-1)&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
					
					if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
						console.log('注销 已登');
						if(this.confirmData.isYD=='是'){
							if(this.confirmData.isFQR=='是'){
								if(this.confirmData.yd_qlrsfty=='同意'){
									if(this.confirmData.jd_qlrsfty=='同意'){
										console.log('0-0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `提交管理部门审核`,
													color: '#FF9652',
													fn: async () => {
														await this.$loading.show();
														await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
															await this.$loading.hide();
															await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
																await this.$bit.router.replace('/list_history');
															}}])
														})
													}
												}
											]
										}
									}else{
										console.log('0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
													}
												}
											]
										}
									}	
								}else{
									if(this.confirmData.ydQlrLen==1){
										console.log('1-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()){
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	await this.$loading.show();
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$loading.hide();
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
																})
															}else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$loading.show();
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res2=>{
																		await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
																			await this.$loading.hide();
																			this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
																		})
																	})	
																})	
															}
														}	
													}
												}
											]
										}
									}else{
										if(this.confirmData.yd_brsfty=='同意'){
											console.log('2-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给共有人`,
														color: '#FF9652',
														fn: async () => {
															this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
														}
													}
												]
											}
										}else{
											console.log('3-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给共有人`,
														color: '#FF9652',
														fn: async () => {
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	await this.$loading.show();
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$loading.hide();
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
																})
															}else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
																		this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
																	})
																})
																
															}
														}
													}
												]
											}
										}
									}
								}
							}
						}else{
							//预购商品房注销登记 由将登发起 且不需要已登同意
							if(this.ywxh=='92300'){
								if(this.confirmData.isFQR=='是'){
									if(this.confirmData.jd_qlrsfty=='同意'){
										console.log('0-0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `提交管理部门审核`,
													color: '#FF9652',
													fn: async () => {
														await this.$loading.show();
														await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
															await this.$loading.hide();
															await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
																await this.$bit.router.replace('/list_history');
															}}])
														})
													}
												}
											]
										}
									}else{
										if(this.confirmData.jdQlrLen==1){
											if(this.ywxh=='92300'){
												this.btnType = {
													tip: `请确认以上信息,如实无误!`,
													btns:[
														{
															str: `提交管理部门审核`,
															color: '#FF9652',
															fn: async () => {
																await this.$loading.show();
																await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																	await this.$loading.hide();
																	await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
																		await this.$bit.router.replace('/list_history');
																	}}])
																})
															}
														}
													]
												}
											}else{
												this.btnType = {
													tip: `请确认以上信息,如实无误!`,
													btns:[
														{
															str: `分享二维码给${this.configName.jdStr}`,
															color: '#FF9652',
															fn: async () => {
																this.$loading.show()
																this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(res=>{
																	this.$loading.hide()
																	this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
																})
																
															}
														},
														{
															str: `提交管理部门审核`,
															color: '#FF9652',
															fn: async () => {
																await this.$loading.show();
																await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																	await this.$loading.hide();
																	await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
																		await this.$bit.router.replace('/list_history');
																	}}])
																})
															}
														}
													]
												}
											}
										}else{
											console.log('0-9')
											if(this.confirmData.jd_brsfty=='同意'){
												console.log('1-7-9')
												this.btnType = {
													tip: `请确认以上信息,如实无误!`,
													btns:[
														{
															str: `分享二维码给共有人`,
															color: '#FF9652',
															fn: async () => {
																this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
															}
														}
													]
												}
											}else{
												this.btnType = {
													tip: `请确认以上信息,如实无误!`,
													btns:[
														{
															str: `分享二维码给共有人`,
															color: '#FF9652',
															fn: async () => {
																if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																		await this.$loading.show();
																		await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																			await this.$loading.hide();
																			this.qianZiScan=true
																			this.signType=0
																			this.grType={sfyd:'将登', qllb:'所有权', grlb:'受让方'}
																	})
																}else{
																	await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																		await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																			await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'所有权', grlb:'受让方'}).then(async res4=>{
																				this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
																			})
																		})
																	})
																	
																}
															}
														}
													]
												}
											}
										}
									}	
								}
							}
						}
					}else if(this.ywdy.hddy.sjywmc.indexOf('更内容')!=-1){
						if(this.confirmData.isYDXgr=='是'){
							if(this.confirmData.isFQR=='是'){
								if(this.confirmData.yd_qlrsfty=='同意'){
									if(this.confirmData.jd_qlrsfty=='同意'){
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `提交管理部门审核`,
													color: '#FF9652',
													fn: async () => {
														await this.$loading.show();
														await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
															await this.$loading.hide();
															await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
																await this.$bit.router.replace('/list_history');
															}}])
														})
													}
												}
											]
										}
									}else{
										console.log('0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														this.$loading.show()
														this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(res=>{
															this.$loading.hide()
                                                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
														})
														
													}
												}
											]
										}
									}	
								}else{
									if(this.confirmData.ydQlrLen==1){
										console.log('1-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()){
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	await this.$loading.show();
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$loading.hide();
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
																})
															}else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$loading.show();
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res2=>{
																		await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
																			await this.$loading.hide();
																			this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
																		})
																	})	
																})	
															}
														}	
													}
												}
											]
										}
									}else{
										if(this.confirmData.yd_brsfty=='同意'){
											console.log('2-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给共有人`,
														color: '#FF9652',
														fn: async () => {
															this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
														}
													}
												]
											}
										}else{
											console.log('3-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给共有人`,
														color: '#FF9652',
														fn: async () => {
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	await this.$loading.show();
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$loading.hide();
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}
																})
															}else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res4=>{
																		this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
																	})
																})
																
															}
														}
													}
												]
											}
										}
									}
								}
							}
						}
					}else if(this.confirmData.isYD=='是'){
						//期房只有开发商发起 即已登发起
						if(this.confirmData.isFQR=='是'){
							//开发企业发起
							if(this.confirmData.yd_qlrsfty=='同意'){
								if(this.confirmData.jd_qlrsfty=='同意'){
									if(isCA){
										//目前串案 就只有买卖抵
										console.log('3')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
													}
												},
												{
													str: `分享二维码给抵押权人`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()){
															await this.$loading.show();
															if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
																await updateWdTb(this.ywbh); //更新輸出
															}
															await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(async res => {
																	console.log('下手信息:',res);
																	await this.$loading.hide();
																	this.$bit.shareCodeFn({
																		config1: '坐落:',
																		config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
																		config11: '业务编号:',
																		config22: res.ywbh,
																		config3: `请抵押权人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
																	}, '/validatecode_qf', `ywbh=${res.ywbh}&ywxh=${res.ywxh}&autofill=jd_dyq`);
																});
															})
														}	
													}
												}
											]
										}
									}else{
										console.log('3-1')
										if(this.ywdy.hddy.hdbgdnr.indexOf('更内容')!=-1){
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `提交管理部门审核`,
														color: '#FF9652',
														fn: async () => {
															if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){	
																if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	this.qianZiScan=true
																	this.signType=1
																}
																else{
																	await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																		await this.$loading.show();
																		await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																			await this.$loading.hide();
																			await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																						await this.$bit.router.replace('/list_history');
																					}
																				}
																			]);
																		})
																	})
																}
															}
														}
													}
												]
											}
										}else{
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给${this.configName.jdStr}`,
														color: '#FF9652',
														fn: async () => {
															this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
														}
													},
													{
														str: `提交管理部门审核`,
														color: '#FF9652',
														fn: async () => {
															if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){	
																if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	this.qianZiScan=true
																	this.signType=1
																}
																else{
																	await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																		await this.$loading.show();
																		//20221022盐城期房业务提交时输出内容显示不完整，提交前需要更新输出
																		if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
																			await updateWdTb(this.ywbh); //更新輸出
																		}
																		await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																			await this.$loading.hide();
																			await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																						await this.$bit.router.replace('/list_history');
																					}
																				}
																			]);
																		})
																	})
																}
															}
														}
													}
												]
											}
										}
									}
								}else{
									console.log('4')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `保存`,
												color: '#FF9652',
												fn: async () => {
													//console.log(this.modulesData)
													if (this.formValidateFn()) {
														await this.$loading.show();
														await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
															await this.$loading.hide();
															await this.$confirm('保存成功!',[{text:'知道了'}]);
														}).catch(async err=>{
															await this.$loading.hide();
															await this.$confirm('保存失败!',[{text:'知道了'}])
														})
													}
													
												}
											},
											{
												str: `分享二维码给${this.configName.jdStr}`,
												color: '#FF9652',
												fn: async () => {
													// if(this.$bit.deviceType=='PC'&&!this.isXingTai){
													// 	this.$message.error('需要人脸识别,请在手机上操作!')
													// }else{
													// 	await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
													// 		await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
													// 			this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
													// 		})
													// 	})
													// }
													 this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
												}
											}
										]
									}
								}
							}else{
								if(this.confirmData.ydQlrLen==1){
									if(this.confirmData.yd_brsfty=='同意'){
										console.log('5')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `保存`,
													color: '#FF9652',
													fn: async () => {
														//console.log(this.modulesData)
														if (this.formValidateFn()) {
															await this.$loading.show();
															await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																await this.$loading.hide();
																await this.$confirm('保存成功!',[{text:'知道了'}]);
															}).catch(async err=>{
																await this.$loading.hide();
																await this.$confirm('保存失败!',[{text:'知道了'}])
															})
														}
														
													}
												},
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`,false);
													}
												}
											]
										}
									}else{
										console.log('6')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `保存`,
													color: '#FF9652',
													fn: async () => {
														//console.log(this.modulesData)
														if(this.formValidateFn()){
															await this.$loading.show();
															await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																if(this.versionType.indexOf('北海')>=0 && this.ywdy.hddy.sjywmc.indexOf("期房买卖")!=-1){
																	await this.getHtFn();//预刷新合同
																}
																await this.$loading.hide();
																await this.$confirm('保存成功!',[{text:'知道了'}]);
															}).catch(async err=>{
																await this.$loading.hide();
																await this.$confirm('保存失败!',[{text:'知道了'}])
															})
														}
													}
												},
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()){
															this.saveHtcol();//保存合同字段
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																await this.$loading.show();
																await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$loading.hide();
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'所有权', grlb:'转出方'}
																})
															}
															else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'转出方'}).then(async res4=>{
																			this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
																		})
																	})
																})
															}
														}	
													}
												}
											]
										}
									}										
								}else if(this.confirmData.ydQlrLen>1){
									if(this.confirmData.yd_brsfty=='同意'){
										console.log('7')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `保存`,
													color: '#FF9652',
													fn: async () => {
														//console.log(this.modulesData)
														if(this.formValidateFn()){
															await this.$loading.show();
															await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																await this.$loading.hide();
																await this.$confirm('保存成功!',[{text:'知道了'}]);
															}).catch(async err=>{
																await this.$loading.hide();
																await this.$confirm('保存失败!',[{text:'知道了'}])
															})
														}
													}
												},
												{
													str: `分享二维码给共有人`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`,false);
													}
												}
											]
										}
									}else{
										console.log('8')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `保存`,
													color: '#FF9652',
													fn: async () => {
														//console.log(this.modulesData)
														if(this.formValidateFn()){
															await this.$loading.show();
															await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																await this.$loading.hide();
																await this.$confirm('保存成功!',[{text:'知道了'}]);
															}).catch(async err=>{
																await this.$loading.hide();
																await this.$confirm('保存失败!',[{text:'知道了'}])
															})
														}
													}
												},
												{
													str: `分享二维码给共有人`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()){
															this.saveHtcol();//保存合同字段
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																await this.$loading.show();
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$loading.hide();
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'所有权', grlb:'转出方'}
																})
															}
															else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'转出方'}).then(async res4=>{
																			this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
																		})
																	})
																})
															}
														}	
													}
												}
											]
										}
									}
								}
							}
						}
					}else{
						//购房人发起 半路上车  买卖  不需要开发企业和共有人同意 可以添加人
						if(this.confirmData.isFQR=='是'){
							if(isCA){
								//目前串案 就只有买卖抵
								console.log('33')
								this.btnType = {
									tip: `需添加买方请先分享给买方,再分享给银行`,
									btns:[
										{
											str: `分享二维码给买方`,
											color: '#FF9652',
											fn: async () => {
												this.$bit.shareCodeFn({
													config1: '坐落:',
													config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
													config11: '业务编号:',
													config22: this.ywbh,
													config3: `请抵买方使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
												}, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
											}
										},
										{
											str: `分享二维码给抵押权人`,
											color: '#FF9652',
											fn: async () => {
												if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
													if(this.$bit.deviceType=='PC'&&!this.isXingTai){
														this.qianZiScan=true
														this.signType=1
													}
													else{
														await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
															await this.$loading.show();
															if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
																await updateWdTb(this.ywbh); //更新輸出
															}
															await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(async res => {
																	console.log('下手信息:',res);
																	await this.$loading.hide();
																	this.$bit.shareCodeFn({
																		config1: '坐落:',
																		config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
																		config11: '业务编号:',
																		config22: res.ywbh,
																		config3: `请抵押权人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
																	}, '/validatecode_qf', `ywbh=${res.ywbh}&ywxh=${res.ywxh}&autofill=jd_dyq`);
																});
															})
														})
													}
												}
											}
										}
									]
								}
							}else{
								console.log('33-1')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `分享二维码给买方`,
											color: '#FF9652',
											fn: async () => {
												this.$bit.shareCodeFn({
													config1: '坐落:',
													config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
													config11: '业务编号:',
													config22: this.ywbh,
													config3: `请抵买方使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
												}, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
											}
										},
										{
											str: `提交管理部门审核`,
											color: '#FF9652',
											fn: async () => {
												if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){	
													if(this.$bit.deviceType=='PC'&&!this.isXingTai){
														this.qianZiScan=true
														this.signType=1
													}
													else{
														await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
															await this.$loading.show();
															if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
																await updateWdTb(this.ywbh); //更新輸出
															}
															await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																await this.$loading.hide();
																await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																			await this.$bit.router.replace('/list_history');
																		}
																	}
																]);
															})
														})
													}
												}
											}
										}
									]
								}
							}
						}
					}
				}
				//抵押权转移 目前已登发起
				if(this.ywdy.hddy.hdczqllb=='抵押权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
					
					//20210117 第一次分享的时候 抵押人都可以分享给抵押权人 且不需要抵押人同意
					if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
						if(this.confirmData.isYD=='是'){
							if(this.confirmData.isFQR=='是'){
								if(this.confirmData.yd_qlrsfty=='同意'){
									if(this.confirmData.jd_qlrsfty=='同意'){
										console.log('0-0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `提交管理部门审核`,
													color: '#FF9652',
													fn: async () => {
														await this.$loading.show();
														await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
															await this.$loading.hide();
															await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
																await this.$bit.router.replace('/list_history');
															}}])
														})
													}
												}
											]
										}
									}else{
										console.log('0-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
													}
												}
											]
										}
									}	
								}else{
									if(this.confirmData.ydQlrLen==1){
										console.log('1-9')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `分享二维码给${this.configName.jdStr}`,
													color: '#FF9652',
													fn: async () => {
														if(this.formValidateFn()){
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	await this.$loading.show();
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$loading.hide();
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}
																})
															}else{
																await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																	await this.$loading.show();
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res2=>{
																		await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
																			await this.$loading.hide();
																			this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
																		})
																	})	
																})	
															}
														}	
													}
												}
											]
										}
									}else{
										if(this.confirmData.yd_brsfty=='同意'){
											console.log('2-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给共有人`,
														color: '#FF9652',
														fn: async () => {
															this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
														}
													}
												]
											}
										}else{
											console.log('3-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给共有人`,
														color: '#FF9652',
														fn: async () => {
															if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																	await this.$loading.show();
																	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																		await this.$loading.hide();
																		this.qianZiScan=true
																		this.signType=0
																		this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}
																})
															}else{
																await this.$loading.show();
																this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																		await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
																			this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
																		})
																	})
																})
																
																
															}
														}
													}
												]
											}
										}
									}
								}
							}
						}else{
							if(this.confirmData.isFQR=='是'){
								if(this.confirmData.yd_qlrsfty=='同意'&&this.confirmData.jd_qlrsfty=='同意'){
									console.log('1-1-9')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `提交管理部门审核`,
												color: '#FF9652',
												fn: async () => {
													await this.$loading.show();
													if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
														await updateWdTb(this.ywbh); //更新輸出
													}
													await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
														await this.$loading.hide();
														await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
															await this.$bit.router.replace('/list_history');
														}}])
													})
												}
											}
										]
									}
								}else{
									if(this.confirmData.isYD=='是'){
										if(this.confirmData.yd_qlrsfty=='同意'){
											console.log('1-2-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给${this.configName.jdStr}`,
														color: '#FF9652',
														fn: async () => {
															this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
														}
													}
												]
											}
										}else{
											if(this.confirmData.yd_brsfty=='同意'){
												console.log('1-3-9')
												this.btnType = {
													tip: `请确认以上信息,如实无误!`,
													btns:[
														{
															str: `分享二维码给共有人`,
															color: '#FF9652',
															fn: async () => {
																this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
															}
														}
													]
												}
											}else{
												if(this.confirmData.ydQlrLen==1){
													console.log('1-4-9')
													this.btnType = {
														tip: `请确认以上信息,如实无误!`,
														btns:[
															{
																str: `分享二维码给${this.configName.jdStr}`,
																color: '#FF9652',
																fn: async () => {
																	if(this.formValidateFn()){
																		if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																			await this.$loading.show();
																				await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																					await this.$loading.hide();
																					this.qianZiScan=true
																					this.signType=0
																					this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}
																			})
																		}else{
																			await this.$loading.show();
																			await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																				await this.$loading.hide();
																				await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																					await this.$loading.show();
																					await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
																						await this.$loading.hide();
																						this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
																					})
																				})
																			})
																		}
																	}	
																}
															}
														]
													}
												}else{
													console.log('1-5-9')
													this.btnType = {
														tip: `请确认以上信息,如实无误!`,
														btns:[
															{
																str: `分享二维码给共有人`,
																color: '#FF9652',
																fn: async () => {
																	if(this.formValidateFn()){
																		if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																			await this.$loading.show();
																				await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																					await this.$loading.hide();
																					this.qianZiScan=true
																					this.signType=0
																					this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}
																			})
																		}else{
																			await this.$loading.show();
																			await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																				await this.$loading.hide();
																				await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																					await this.$loading.show();
																					await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
																						await this.$loading.hide();
																						this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
																					})
																				})	
																			})	
																		}
																	}	
																}
															}
														]
													}
												}
											}
										}
									}else if(this.confirmData.isJD=='是'){
										if(this.confirmData.jd_qlrsfty=='同意'){
											console.log('1-6-9')
											this.btnType = {
												tip: `请确认以上信息,如实无误!`,
												btns:[
													{
														str: `分享二维码给${this.configName.ydStr}`,
														color: '#FF9652',
														fn: async () => {
															this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
														}
													}
												]
											}
										}else{
											if(this.confirmData.jd_brsfty=='同意'){
												console.log('1-7-9')
												this.btnType = {
													tip: `请确认以上信息,如实无误!`,
													btns:[
														{
															str: `分享二维码给共有人`,
															color: '#FF9652',
															fn: async () => {
																this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
															}
														}
													]
												}
											}else{
												if(this.confirmData.jdQlrLen==1){
													console.log('1-8-9')
													this.btnType = {
														tip: `请确认以上信息,如实无误!`,
														btns:[
															{
																str: `分享二维码给${this.configName.ydStr}`,
																color: '#FF9652',
																fn: async () => {
																	if(this.formValidateFn()){
																		if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																			await this.$loading.show();
																				await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																					await this.$loading.hide();
																					this.qianZiScan=true
																					this.signType=0
																					this.grType={sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}
																			})
																		}else{
																			await this.$loading.show();
																			await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																				await this.$loading.hide();
																				await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																					await this.$loading.show();
																					await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res4=>{
																						await this.$loading.hide();
																						this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
																					})
																				})
																			})	
																		}
																	}	
																}
															}
														]
													}
												}else{
													console.log('1-9-9')
													this.btnType = {
														tip: `请确认以上信息,如实无误!`,
														btns:[
															{
																str: `分享二维码给共有人`,
																color: '#FF9652',
																fn: async () => {
																	this.btnType = {
																		tip: `请确认以上信息,如实无误!`,
																		btns:[
																			{
																				str: `分享二维码给${this.configName.ydStr}`,
																				color: '#FF9652',
																				fn: async () => {
																					if(this.formValidateFn()){
																						if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																							await this.$loading.show();
																								await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																									await this.$loading.hide();
																									this.qianZiScan=true
																									this.signType=0
																									this.grType={sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}
																							})
																						}else{
																							await this.$loading.show();
																							await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
																								await this.$loading.hide();
																								await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																									await this.$loading.show();
																									await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res4=>{
																										await this.$loading.hide();
																										this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
																									})
																								})	
																							})
																							
																						}
																					}	
																				}
																			}
																		]
																	}
																}
															}
														]
													}
												}
											}
										}
									}
								}
								
							}
						}
					}else if(this.confirmData.isYD=='是'&&(this.confirmData.jdQlrLen==0||this.confirmData.jd_hasty!='是')){
						console.log('9')
						this.btnType = {
							tip: `请确认以上信息,如实无误!`,
							btns:[
								{
									str: `分享二维码给${this.configName.jdStr}`,
									color: '#FF9652',
									fn: async () => {
										this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
									}
								}
							]
						}
					}else if(this.confirmData.isJD=='是'){
						
						if(this.confirmData.yd_qlrsfty=='同意'){
							
							if(this.confirmData.jd_qlrsfty=='同意'){
								console.log('99999jjjjjj')
								if(this.confirmData.isJDXgr=='是'){
									
									console.log('14')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `提交管理部门审核`,
												color: '#FF9652',
												fn: async () => {
													if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
														if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																this.qianZiScan=true
																this.signType=1
														}
														else{
															await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																await this.$loading.show();
																if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
																	await updateWdTb(this.ywbh); //更新輸出
																}
																await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																	await this.$loading.hide();
																	await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																				await this.$bit.router.replace('/list_history');
																			}
																		}
																	]);
																})
															})	
														}
													}
												}
											}
										]
									}
								}								
							}else{
								console.log('15')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `保存`,
											color: '#FF9652',
											fn: async () => {
												//console.log(this.modulesData)
												if(this.formValidateFn()){
													await this.$loading.show();
													await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
														await this.$loading.hide();
														await this.$confirm('保存成功!',[{text:'知道了'}]);
													}).catch(async err=>{
														await this.$loading.hide();
														await this.$confirm('保存失败!',[{text:'知道了'}])
													})
												}
											}
										}	
									]
								}
								if(this.confirmData.isJDXgr=='是'){
									this.btnType.btns.push({
										str: `分享二维码给${this.configName.ydStr}`,
										color: '#FF9652',
										fn: async () => {
											if(this.formValidateFn()){
												if(this.$bit.deviceType=='PC'&&!this.isXingTai){
													await this.$loading.show();
													await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
														await this.$loading.hide();
															this.qianZiScan=true
															this.signType=0
															this.grType={sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}
													})
												}
												else{
													await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
														await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
															await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res4=>{
																this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
															})
														})
													})	
												}
											}	
										}
									})
								}
							}
						}else{
							if(this.confirmData.jd_qlrsfty=='同意'){
								if(this.confirmData.isJDXgr=='是'){
									console.log('16')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给${this.configName.ydStr}`,
												color: '#FF9652',
												fn: async () => {
													this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
												}
											}
										]
									}	
								}
							}else{
								console.log('17')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `保存`,
											color: '#FF9652',
											fn: async () => {
												if(this.formValidateFn()){
													await this.$loading.show();
													await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
														await this.$loading.hide();
														await this.$confirm('保存成功!',[{text:'知道了'}]);
													}).catch(async err=>{
														await this.$loading.hide();
														await this.$confirm('保存失败!',[{text:'知道了'}])
													})
												}
											}
										}
									]
								}
								if(this.confirmData.isJDXgr=='是'){
									this.btnType.btns.push({
										str: `分享二维码给${this.configName.ydStr}`,
										color: '#FF9652',
										fn: async () => {
											if(this.formValidateFn()){
												if(this.$bit.deviceType=='PC'&&!this.isXingTai){
													await this.$loading.show();
													await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
														await this.$loading.hide();
															this.qianZiScan=true
															this.signType=0
															this.grType={sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}
													})
												}
												else{
													await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
														await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
															await this.$bit.ywConfirm(this.ywbh,{sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res4=>{
																this.$bit.shareCodeFn(shareConfig3, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
															})
														})
													})	
												}
											}	
										}
									})
								}
							}
						}
					}else if(this.ssywData&&this.ssywData.isFQR=='是'){
						//开发企业 
						console.log('17-1')
						if(this.confirmData.jd_qlrsfty!='同意'){
							this.btnType = {
								tip: `请确认以上信息,如实无误!`,
								btns:[
									{
										str: `分享二维码给抵押权人`,
										color: '#FF9652',
										fn: async () => {
											this.$bit.shareCodeFn({
												config1: '坐落:',
												config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
												config11: '业务编号:',
												config22: this.ywbh,
												config3: `请抵押权人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
											}, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
										}
									}
								]
							}
						}
					}
				}
				//用益权转移 目前已登发起
				if(this.ywdy.hddy.hdczqllb=='用益权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
					if(this.confirmData.isFQR=='是'&&this.confirmData.isYD=='是'){
						if(this.confirmData.yd_qlrsfty=='同意'){
							if(this.confirmData.jd_qlrsfty=='同意'){
								console.log('18')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `分享二维码给${this.configName.jdStr}`,
											color: '#FF9652',
											fn: async () => {
												this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`,false);
											}
										},
										{
											str: `提交管理部门审核`,
											color: '#FF9652',
											fn: async () => {
												if(this.formValidateFn()&&this.$bit.dataValidateFn(this.modulesData,this.ywdy.hddy)){
													if(this.$bit.deviceType=='PC'&&!this.isXingTai){
														this.qianZiScan=true
														this.signType=1
													}
													else{
														await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
															await this.$loading.show();
															await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
																await this.$loading.hide();
																await this.$confirm('提交成功!', [{text: '知道了',onPress: async () => {
																			await this.$bit.router.replace('/list_history');
																		}
																	}
																]);
															})
														})
													}
												}
											}
										}
									]
								}
							}else{
								console.log('19')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `分享二维码给${this.configName.jdStr}`,
											color: '#FF9652',
											fn: async () => {
												this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`,false);
											}
										}
									]
								}
							}
						}else{
							if(this.confirmData.ydQlrLen==1){
								if(this.confirmData.yd_brsfty=='同意'){
									console.log('20')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给${this.configName.jdStr}`,
												color: '#FF9652',
												fn: async () => {
													this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`,false);
												}
											}
										]
									}
								}else{
									console.log('21')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给${this.configName.jdStr}`,
												color: '#FF9652',
												fn: async () => {
													if(this.formValidateFn()){
														if(this.$bit.deviceType=='PC'&&!this.isXingTai){
															await this.$loading.show();
															await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	await this.$loading.hide();
																	this.qianZiScan=true
																	this.signType=0
																	this.grType={sfyd:'已登', qllb:'用益权', grlb:'出租方'}
															})
														}
														else{
															await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'用益权', grlb:'出租方'}).then(async res4=>{
																		this.$bit.shareCodeFn(shareConfig2, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`);
																	})
																})
															})
														}
													}	
												}
											}
										]
									}
								}										
							}else if(this.confirmData.ydQlrLen>1){
								if(this.confirmData.yd_brsfty=='同意'){
									console.log('22')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给共有人`,
												color: '#FF9652',
												fn: async () => {
													this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`,false);
												}
											}
										]
									}
								}else{
									console.log('23')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `分享二维码给共有人`,
												color: '#FF9652',
												fn: async () => {
													if(this.formValidateFn()){
													if(this.$bit.deviceType=='PC'&&!this.isXingTai){
														await this.$loading.show();
															await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																await this.$loading.hide();
																	this.qianZiScan=true
																	this.signType=0
																	this.grType={sfyd:'已登', qllb:'所有权', grlb:'转出方'}
															})
														}
														else{
															await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'所有权', grlb:'转出方'}).then(async res4=>{
																		this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`);
																	})
																})
															})
														}
													}	
												}
											}
										]
									}
								}
							}
						}
					}
				}
				//限制权。。。暂无
				if(this.ywdy.hddy.hdczqllb=='限制权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
					
				}
				
				//串案提示
				if(isCA &&this.ywdy.hddy.hdwzh == '首活动'&& this.modulesData.hd.hdwzh != '首活动'){
					this.btnType = {
						tip:'请继续完成抵押业务!',
						btns:[]
					}
				}
				
				//撤件
				let isRevoke = false;
				for(let i =0;i<this.confirmDataResItems.length;i++){
					let _item = this.confirmDataResItems[i];
					if(_item.qllb===this.ywdy.hddy.hdczqllb){
						if(_item.qlrsfty==='撤件同意'){
							isRevoke = true;
							break;
						}
					}
				}
				let sfyd = '',qllb = '',grlb = '';
				if (this.ywdy.hddy.hdczqllb == '所有权') {
					qllb = '所有权';
					if(this.confirmData.isYD=='是'){
						sfyd += '已登';
						grlb += '转出方';
					}
					if(this.confirmData.isJD=='是'){
						sfyd += '将登';
						grlb += '转入方';
					}
				} else if (this.ywdy.hddy.hdczqllb == '抵押权') {
					qllb = '抵押权';
					if(this.confirmData.isYD=='是'){
						sfyd += '已登';
						grlb += '抵押人';
					}
					if(this.confirmData.isJD=='是'){
						sfyd += '将登';
						grlb += '抵押权人';
					}
				} else if (this.ywdy.hddy.hdczqllb == '用益权') {
					qllb = '用益权';
					if(this.confirmData.isYD=='是'){
						sfyd += '已登';
						grlb += '出租方';
					}
					if(this.confirmData.isJD=='是'){
						sfyd += '将登';
						grlb += '承租方';
					}
				} else if (this.ywdy.hddy.hdczqllb == '限制权') {
					qllb = '限制权';
					if(this.confirmData.isYD=='是'){
						sfyd += '已登';
						grlb += '被限制方';
					}
					if(this.confirmData.isJD=='是'){
						sfyd += '将登';
						grlb += '限制方';
					}
				}
				let  revokeShareObj= {
					config1: '坐落:',
					config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
					config11: '业务编号:',
					config22: this.ywbh,
					config3: `请${this.configName.ydStr}${this.confirmData.isJD=='是'?'':'/'+this.configName.jdStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
				}
				if(isRevoke||(this.$route.query.type&&this.$route.query.type==='revoke')){
					this.modulesData.hd.type = 'revoke';
					let lcArr = ['申请','受理','交款','审批'];
					if(lcArr.indexOf(this.ywdy.hddy.hdmc)!=-1&&lcArr.indexOf(this.modulesData.hd.hdmc)!=-1){
						if(this.confirmData.isFQR=='是'){
							this.btnType = {
								tip:'申请撤件将重置申请人确认状态!',
								btns:[
									{
										str: `申请撤件`,
										color: '#FF9652',
										fn: async () => {
											await this.$loading.show();
											await this.$bit.ywConfirm(this.ywbh,{sfty:'撤件同意',sfyd,qllb,grlb}).then(async res1=>{
												await this.$bit.revokeFn(this.ywbh,this.ywxh,this.ywdy.hddy,this.confirmData.isFQR,revokeShareObj).then(async res=>{
													await this.$loading.hide();
													console.log('撤件结果:',res);
													await this.$bit.router.back();
												});
											})
										}
									},
								]
							}
						}else if(this.confirmData.isFQR!='是'){
							this.btnType = {
								tip:'申请人已申请撤件!',
								btns:[
									{
										str: `不同意`,
										color: 'error',
										fn: async () => {
											await this.$loading.show();
											await this.$bit.ywConfirm(this.ywbh,{sfty:'撤件不同意',sfyd,qllb,grlb}).then(async res1=>{
												await this.$loading.hide();
												await this.$confirm('意见提交成功!',[{text:'知道了',onPress:async ()=>{
													await this.$bit.router.back();
												}}])
											})
										}
									},
									{
										str: `同意`,
										color: 'primary',
										fn: async () => {
											await this.$loading.show();
											await this.$bit.ywConfirm(this.ywbh,{sfty:'撤件同意',sfyd,qllb,grlb}).then(async res1=>{
												await this.$bit.revokeFn(this.ywbh,this.ywxh,this.ywdy.hddy,this.confirmData.isFQR,revokeShareObj).then(async res=>{
													await this.$loading.hide();
													console.log('撤件结果:',res);
													await this.$bit.router.back();
												})
											})
										}
									}
								]
							}
						}
					}
				}
				
			}
			//邢台添加按钮 重启电子签名签章按钮
			if(this.versionType.indexOf('邢台')>=0&&this.ywdy.hddy.hdczqllb=='所有权'&&(this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1)&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
				if(this.qianzi&&this.qianzi.ywsfxyqz&&this.qianzi.ywsfxyqz=='否'){
					try{
						this.btnType.btns.unshift({
							str: `重新电子签名签章`,
							color: '#FF9652',
							fn:()=>{
								this.$confirm(`重新电子签名签章将删除已存在的电子签名签章数据,是否重新开始?`,[
									{
										text:'取消',
										onPress:async ()=>{
										}
									},
									{
										text:'确定',
										onPress:async()=>{
											this.$loading.show()
											await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
											await this.$http.post( '/jgdzqz/bcywsfxyqz', {ywbh: this.ywbh,ywsfxyqz: '是'} )
											this.qianzi =  await this.$http.post('/jgdzqz/hqywqzzt', {ywbh: this.ywbh})
											this.$message.success('已重新开始电子签名签章')
											this.btnTypeFn()
										}
									}
								])
							}
						})
					}catch(e){}
					
				}
			}
			//20220811 买卖抵 买卖不在申请步骤时，查询是否有抵押业务 若无则显示按钮“生成抵押业务”
			if(this.ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1&&this.ywdy.hddy.hdmc!='申请'&&this.modulesData.hd.hdmc!='申请'){
				await this.$http.post('/v1/business/queryCanCreateDyywByMmywbh',{ywbh:this.ywbh},{bitload: false,errorHandle: false}).then(async res=>{
					if(res.canCreateDy&&res.canCreateDy===true){
						this.btnType = {
							tip: `请确认以上信息,如实无误!`,
							btns: [
								{
									str: `生成抵押业务`,
									color: '#FF9652',
									fn: async () => {
										await this.$loading.show();
										await this.$http.post('/v1/business/createDyywByMmywbh',{ywbh:this.ywbh},{bitload: false}).then(async res=>{
											this.btnType = {tip:'',btns:[]}
											await this.$loading.hide();
											await this.$message.success('抵押业务创建成功');
											if (res.ywbh && res.ywxh) {
												await this.$bit.router.replace('/detail_qf',{ywbh:res.ywbh,ywxh:res.ywxh});
											} else {
												await this.$bit.router.replace('/list_history');
											}
										})
									}
								}]
						};
					}
				})
			}
			
			//20220908 未获取到监管子账号的 显示“保存”“重新获取”只有开发企业
			if(this.ywbh && this.ywxh && (this.ywxh==15791 || this.ywxh==17554)&&this.modulesData.zjjg&&this.modulesData.zjjg.needXnzzh==1){
				if(this.confirmData.isFQR=='是'&&this.confirmData.isYD=='是'){
					this.btnType = {
						tip: `请先同步监管信息`,
						btns:[
							{
								str: `保存`,
								color: '#FF9652',
								fn: async () => {
									if(this.formValidateFn()){
										await this.$loading.show();
										await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
											await this.$loading.hide();
											await this.$confirm('保存成功!',[{text:'知道了'}]);
										}).catch(async err=>{
											await this.$loading.hide();
											await this.$confirm('保存失败!',[{text:'知道了'}])
										})
									}
								}
							},
							{
								str: `同步监管信息`,
								color: '#FF9652',
								fn: async () => {
									await this.$loading.show();
									await this.getzjjgzzhData(this.ywbh,this.ywxh,true,async()=>{
										this.firstLoad = true;
										await this.refreshFn();
									})
								}
							}
						]
					}
				}
			}

			
			if(this.confirmData.isFQR=='是'&&this.ywdy.hddy.sjywmc == '期房预抵押注销'&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动' ){
				this.btnType = {
					tip: `请确认以上信息,如实无误!`,
					btns:[
						{
							str: `提交管理部门审核`,
							color: '#FF9652',
							fn: async () => {
								await this.$loading.show();
								if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
									await updateWdTb(this.ywbh); //更新輸出
								}
								await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
									await this.$loading.hide();
									await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
										await this.$bit.router.replace('/list_history');
									}}])
								})
							}
						}
					]
				}
			}
			
			
			//20221014 抵押直连
			//dyzlFlag 是否直连 0 1
			//dyzlAndDyqrQzwc 抵押权人是否签字完成 0 1
			//dyzlAndDyrQzwc 抵押人是否签字完成 0 1
			if(this.dyzlData.dyzlFlag&&this.ywdy.hddy.hdczqllb=='抵押权'&&this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
				if(this.dyzlData.dyzlFlag==1){
					if(this.confirmData.isYD=='是'||this.confirmData.isFQR=='是'){
						if(this.dyzlData.dyzlAndDyqrQzwc==1){
							if(this.dyzlData.dyzlAndDyrQzwc!=1){
								if(this.confirmData.yd_qlrsfty=='同意'){
									console.log('dyzl-1')
									this.btnType = {
										tip: `请确认以上信息,如实无误!`,
										btns:[
											{
												str: `提交管理部门审核`,
												color: '#FF9652',
												fn: async () => {
													await this.$loading.show();
													await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
														await this.$loading.hide();
														await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
															await this.$bit.router.replace('/list_history');
														}}])
													})
												}
											}
										]
									}
								}else{
									if(this.confirmData.yd_brsfty=='同意'){
										console.log('dyzl-2')
										this.btnType = {
											tip: `请等待共有人同意并签字!`,
											btns:[
												
											]
										}
									}else{
										console.log('dyzl-3')
										this.btnType = {
											tip: `请确认以上信息,如实无误!`,
											btns:[
												{
													str: `同意并签字`,
													color: '#FF9652',
													fn: async () => {
														if(this.$bit.deviceType=='PC'&&!this.isXingTai){
																await this.$loading.show();
																await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
																	await this.$loading.hide();
																	this.qianZiScan=true
																	this.signType=0
																	this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}
															})
														}else{
															await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
																await this.$loading.show();
																await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res4=>{
																	await this.$loading.hide();
																	await this.refreshCurrentPageFn();
																})	
															})	
														}	
													}
												}
											]
										}
									}
								}
								
							}else{
								console.log('dyzl-4')
								this.btnType = {
									tip: `请确认以上信息,如实无误!`,
									btns:[
										{
											str: `提交管理部门审核`,
											color: '#FF9652',
											fn: async () => {
												await this.$loading.show();
												await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
													await this.$loading.hide();
													await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
														await this.$bit.router.replace('/list_history');
													}}])
												})
											}
										}
									]
								}
							}
						}else{
							console.log('dyzl-5')
							this.btnType = {
								tip: `请等待银行签署文件完成!`,
								btns:[
									
								]
							}
						}
					}else{
						console.log('dyzl-6')
						this.btnType = {
							tip: `请等待抵押业务完成!`,
							btns:[
								
							]
						}
					}
				}
			}
			if(this.versionType.indexOf('邢台')>=0&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'&& this.ywdy.hddy.sjywmc=='商品房交易备案确认'){
                this.btnType.btns = [{
						str: `提交业务至开发企业`,
							color: '#FF9652',
							fn: async () => {
								this.$loading.show()
								this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian:'同意' }).then(res=>{
									this.$loading.hide()
									this.$message.success('开启成功')
									this.$bit.router.replace('/list_history')
								})
							}
					}]
			}
			//盐城添加按钮判断
			if(false&&window.baseConfig.lb.indexOf('测试') != -1&&this.versionType.indexOf('盐城')>=0 &&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'&& (this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')){
				//添加容错  防止无相关按钮存在
				try{
					if(this.qianzi&&this.qianzi.ywsfxyqz){
						this.btnType.btns=this.btnType.btns.filter(item=>{
							return item.str.indexOf('分享')<0 || item.str=='分享二维码给抵押权人'
						})
						if(this.qianzi.ywsfxyqz!='是'){
							this.btnType.btns = [{
								str: `请等待签章完毕`,
									color: '#FF9652',
									fn: async () => {
										this.$loading.show()
										this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是',type:'dw'}).then(res=>{
											this.$loading.hide()
											this.$message.success('开启成功')
											this.$bit.router.replace('/list_history')
										})
									}
							}]
						}
					}else{
						let isShowSubmit = false
						this.btnType.btns.forEach(item=>{
							if(item.str == '提交管理部门审核'||item.str == '分享二维码给抵押权人'){
								isShowSubmit = true
							}
						})
						if(isShowSubmit){
							// this.btnType.btns=this.btnType.btns.filter(item=>{
							// 	return item.text!='提交管理部门审核'&&item.text!='分享二维码给抵押权人'
							// })
							this.btnType.btns.push({
								str: `电子签章`,
								color: '#FF9652',
								fn: async () => {
									this.$loading.show()
									this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是',type:'dw'}).then(res=>{
										this.$loading.hide()
										this.$message.success('开启成功')
										this.$bit.router.replace('/list_history')
									})
								}
							})
							this.btnType.btns.forEach(item=>{
								if(item.str == '提交管理部门审核'){
                                    item.str = '提交审核'
								}
							})
						}
					}
			    }catch(e){}

			}

			//铜陵添加电子签章按钮
			//铜陵电子签名签章流程
			if(this.versionType.indexOf('铜陵')>=0&&this.tlqzzt == '是'&&this.ywdy.hddy.sjywmc == '预购商品房预告登记注销'){
				let showSign = false
				if(this.btnType&&this.btnType.btns){
				this.btnType.btns.forEach(item=>{
					if(item.str == '下一步'||item.str.indexOf('提交管理部门')>=0 ){
					showSign = true
					}
				})
				}else{
				showSign = true
				}
				
				if(this.btnType&&this.btnType.btns&&this.qianZhangObj&&this.qianZhangObj.status == 0&&showSign){
					this.btnType.btns =  this.btnType.btns.filter(item=>{
						return item.str!='下一步'&&item.str.indexOf('提交管理部门')<0
					})
					this.btnType.btns.push(
					{
						str: `电子签名(章)`,
						color: '#FF9652',
						fn: async () => {
						await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
						await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
						await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh}).then(res=>{
							this.$loading.show()
							if(res.type=='fail'){
								this.$loading.hide()
								this.$confirm(res.message, [{ text: '知道了' ,onPress:()=>{this.$router.replace('/index');}},]);
							}
						})
						}
					}
					)
					this.stepperIndex = 3
					if(this.ywdy.hddy.sjywmc == '预购商品房预告登记注销'){
						this.stepperIndex = 2
					}
				}else if(this.qianZhangObj&&this.qianZhangObj.status == 1&&showSign){
				this.stepperIndex = 3
				if(this.ywdy.hddy.sjywmc == '预购商品房预告登记注销'){
					this.stepperIndex = 2
				}
				this.btnType.btns = [
					{
					str: `刷新`,
					color: '#FF9652',
					fn: async () => {
						this.init()
					}
					},
					{
					str: `分享电子签名(章)二维码`,
					color: '#FF9652',
					fn: async () => {
						let shareConfig = {
						config1: `前往签字确认页面:`,
						config2: '有待签署的文件',
						config11: '业务编号:',
						config22: this.ywbh,
						config3: `请使用皖事通(铜陵市)内的不动产服务一体化平台的扫一扫`
						}
						this.$bit.shareCodeFn( shareConfig, '/qianziiframe', `ywbh=${this.ywbh}&signusertype=1`, false )
					}
					}
				]
				}else if(this.btnType&&this.btnType.btns&&this.QianZiZhuangTai.status&&this.QianZiZhuangTai.status==0&&showSign){
				if(this.modulesData.hd.ywxlxh == '92276'){
				this.btnType.btns = [
					{
					str: `分享二维码给${this.configName.jdStr}`,
					color: '#FF9652',
					fn: async () => {
						if (this.formValidateFn()) {
						this.saveHtcol();//保存合同字段
						//pc下签字
						if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
							await this.$loading.show();
							await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
							await this.$loading.hide();
							this.qianZiScan = true
							this.signType = 0
							this.grType = { sfyd: '将登', qllb: '所有权', grlb: '受让方' }
							})
						} else {
							await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
							await this.$loading.show();
							await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
								await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '所有权', grlb: '受让方' }).then(async res4 => {
								await this.$loading.hide();
								this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`, false);
								})
							})
							})
						}
						}
					}
					},
					{
					str: `电子签名(章)`,
					color: '#FF9652',
					fn: async () => {
						this.$loading.show()
						await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
						this.$loading.show()
						let qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
						this.$loading.show()
						await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:qianziobj.flowId})
						this.$loading.show()
						await this.$http.post('/jgdzqz/saveGrKey',{ywbh:this.$route.query.ywbh})
						this.$loading.show()
						await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
						this.$confirm(`请注意查收E签宝的手机短信，通过短信链接完成电子签署!`, [{
						text: '知道了', onPress: async () => {
							this.init()
						}
						}])

					}
					}
				]
				}else{
				this.btnType.btns = [
					{
					str: `电子签名(章)`,
					color: '#FF9652',
					fn: async () => {
						this.$loading.show()
						await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
						this.$loading.show()
						let qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
						this.$loading.show()
						await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:qianziobj.flowId})
						this.$loading.show()
						await this.$http.post('/jgdzqz/saveGrKey',{ywbh:this.$route.query.ywbh})
						this.$loading.show()
						await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
						this.$confirm(`请注意查收E签宝的手机短信，通过短信链接完成电子签署!`, [{
						text: '知道了', onPress: async () => {
							this.init()
						}
						}])

					}
					}
				]
				}
				this.stepperIndex = 4
				if(this.ywdy.hddy.sjywmc == '存量房转移（买卖）'){
					this.stepperIndex = 3
				}
				}else if(this.QianZiZhuangTai.status&&this.QianZiZhuangTai.status==1&&showSign){
				this.stepperIndex = 4
				if(this.ywdy.hddy.sjywmc == '存量房转移（买卖）'){
					this.stepperIndex = 3
				}
				this.btnType.btns = [
					{
					str: `分享电子签名(章)链接`,
					color: '#FF9652',
					fn: async () => {
						let res = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
						this.qzxx = res.signUrlData
						this.showQzlj = false
						this.showQzlj = true
					}
					},
					{
					str: `下一步`,
					color: '#FF9652',
					fn: async () => {
						this.$loading.show()
						let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}),
											this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})])
						if(resArr[0].isExist&&resArr[1].type=='fail'){
							if(resArr[0].signData.isFinish){ 
								await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
								await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
							}
						}
						this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
						if(this.QianZiZhuangTai.status==2){
						this.$loading.hide()
						this.init()
						}else{
						this.$loading.hide()
						this.$confirm(`电子签名(章)未完成，请等待!`, [{
							text: '知道了', onPress: async () => {
							this.init()
							}
						}])
						}
						
					}
					}
				]
				}
			}

			if (this.ywdy.hddy.sjywmc.indexOf('首次登记') != -1&& this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
				this.btnType = {
				tip: `请确认以上信息,如实无误!`,
				btns: [
				    {
						str: `保存`,
						color: '#FF9652',
						fn: async () => {
							if (this.formValidateFn()) {
								await this.$loading.show();
								await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
									await this.$loading.hide();
									await this.$confirm('保存成功!',[{text:'知道了'}]);
								}).catch(async err=>{
									await this.$loading.hide();
									await this.$confirm('保存失败!',[{text:'知道了'}])
								})
							}
							
						}
					},
					{
						str: `提交管理部门审核`,
						color: '#FF9652',
						fn: async () => {
						
							if (this.formValidateFn()) {
							if (this.$bit.deviceType == 'PC' ) {
								await this.$loading.show();
								await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res=>{
									await this.$loading.hide();
									this.qianZiScan = true
									this.signType = 1
									this.grType = { sfyd: '已登', qllb: '所有权', grlb: '出让方' }
								})
							}else{
								await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
									await this.$loading.show();
									//更新輸出
									await updateWdTb(this.ywbh);
									await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
										await this.$loading.hide();
										await this.$confirm(`提交成功!`, [{
										text: '知道了', onPress: async () => {
											await this.$bit.router.replace('/list_history');
										}
										}])
									})
								})
							}
							}
						}
					}
				]
				}
			}
			console.log(this.btnType.btns)
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				let noticeHeight = this.$refs.notice&&this.$refs.notice.$el.scrollHeight?this.$refs.notice.$el.scrollHeight:0;
				this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight+60+noticeHeight}px)`;
				this.loadOnceFn();
			},0)
			this.$loading.hide();
		},
		//表单验证
		formValidateFn(validate){
			if(validate == void 0){validate = false}
			if(validate){
				return validate;
			}else{
				let returnValidate = true;
				let falseTab = null;
				if(this.tabArr.length>0){
					this.tabArr.forEach(val=>{
						if(this.$refs[val]&&this.$refs[val].validate){
							if(!this.$refs[val].validate()){
								falseTab = falseTab?falseTab:val;
								returnValidate = false;
							}
						}
						if(this.$refs[val]&&this.$refs[val][0]&&this.$refs[val][0].validate){
							if(!this.$refs[val][0].validate()){
								falseTab = falseTab?falseTab:val;
								returnValidate = false;
							}
						}
					})
				}
				if(falseTab&&!returnValidate&&!validate){
					this.tab = falseTab;
				}
				console.log('表单验证：',returnValidate)
				return returnValidate;
			}
		},
		//初始化先加载一次
		async loadOnceFn(){
			if(this.tabArr.length>0){
				await this.$loading.show();
				let count = 1;
				this.hiddenLoadFn(true);
				let timer = setInterval(async ()=>{
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count-1]}`;
					if(count==this.tabArr.length){
						this.tab = `${this.tabArr[0]}`;
					}
					if(count>this.tabArr.length+2){
						clearInterval(timer);
						this.hiddenLoadFn(false);
						await this.$loading.hide();
					}
				},150)
			}else{
				this.hiddenLoadFn(false);
			}
		},
		async saveHtcol(){
			try {
				if(this.$refs['tab_htwh_0']){
					this.$refs['tab_htwh_0'][0].saveHtNolog()
				}
			}catch (err){

			}
		},
		//刷新
		async refreshFn(){
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.isLoad = true;
			await this.getDetailDataFn(async ()=>{
				await this.getRightHolderConfirmData(async ()=>{
					await this.getHtFn(async ()=>{
						await this.getZjlbFn(async ()=>{
							this.btnTypeFn();
						})
					})
				})
			})
		}
	}
};
</script>
<style lang="scss" scoped>
.page-detail{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
</style>
