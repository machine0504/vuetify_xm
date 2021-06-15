<template>
	
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import {nameExit} from '@/pages/apply/name';
export default {
	components: {},
	data() {
		return {
			nameExit,
			formRules,
			versionType:window.baseConfig.versionType,
			grInfo:JSON.parse(localStorage.getItem('_userinfo')),
			ywbh:'',
			ywxh:''
		};
	},
	async mounted() {
		
	},
	async created() {
		
	},
	methods: {}
</script>
<style lang="scss" scoped>
	
</style>
