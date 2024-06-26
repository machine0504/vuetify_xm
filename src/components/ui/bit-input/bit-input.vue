<template>
	<div class="input-container" ref="inputRef">
		<span 
			v-if="versionType.indexOf('连云港')!=-1&&uppercase&&tip" 
			:style="{display:'flex',marginLeft:offsetWidth+'px',color:'#F0AD4E',fontSize:'14px',marginBottom:'-10px',marginTop:'10px',lineHeight:'15px'}"
		>{{tip}}</span>
		<v-textarea
			ref="bitTextarea" 
			v-if="autoGrow"
			class="bit-input-com"
			:class="{'bit-required':required,'color-red':colorRed}"
			persistent-hint
			hide-details="auto"
			:rows="rows"
			:rules="rules"
			auto-grow
			:readonly="readonly"
			:disabled="disabled"
			:error="error"
			:hint="(versionType.indexOf('连云港')!=-1&&uppercase)?hint:hint||tip"
			:error-messages="errorMessages"
			:suffix="suffixStr"
			:prefix="label?label+' ':''"
			:clearable="clearable"
			:uppercase = "uppercase"
			:append-outer-icon = "appendOuterIcon"
			:append-icon="appendIcon"
			v-model="inputVal"
			:spellcheck="false"
			:placeholder="!disabled?(placeholder?placeholder:'请输入'+label):''"
			@input="inputFn"
			@change="changeFn"
			@click:append="$emit('click:append',$event)"
			@click:append-outer = "$emit('click:append-outer',$event)"
			@focus="focusFn"
			@blur="blurFn"
			:counter="counter"
			:maxlength="maxlength"
			:type="type"
			:data-cy="label=='业务编号'?'cy_ywbh':'ywbh'"
			:loading='loading'
		>
			<template slot="append">
				<slot name="bitappend"></slot>	
			</template>
				
		</v-textarea>
		<v-text-field
			v-if="!autoGrow"
			class="bit-input-com"
			:class="{'bit-required':required,'color-red':colorRed}"
			persistent-hint
			hide-details="auto"
			:rules="rules"
			:readonly="readonly"
			:disabled="disabled"
			:error="error"
			:hint="(versionType.indexOf('连云港')!=-1&&uppercase)?hint:hint||tip"
			:error-messages="errorMessages"
			:suffix="suffix"
			:prefix="label?label+' ':''"
			:clearable="clearable"
			:append-icon="appendIcon"
			:uppercase = "uppercase"
			:append-outer-icon = "appendOuterIcon"
			v-model="inputVal"
			:spellcheck="false"
			:placeholder="!disabled?(placeholder?placeholder:'请输入'+label):''"
			@input="inputFn"
			@change="changeFn"
			@click:append="$emit('click:append',$event)"
			@click:append-outer = "$emit('click:append-outer',$event)"
			:counter="counter"
			:maxlength="maxlength"
			:type="type"
			:data-cy="label=='业务编号'?'cy_ywbh':'ywbh'"
			:messages="message"
		>
		<template slot="append">
			<slot name="bitappend"></slot>	
		</template>
		</v-text-field>
	</div>
