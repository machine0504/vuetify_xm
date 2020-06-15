<template>
	<div class="page-my-houses pa-3" v-if="!isLoad">
		<!-- 按钮 -->
		<div class="btn-div">
			<v-btn dark color="cyan" to="entry">
				<v-icon dark size="20">mdi-pencil</v-icon>
				<span>手动录入</span>
			</v-btn>
		</div>

		<!-- 房屋列表 -->
		<div class="houses-list-div">
			<v-row>
				<v-col cols="12" sm="12" md="6" lg="4" v-for="(h, index) in housesData" :key="index">
					<v-card>
						<v-card-title class="pa-2">房屋{{ index + 1 }}</v-card-title>
						<v-card-text class="pa-2">
							<bit-input disabled auto-grow label="房屋坐落" :value="h.house[0].zl"></bit-input>
							<bit-input disabled auto-grow label="权利人" :value="returnQlrFn(h.qlr)"></bit-input>
							<bit-input disabled auto-grow label="建筑面积" :value="h.house[0].jzmj+''" suffix="㎡"></bit-input>
						</v-card-text>
						<v-card-actions class="pa-2" style="margin-top: -15px;justify-content: flex-end;"><v-btn large color="primary" @click="goSellerFn(h)">出售此房</v-btn></v-card-actions>
					</v-card>
				</v-col>
			</v-row>
		</div>
	</div>
