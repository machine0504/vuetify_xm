<template>
	<div class="page-detail" ref="pageDetail">
		<v-tabs
			ref="bitTabs"
			class="bit-tabs"
			dark
			center-active
			:centered="false"
			:grow="false"
			:prev-icon="undefined"
			:next-icon="undefined"
		  >

			
			<!-- 业务 -->
			<template>
				<template>
					<template>
						<v-tab :href="`#tab_yw_0`" :key="'index_yw0'">
							<span>业务</span>
							<!-- <span class="bit-hidden">{{initTabFn(`tab_yw_0`)}}</span> -->
						</v-tab>
						<v-tab-item :value="`tab_yw_0`" :key="'index_yw0'">
							<yw></yw>
						</v-tab-item>
					</template>
				</template>
			</template>
            <!-- 单位和个人 -->
			<template>
				<template>
					<template>
						<v-tab :href="`#tab_dw_0`" :key="'index_dw0'">
							<span>单位和个人</span>
							<!-- <span class="bit-hidden">{{initTabFn(`tab_dw_0`)}}</span> -->
						</v-tab>
						<v-tab-item :value="`tab_dw_0`" :key="'index_dw0'">
							<dwgr></dwgr>
						</v-tab-item>
					</template>
				</template>
			</template>
			<!-- 项目 -->
			<template>
				<template>
					<template>
						<v-tab :href="`#tab_xm_0`" :key="'index_xm0'">
							<span>项目</span>
							<!-- <span class="bit-hidden">{{initTabFn(`tab_xm_0`)}}</span> -->
						</v-tab>
						<v-tab-item :value="`tab_xm_0`" :key="'index_xm0'">
							<xm></xm>
						</v-tab-item>
					</template>
				</template>
			</template>
            <!-- 附件 -->
			<template>
				<template>
					<template>
						<v-tab :href="`#tab_fj_0`" :key="'index_fj0'">
							<span>附件</span>
							<!-- <span class="bit-hidden">{{initTabFn(`tab_fj_0`)}}</span> -->
						</v-tab>
						<v-tab-item :value="`tab_fj_0`" :key="'index_fj0'">
							<fj></fj>
						</v-tab-item>
					</template>
				</template>
			</template>
		

		</v-tabs>
	</div>
</template>
<script>
import yw from '@/components/zjjg/yw.vue';
import dwgr from '@/components/zjjg/dwgr.vue';
import xm from '@/components/zjjg/xm.vue';
import fj from '@/components/zjjg/fj.vue';
export default {
    data(){
        return{
            // tabArr: [],
        }
    },
    components:{
        yw,dwgr,xm,fj
    },
    methods:{
        // //初始化tab
		// initTabFn(refTab){
		// 	if(this.tabArr.indexOf(refTab)==-1){
		// 		this.tabArr.push(refTab);
		// 	}
		// 	return '';
		// },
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
