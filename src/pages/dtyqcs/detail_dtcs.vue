<template>
	<div class="page-detail" ref="pageDetail" v-if="!isLoad">
		<!-- 滚动提示 -->
		<!-- <template v-if="ywdy.hddy.hdwzh=='首活动'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1">
			<notice ref="notice" text="温馨提示：提交管理部门受理后，请购房人再交款。"></notice>
			<div style="width:0;height: 21px;"></div>
		</template> -->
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
		  >
				<template v-for="(tab, index) in tabArr">
					<template v-if="tab.yqbt == '业务'">
						<v-tab :href="`#tab_yw_${index}`" :key="'index_yw' + index">
							<span>{{tab.yqbt}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_yw_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_yw_${index}`" :key="'index_yw' + index">
							<hd2 notitle :ref="`tab_yw_${index}`" :dtzd="tab.ziduanList"  :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></hd2>
						</v-tab-item>
					</template>
				</template>
		</v-tabs>
		
	</div>
</template>
<script>
import hd2 from './hd2.vue';
export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { hd2 },
	data() {
		return {
			tabArr:[],
			tab:'',
			isLoad:false,
			ywdy:{},
			ywbh:123456,
			confirmData:{},
			modulesData:{}
		};
	},
	async activated() {
		await this.$api.getDtyq({'ymly':'cs'}).then(res=>{
      console.log(JSON.parse(res))
			this.tabArr = JSON.parse(res)['yqList']
			console.log(this.tabArr)
    })	
	},
	async beforeRouteLeave(to, from, next) {
		this.hiddenLoadFn(false);
		next();
	},
	methods: {
	//初始化tab
		initTabFn(refTab){
			if(this.tabArr.indexOf(refTab)==-1){
				this.tabArr.push(refTab);
			}
			return '';
		},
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
