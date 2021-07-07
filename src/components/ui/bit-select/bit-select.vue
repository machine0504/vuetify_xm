<template>
	<div class="select-container">
		<v-select
			class="bit-select-com"
			:class="{'bit-required':required}"
			persistent-hint
			hide-details="auto"
			:rules="rules"
      :clearable="clearable"
			:no-data-text="noDataText"
			:readonly="readonly"
			:disabled="disabled"
			:error="error"
			:hint="hint"
			:error-messages="errorMessages"
			:prefix="label?label+' ':''"
			v-model="selectVal"
			:placeholder="!disabled?(placeholder?placeholder:'请选择'+label):''"
			:items="items"
			:item-text="itemText"
			:item-value="itemValue"
			@change="changeFn"
			@click="clickFn"
		></v-select>
	</div>
</template>
<script>
export default {
	props:{
		rules: {
			type: Array,
			default: function() {
				return [];
			}
		},
        clearable:{
		    type: Boolean,
            default: false,
        },
		label:{
			type: String,
			default: ''
		},
		value:{
			default: ''
		},
		items:{
			type: Array,
			default: function() {
			  return []
			}
		},
		placeholder:{
			type: String,
			default: ''
		},
		readonly:{
			type: Boolean,
			default: false
		},
		disabled:{
			type: Boolean,
			default: false
		},
		error:{
			type: Boolean,
			default: false
		},
		errorMessages:{
			type: String,
			default: ''
		},
		hint:{
			type: String,
			default: ''
		},
		noDataText:{
			type: String,
			default: '暂无选项数据'
		},
		itemText:{
			type: String,
			default: 'text'
		},
		itemValue:{
			type: String,
			default: 'value'
		},
		required: {
			type: Boolean,
			default: false
		},
		noDefault:{
			type: Boolean,
			default: false
		}
	},
	data() {
		return {
			selectVal:''
		};
	},
	created() {
		if(this.items.length>0){
			//items key转换成string
			this.items.forEach(val=>{
				if(typeof val[this.itemValue] == 'number'){
					val[this.itemValue] = val[this.itemValue]+'';
				}
				if(typeof val[this.itemKey] == 'number'){
					val[this.itemKey] = val[this.itemKey]+'';
				}
			})
			
			//默认选中第一
			if(this.value!=''&&this.value){
				this.selectVal = this.value+'';
				this.$emit('input',this.selectVal);
				this.$emit('change',this.selectVal);
			}else if(this.items.length>0&&!this.noDefault){
				this.selectVal = this.items[0][this.itemValue]+'';
				this.$emit('input',this.selectVal);
				this.$emit('change',this.selectVal);
			}else{
				this.selectVal = '';
			}
			
		}else{
			this.selectVal = '';
		}
		
	},
	watch:{
		value(nVal,oVal){
			if(nVal!=''&&nVal){
				this.selectVal = nVal+'';
				this.$emit('input',this.selectVal);
				this.$emit('change',this.selectVal);
			}else{
				this.selectVal ='';
				this.$emit('input',this.selectVal);
				this.$emit('change',this.selectVal);
			}
		},
		items(nVal,oVal){
			if(nVal){
				this.items = nVal;
				this.items.forEach(val=>{
					if(typeof val[this.itemValue] == 'number'){
						val[this.itemValue] = val[this.itemValue]+'';
					}
					if(typeof val[this.itemKey] == 'number'){
						val[this.itemKey] = val[this.itemKey]+'';
					}
				})
				//默认选中第一
				if(this.value!=''&&this.value){
					this.selectVal = this.value+'';
					this.$emit('input',this.selectVal);
					this.$emit('change',this.selectVal);
				}else if(this.items.length>0&&!this.noDefault){
					this.selectVal = this.items[0][this.itemValue]+'';
					this.$emit('input',this.selectVal);
					this.$emit('change',this.selectVal);
				}else{
					this.selectVal = '';
				}
			}else{
				this.selectVal = '';
			}
		}
	},
	methods: {
		//changeFn
		changeFn(e){
			this.selectVal= e;
			this.$emit('input',this.selectVal);
			this.$emit('change',this.selectVal);
		},
		async clickFn(){
			await document.activeElement.blur();
		}
	}
};
</script>
<style lang="scss" scoped>
	.select-container{
		position: relative;
		padding: 0;
		margin-bottom: 2px;
	}
</style>