</template>
<script>
export default {
	name: 'my-houses',
	components: {},
	data() {
		return {
			isLoad: true,
			housesData: []
		};
	},
	mounted() {
		this.getHouseInfoFn();
	},
	methods: {
		//获取房屋信息
		async getHouseInfoFn() {
			// this.$http('/newSearch/searchHouse',{djywzmzsh:'苏(2016)连云港市不动产权第0018690号'}).then(async res=>{
			// 	console.log(res)
			// })
			await this.$loading.show();
			setTimeout(() => {
				this.housesData = [
					{
						c: [
							{
								ywmcxh: null,
								ywbh: null,
								llywmc: '',
								sjywmc: '',
								bzxjl: null,
								zxjl: null,
								zrzh: null,
								ch: '1',
								ysdm: '6001030130',
								zrqsc: null,
								zrzzc: null,
								myc: '2',
								cjzmj: null,
								ctnjzmj: null,
								cytmj: null,
								cgyjzmj: null,
								cftjzmj: null,
								cbqmj: null,
								cg: null,
								sptymj: null,
								sm: ''
							}
						],
						qlr: [
							{
								sjywmc: '',
								hj: '320000',
								llywmc: '',
								gj: '142',
								dlmm: '',
								sfyx: '',
								sshy: '',
								grqch: '营云',
								grxh: '',
								dwxh: '',
								zjhm: '320706199111191535',
								mz: '',
								grlb: '1',
								wxno: '',
								smrz: '',
								zxjl: '',
								dlzh: '',
								bzxjl: '',
								djywzmzsh: '苏(2016)连云港市不动产权第0018648号',
								ywmcxh: '',
								zjlb: '居民身份证'
							},
							{
								sjywmc: '',
								hj: '320000',
								llywmc: '',
								gj: '142',
								dlmm: '',
								sfyx: '',
								sshy: '',
								grqch: '孙海清',
								grxh: '',
								dwxh: '',
								zjhm: '320706199007181521',
								mz: '',
								grlb: '1',
								wxno: '',
								smrz: '',
								zxjl: '',
								dlzh: '',
								bzxjl: '',
								djywzmzsh: '苏(2016)连云港市不动产权第0018648号',
								ywmcxh: '',
								zjlb: '居民身份证'
							}
						],
						zd: [
							{
								ywmcxh: null,
								ywbh: null,
								llywmc: '',
								sjywmc: '',
								bzxjl: null,
								zxjl: null,
								zdxh: null,
								qhxh: 320706,
								zddjdydm: '320706003004GB00441W00000000',
								zddm: '320706003004GB00441',
								zdtzm: 'B',
								ljx: '',
								xqyh: null,
								zl: '海州区海宁西路11号茗馨花园G19号楼',
								dz: '东：2--3 连云港市住房保障和房产管理局',
								xz: '南：3--4 连云港市住房保障和房产管理局',
								nz: '西：4--1 连云港市住房保障和房产管理局',
								bz: '北：1--2 连云港市住房保障和房产管理局',
								mjdw: '1',
								zdmj: 1356.46,
								tdyt: '071',
								tddj: null,
								jzzmj: null,
								rjl: 0.0,
								jzmd: 0.0,
								jzxg: null,
								ysdm: '6001010000',
								tfh: '27.80-91.00',
								zdtyxh: null,
								zdtybm: '',
								zdwjmc: '',
								zdslt: null,
								zdyxt: null,
								shm: null
							}
						],
						house: [
							{
								hh: '202',
								sjywmc: '',
								qsc: '2',
								llywmc: '',
								mjdw: 1,
								ghyt: '住宅',
								isdy: '1',
								mylc: '2',
								dy: '',
								tnjzmj: 78.6,
								hxh: '',
								ywmcxh: '',
								jzmj: 88.81,
								zxh: '1',
								fwlx: '1',
								dxbfjzmj: '0.000',
								zhzhc: '6',
								fbm: '02501072-32',
								chx: '',
								zl: '海州区茗馨花园G19号楼4单元202室',
								qtjzmj: '0.000',
								shm: '',
								ftxs: '0.000000',
								zxjl: '',
								dbsj: '2016-09-28 16:04:02',
								bzxjl: '',
								iscf: '0',
								hdjdydm: '320706003004GB00441F00010018',
								jsh: '',
								zhl: '1',
								jzjg: '混合结构',
								showfwxx: '房权证苏(2016)连云港市不动产权第0018648号，房屋坐落海州区茗馨花园G19号楼4单元202室，2016年09月28登记，建筑面积88.81㎡'
							}
						],
						zh: [
							{
								ywmcxh: null,
								ywbh: null,
								llywmc: '',
								sjywmc: '',
								bzxjl: null,
								zxjl: null,
								zxh: null,
								zdxh: null,
								jzhwzht: null,
								zhdjdydm: '80CEA5222E654B7989CA4983D1D7C2A8',
								zhbm: '80CEA5222E654B7989CA4983D1D7C2A8',
								xmmc: null,
								jzwmc: '1',
								lxh: null,
								lbm: '',
								ljx: '80CEA5222E654B7989CA4983D1D7C2A8',
								xqyh: null,
								lh: '1',
								zl: '海州区海宁西路11号茗馨花园G19号楼4单元202室',
								mjdw: '1',
								jzmj: null,
								zcs: 6,
								dscs: null,
								dxcs: null,
								dsmj: null,
								dxmj: null,
								jzwgd: null,
								dxsd: null,
								qtmj: null,
								jgrq: null,
								jzjg1: null,
								jzjg2: null,
								jzjg3: null,
								jzwjbjg: '',
								ghyt1: '10',
								ghyt2: null,
								ghyt3: null,
								jzwjbyt: null,
								zts: null,
								zzdmj: null,
								zydmj: null,
								ftxs: null,
								gytdmj: null,
								fttdmj: null,
								dytdmj: null,
								ysdm: ' ',
								ztyxh: null,
								ztybm: '',
								zwjmc: '',
								zslt: null,
								zyxt: null,
								jcnd: null,
								shm: null
							}
						]
					},
					{
						c: [
							{
								ywmcxh: null,
								ywbh: null,
								llywmc: '',
								sjywmc: '',
								bzxjl: null,
								zxjl: null,
								zrzh: null,
								ch: '1',
								ysdm: '6001030130',
								zrqsc: null,
								zrzzc: null,
								myc: '2',
								cjzmj: null,
								ctnjzmj: null,
								cytmj: null,
								cgyjzmj: null,
								cftjzmj: null,
								cbqmj: null,
								cg: null,
								sptymj: null,
								sm: ''
							}
						],
						qlr: [
							{
								sjywmc: '',
								hj: '320000',
								llywmc: '',
								gj: '142',
								dlmm: '',
								sfyx: '',
								sshy: '',
								grqch: '营云',
								grxh: '',
								dwxh: '',
								zjhm: '320706199111191535',
								mz: '',
								grlb: '1',
								wxno: '',
								smrz: '',
								zxjl: '',
								dlzh: '',
								bzxjl: '',
								djywzmzsh: '苏(2016)连云港市不动产权第0018648号',
								ywmcxh: '',
								zjlb: '居民身份证'
							},
							{
								sjywmc: '',
								hj: '320000',
								llywmc: '',
								gj: '142',
								dlmm: '',
								sfyx: '',
								sshy: '',
								grqch: '孙海清1',
								grxh: '',
								dwxh: '',
								zjhm: '320706199007181521',
								mz: '',
								grlb: '1',
								wxno: '',
								smrz: '',
								zxjl: '',
								dlzh: '',
								bzxjl: '',
								djywzmzsh: '苏(2016)连云港市不动产权第0018648号',
								ywmcxh: '',
								zjlb: '居民身份证'
							}
						],
						zd: [
							{
								ywmcxh: null,
								ywbh: null,
								llywmc: '',
								sjywmc: '',
								bzxjl: null,
								zxjl: null,
								zdxh: null,
								qhxh: 320706,
								zddjdydm: '320706003004GB00441W00000000',
								zddm: '320706003004GB00441',
								zdtzm: 'B',
								ljx: '',
								xqyh: null,
								zl: '海州区海宁西路11号茗馨花园G19号楼',
								dz: '东：2--3 连云港市住房保障和房产管理局',
								xz: '南：3--4 连云港市住房保障和房产管理局',
								nz: '西：4--1 连云港市住房保障和房产管理局',
								bz: '北：1--2 连云港市住房保障和房产管理局',
								mjdw: '1',
								zdmj: 1356.46,
								tdyt: '071',
								tddj: null,
								jzzmj: null,
								rjl: 0.0,
								jzmd: 0.0,
								jzxg: null,
								ysdm: '6001010000',
								tfh: '27.80-91.00',
								zdtyxh: null,
								zdtybm: '',
								zdwjmc: '',
								zdslt: null,
								zdyxt: null,
								shm: null
							}
						],
						house: [
							{
								hh: '203',
								sjywmc: '',
								qsc: '2',
								llywmc: '',
								mjdw: 1,
								ghyt: '住宅',
								isdy: '1',
								mylc: '2',
								dy: '',
								tnjzmj: 78.6,
								hxh: '',
								ywmcxh: '',
								jzmj: 88.81,
								zxh: '1',
								fwlx: '1',
								dxbfjzmj: '0.000',
								zhzhc: '6',
								fbm: '02501072-32',
								chx: '',
								zl: '海州区茗馨花园G19号楼4单元203室',
								qtjzmj: '0.000',
								shm: '',
								ftxs: '0.000000',
								zxjl: '',
								dbsj: '2016-09-28 16:04:02',
								bzxjl: '',
								iscf: '0',
								hdjdydm: '320706003004GB00441F00010018',
								jsh: '',
								zhl: '1',
								jzjg: '混合结构',
								showfwxx: '房权证苏(2016)连云港市不动产权第0018648号，房屋坐落海州区茗馨花园G19号楼4单元202室，2016年09月28登记，建筑面积88.81㎡'
							}
						],
						zh: [
							{
								ywmcxh: null,
								ywbh: null,
								llywmc: '',
								sjywmc: '',
								bzxjl: null,
								zxjl: null,
								zxh: null,
								zdxh: null,
								jzhwzht: null,
								zhdjdydm: '80CEA5222E654B7989CA4983D1D7C2A8',
								zhbm: '80CEA5222E654B7989CA4983D1D7C2A8',
								xmmc: null,
								jzwmc: '1',
								lxh: null,
								lbm: '',
								ljx: '80CEA5222E654B7989CA4983D1D7C2A8',
								xqyh: null,
								lh: '1',
								zl: '海州区海宁西路11号茗馨花园G19号楼4单元202室',
								mjdw: '1',
								jzmj: null,
								zcs: 6,
								dscs: null,
								dxcs: null,
								dsmj: null,
								dxmj: null,
								jzwgd: null,
								dxsd: null,
								qtmj: null,
								jgrq: null,
								jzjg1: null,
								jzjg2: null,
								jzjg3: null,
								jzwjbjg: '',
								ghyt1: '10',
								ghyt2: null,
								ghyt3: null,
								jzwjbyt: null,
								zts: null,
								zzdmj: null,
								zydmj: null,
								ftxs: null,
								gytdmj: null,
								fttdmj: null,
								dytdmj: null,
								ysdm: ' ',
								ztyxh: null,
								ztybm: '',
								zwjmc: '',
								zslt: null,
								zyxt: null,
								jcnd: null,
								shm: null
							}
						]
					},
					{
						c: [
							{
								ywmcxh: null,
								ywbh: null,
								llywmc: '',
								sjywmc: '',
								bzxjl: null,
								zxjl: null,
								zrzh: null,
								ch: '1',
								ysdm: '6001030130',
								zrqsc: null,
								zrzzc: null,
								myc: '2',
								cjzmj: null,
								ctnjzmj: null,
								cytmj: null,
								cgyjzmj: null,
								cftjzmj: null,
								cbqmj: null,
								cg: null,
								sptymj: null,
								sm: ''
							}
						],
						qlr: [
							{
								sjywmc: '',
								hj: '320000',
								llywmc: '',
								gj: '142',
								dlmm: '',
								sfyx: '',
								sshy: '',
								grqch: '营云',
								grxh: '',
								dwxh: '',
								zjhm: '320706199111191535',
								mz: '',
								grlb: '1',
								wxno: '',
								smrz: '',
								zxjl: '',
								dlzh: '',
								bzxjl: '',
								djywzmzsh: '苏(2016)连云港市不动产权第0018648号',
								ywmcxh: '',
								zjlb: '居民身份证'
							},
							{
								sjywmc: '',
								hj: '320000',
								llywmc: '',
								gj: '142',
								dlmm: '',
								sfyx: '',
								sshy: '',
								grqch: '孙海清2',
								grxh: '',
								dwxh: '',
								zjhm: '320706199007181521',
								mz: '',
								grlb: '1',
								wxno: '',
								smrz: '',
								zxjl: '',
								dlzh: '',
								bzxjl: '',
								djywzmzsh: '苏(2016)连云港市不动产权第0018648号',
								ywmcxh: '',
								zjlb: '居民身份证'
							}
						],
						zd: [
							{
								ywmcxh: null,
								ywbh: null,
								llywmc: '',
								sjywmc: '',
								bzxjl: null,
								zxjl: null,
								zdxh: null,
								qhxh: 320706,
								zddjdydm: '320706003004GB00441W00000000',
								zddm: '320706003004GB00441',
								zdtzm: 'B',
								ljx: '',
								xqyh: null,
								zl: '海州区海宁西路11号茗馨花园G19号楼',
								dz: '东：2--3 连云港市住房保障和房产管理局',
								xz: '南：3--4 连云港市住房保障和房产管理局',
								nz: '西：4--1 连云港市住房保障和房产管理局',
								bz: '北：1--2 连云港市住房保障和房产管理局',
								mjdw: '1',
								zdmj: 1356.46,
								tdyt: '071',
								tddj: null,
								jzzmj: null,
								rjl: 0.0,
								jzmd: 0.0,
								jzxg: null,
								ysdm: '6001010000',
								tfh: '27.80-91.00',
								zdtyxh: null,
								zdtybm: '',
								zdwjmc: '',
								zdslt: null,
								zdyxt: null,
								shm: null
							}
						],
						house: [
							{
								hh: '2033',
								sjywmc: '',
								qsc: '2',
								llywmc: '',
								mjdw: 1,
								ghyt: '住宅',
								isdy: '1',
								mylc: '2',
								dy: '',
								tnjzmj: 78.6,
								hxh: '',
								ywmcxh: '',
								jzmj: 88.81,
								zxh: '1',
								fwlx: '1',
								dxbfjzmj: '0.000',
								zhzhc: '6',
								fbm: '02501072-32',
								chx: '',
								zl: '海州区茗馨花园G19号楼4单元2033室',
								qtjzmj: '0.000',
								shm: '',
								ftxs: '0.000000',
								zxjl: '',
								dbsj: '2016-09-28 16:04:02',
								bzxjl: '',
								iscf: '0',
								hdjdydm: '320706003004GB00441F00010018',
								jsh: '',
								zhl: '1',
								jzjg: '混合结构',
								showfwxx: '房权证苏(2016)连云港市不动产权第0018648号，房屋坐落海州区茗馨花园G19号楼4单元202室，2016年09月28登记，建筑面积88.81㎡'
							}
						],
						zh: [
							{
								ywmcxh: null,
								ywbh: null,
								llywmc: '',
								sjywmc: '',
								bzxjl: null,
								zxjl: null,
								zxh: null,
								zdxh: null,
								jzhwzht: null,
								zhdjdydm: '80CEA5222E654B7989CA4983D1D7C2A8',
								zhbm: '80CEA5222E654B7989CA4983D1D7C2A8',
								xmmc: null,
								jzwmc: '1',
								lxh: null,
								lbm: '',
								ljx: '80CEA5222E654B7989CA4983D1D7C2A8',
								xqyh: null,
								lh: '1',
								zl: '海州区海宁西路11号茗馨花园G19号楼4单元202室',
								mjdw: '1',
								jzmj: null,
								zcs: 6,
								dscs: null,
								dxcs: null,
								dsmj: null,
								dxmj: null,
								jzwgd: null,
								dxsd: null,
								qtmj: null,
								jgrq: null,
								jzjg1: null,
								jzjg2: null,
								jzjg3: null,
								jzwjbjg: '',
								ghyt1: '10',
								ghyt2: null,
								ghyt3: null,
								jzwjbyt: null,
								zts: null,
								zzdmj: null,
								zydmj: null,
								ftxs: null,
								gytdmj: null,
								fttdmj: null,
								dytdmj: null,
								ysdm: ' ',
								ztyxh: null,
								ztybm: '',
								zwjmc: '',
								zslt: null,
								zyxt: null,
								jcnd: null,
								shm: null
							}
						]
					}
				];

				this.isLoad = false;
				this.$loading.hide();
			}, 1000);
		},
		//返回权利人
		returnQlrFn(qlr){
			let qlrStr = '';
			qlr.forEach((val,index)=>{
				qlrStr += (index>0?', ':'') + val.grqch
			});
			return qlrStr;
		},
		//出售房屋
		goSellerFn(h){
			this.$router.push({path:'seller',query:this.$bit.retrunRouterParamId(h)})
		}
	}
};
</script>
<style scoped lang="scss">
.btn-div {
	margin-bottom: 5px;
	display: flex;
	justify-content: flex-end;
	align-items: center;
}
.dialog-entry-container {
	background-color: rgba(0, 0, 0, 0.33);
	width: 100%;
	height: 100%;
	padding: 76px 12px;
	border-radius: 4px;
	overflow: hidden;
	.dialog-entry-div {
		width: 100%;
		height: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
</style>
