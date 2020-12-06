<template>
	<div class="page-detail pa-4" v-if="!isLoad">
		123
	</div>
</template>
<script>
import hd2 from '@/components/modules/hd2.vue';
import ydGr2 from '@/components/modules/yd-gr.vue';
import jdGr2 from '@/components/modules/jd-gr.vue';
import ydF2 from '@/components/modules/yd-f.vue';
import jdF2 from '@/components/modules/jd-f.vue';
import ydQl2 from '@/components/modules/yd-ql.vue';
import jdQl2 from '@/components/modules/jd-ql.vue';
import { updateContractContent } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
export default {
	inject: ['refreshCurrentPageFn'],
	components: {  },
	data() {
		return {
			updateContractContent,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad: true,
		};
	},
	async activated(to,form,next) {
		next();
	},
	methods: {
		//初始化
		async init() {
			
		}
		
	}
};
</script>
<style lang="scss" scoped>

</style>