</template>
<script>
import Decimal from 'decimal.js';
export default {
	name: 'bitInput',
	props: {
		rules: {
			type: Array,
			default: function() {
				return [];
			}
		},
		autoGrow: {
			type: Boolean,
			default: false
		},
		label: {
			type: String,
			default: ''
		},
		value: {
			default: ''
		},
		placeholder: {
			type: String,
			default: ''
		},
		readonly: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		error: {
			type: Boolean,
			default: false
		},
		hint: {
			type: String,
			default: ''
		},
		errorMessages: {
			type: String,
			default: ''
		},
		suffix: {
			type: String,
			default: ''
		},
		rows: {
			default: 1
		},
		clearable: {
			type: Boolean,
			default: false
		},
		appendIcon: {
			type: String,
			default: ''
		},
		counter: {
			type: [Boolean, Number, String],
			default: undefined
		},
		maxlength: {
			type: [String, Number],
			default: undefined
		},
		type:{
			type: String,
			default: 'text'
		},
		date: {
			type: Boolean,
			default: false
		},
		required: {
			type: Boolean,
			default: false
		},
		uppercase: {
			type: Boolean,
			default: false
		},
		// 数字转大写
		uppercasenum: {
			type: Boolean,
			default: false
		},
		colorRed: {
			type: Boolean,
			default: false
		},
		appendOuterIcon:{
			type: String
		},
		mathRound:{
			type: String,
			default:''
		},
		message:{
			type: String,
			default:''
		},
		loading:{
			type: Boolean,
			default: false
		},
		
	},
	data() {
		return {
			inputVal: '',
			tip:'',
			offsetWidth:0,
			versionType:window.baseConfig.versionType,
			autoGrowShow:false,
			suffixStr:''
		};
	},
	created() {
		//默认给面积加上单位
		if(!this.suffix){
			if(this.label&&this.label.endsWith('面积')){
				this.suffixStr = '㎡';
			}else{
				this.suffixStr = this.suffix;
			}
		}else{
			this.suffixStr = this.suffix;
		}
		this.inputVal = this.date?(this.value?this.value+'':'').split(' ')[0]:this.value;
		if(this.value+''=='0'|| this.value+''==='0.0'||this.value+'' ==='0.00'){this.inputVal = '0'}
		if(this.mathRound+''&&+this.mathRound>=0){
			this.inputVal = ((Math.round(this.inputVal*10*(+this.mathRound>0?+this.mathRound:0.1)))/(10*(+this.mathRound>0?+this.mathRound:0.1)))+'';
		}
		if(this.uppercase){
			if(this.inputVal){
				if(this.suffix.indexOf('万元')!=-1){
					this.tip = this.$bit.digitUppercase(new Decimal(this.inputVal).mul(new Decimal(10000)).toNumber()+'');
				}else{
					this.tip = this.$bit.digitUppercase(this.inputVal+'');
				}
			}else{
				this.tip = '';
			}	
		}
		if(this.uppercasenum){
			if(this.inputVal){
				if(this.suffix.indexOf('万元')!=-1){
					this.tip = this.$bit.digitUppercase(new Decimal(this.inputVal).mul(new Decimal(10000)).toNumber()+'');
				}else{
					this.tip = this.$bit.numUppercase(this.inputVal+'');
				}
			}else{
				this.tip = '';
			}
		}
	},
	watch: {
		value(nVal, oVal) {
			this.inputVal = this.date?(nVal?nVal+'':'').split(' ')[0]:nVal;
			if(nVal+''=='0'){this.inputVal = '0'}
			if(this.mathRound+''&&+this.mathRound>=0){
				this.inputVal = ((Math.round(nVal*10*(+this.mathRound>0?+this.mathRound:0.1)))/(10*(+this.mathRound>0?+this.mathRound:0.1)))+'';
			}
			if(this.uppercase){
				if(this.inputVal){
					if(this.suffix.indexOf('万元')!=-1){
						this.tip = this.$bit.digitUppercase(new Decimal(this.inputVal).mul(new Decimal(10000)).toNumber()+'');
					}else{
						this.tip = this.$bit.digitUppercase(this.inputVal+'');
					}
				}else{
					this.tip = '';
				}
				
			}
			if(this.uppercasenum){
				if(this.inputVal){
					if(this.suffix.indexOf('万元')!=-1){
						this.tip = this.$bit.digitUppercase(new Decimal(this.inputVal).mul(new Decimal(10000)).toNumber()+'');
					}else{
						this.tip = this.$bit.numUppercase(this.inputVal+'');
					}
				}else{
					this.tip = '';
				}
				
			}
		}
	},
	mounted() {
		this.offsetWidth = this.$refs.inputRef.querySelector('.v-text-field__prefix')&&this.$refs.inputRef.querySelector('.v-text-field__prefix').offsetWidth?+this.$refs.inputRef.querySelector('.v-text-field__prefix').offsetWidth:0;
	},
	methods: {
		//inputFn
		inputFn(e) {
			this.$emit('input', e);
		},
		//changeFn
		changeFn(e) {
			this.$emit('change', e);
		},
		//focus
		focusFn(e){
			this.$emit('focus', e);
		},
		//blur
		blurFn(e){
			this.$emit('blur', e);
		}
	}
};
</script>
<style lang="scss" scoped>
.input-container {
	position: relative;
	padding: 0;
	margin-bottom: 2px;
}
</style>
