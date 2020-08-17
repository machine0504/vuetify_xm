<template>
	<div>
		<div v-for="(item,index) in personData" :key="index">
			<span> 个人序号:{{item.grxh}} </span>
			<span> 姓名:{{item.grqch}} </span>
			<span> 身份证号:{{item.zjhm}}</span>
		</div>
	</div>
</template>
<script>
export default {
	data(){
	    return{
			personData:[{
				"grxh":1,
				"grqch":"张三",
				"zjhm":"2371264781241909"
			},{
				"grxh":2,
				"grqch":"李四",
				"zjhm":"1238218312131321"
			},{
				"grxh":3,
				"grqch":"王五",
				"zjhm":"12837128312831231"
			}]
	    }
	},
    created() {

    },
	async mounted() {

	},
	methods:{

	}
	
}
</script>
<style lang="scss">

</style>
