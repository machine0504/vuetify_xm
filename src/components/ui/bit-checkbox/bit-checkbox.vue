<template>
	<div class="checkbox-container">
		<template v-if="items.length>0">
			<label class="checkbox-label" v-for="(item,index) in items" :key="index" @click="clickFn(item)">
				<template v-if="selectVal===item[itemValue]">
					<v-icon :style="{'color':item.color?item.color:''}">mdi-checkbox-marked</v-icon>
					<span class="checkbox-span" :style="{'color':item.color?item.color:''}">{{item[itemText]}}</span>
				</template>
				<template v-else>
					<v-icon>mdi-checkbox-blank-outline</v-icon>
					<span class="checkbox-span" :style="{'color':item.color?item.color:''}">{{item[itemText]}}</span>
				</template>
			</label>
		</template>
		<template v-else>
			
		</template>
	</div>
</template>
<script>
export default {
	props:{
		items:{
			type: Array,
			default: function() {
			  return []
			}
		},
		itemText:{
			type: String,
			default: 'text'
		},
		itemValue:{
			type: String,
			default: 'value'
		},
		value:{
			default: ''
		}
	},
	data() {
		return {
			selectVal:''
		};
	},
	created() {
		this.selectVal = this.value;
	},
	watch:{},
	methods: {
		clickFn(item){
			if(item[this.itemValue]!==this.selectVal){
				this.selectVal = item[this.itemValue];
				this.$emit('input',this.selectVal);
				this.$emit('change',this.selectVal);
			}
		}
	}
};
</script>
<style lang="scss" scoped>
	.checkbox-container{
		display: flex;
		justify-content: center;
		align-items: center;
	}
	.checkbox-label{
		display: flex;
		justify-content: center;
		align-items: center;
		margin-left: 8px;
		cursor: pointer;
		.v-icon{
			font-size: 28px;
		}
		.checkbox-span{
			font-size: 17px;
			display: inline-block;
			padding-bottom: 3px;
			box-sizing: border-box;
			padding-left: 1px;
		}
	}
</style>
