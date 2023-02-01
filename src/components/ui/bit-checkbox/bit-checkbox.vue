<template>
	<div class="checkbox-container">
		<template v-if="items.length>0">
			<label class="checkbox-label" v-for="(item,index) in items" :key="index" @click="clickFn(item)">
				<!-- 单选 -->
				<template v-if="radio">
					<template v-if="selectVal===item[itemValue]">
						<v-icon :style="{'color':item.color?item.color:'#1976d2'}">mdi-checkbox-marked</v-icon>
						<span class="checkbox-span" :style="{'color':item.color?item.color:'','width':width?(width+'px'):''}">{{item[itemText]}}</span>
					</template>
					<template v-else>
						<v-icon>mdi-checkbox-blank-outline</v-icon>
						<span class="checkbox-span" :style="{'color':item.color?item.color:'','width':width?(width+'px'):''}">{{item[itemText]}}</span>
					</template>
				</template>
				<!-- 多选 -->
				<template v-else>
					<template v-if="selectVal.indexOf(item[itemValue])!=-1">
						<v-icon :style="{'color':item.color?item.color:'#1976d2'}">mdi-checkbox-marked</v-icon>
						<span class="checkbox-span" :style="{'color':item.color?item.color:'','width':width?(width+'px'):''}">{{item[itemText]}}</span>
					</template>
					<template v-else>
						<v-icon>mdi-checkbox-blank-outline</v-icon>
						<span class="checkbox-span" :style="{'color':item.color?item.color:'','width':width?(width+'px'):''}">{{item[itemText]}}</span>
					</template>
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
		width:{
			type: String,
			default: ''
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
			default:null
		},
		radio:{
			type:Boolean,
			default:false
		},
		nullAble:{
			type:Boolean,
			default:true
		},
		disabled:{
			type:Boolean,
			default:false
		}
	},
	data() {
		return {
			selectVal:'',
			selectArr:[],
		};
	},
	created() {
		if(this.radio){
			this.selectVal = this.value?this.value:'';
		}else{
			this.selectVal = this.value?this.value:[];
		}
	},
	watch:{
		value(nVal,oVal){
			if(this.radio){
				this.selectVal = nVal?nVal:'';
			}else{
				this.selectVal = nVal?nVal:[];
			}
		}
	},
	methods: {
		clickFn(item){
			if(!this.disabled){
				if(this.radio){
					if(item[this.itemValue]!==this.selectVal){
						this.selectVal = item[this.itemValue];
						this.$emit('input',this.selectVal);
						this.$emit('change',this.selectVal);
					}else{
						if(this.nullAble){
							this.selectVal = [];
							this.$emit('input',this.selectVal);
							this.$emit('change',this.selectVal);
						}
					}
				}else{
					if(this.selectVal.indexOf(item[this.itemValue])==-1){
						this.selectVal.push(item[this.itemValue]);
					}else{
						this.selectVal.splice(this.selectVal.indexOf(item[this.itemValue]),1);
					}
					this.$emit('input',this.selectVal);
					this.$emit('change',this.selectVal);
				}	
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
		margin-left: 5px;
		cursor: pointer;
		user-select:none;
		.v-icon{
			font-size: 27px;
		}
		.checkbox-span{
			font-size: 15px;
			display: inline-block;
			padding-bottom: 1px;
			box-sizing: border-box;
			padding-left: 1px;
			line-height: 15px;
		}
	}
</style>
