<template>
	<div class="input-container" ref="inputRef">
		<span 
			v-if="versionType.indexOf('连云港')!=-1&&uppercase&&tip" 
			:style="{display:'flex',marginLeft:offsetWidth+'px',color:'#F0AD4E',fontSize:'14px',marginBottom:'-10px',marginTop:'10px',lineHeight:'15px'}"
		>{{tip}}</span>
		<v-textarea
			v-if="autoGrow"
			class="bit-input-com"
			:class="{'bit-required':required,'color-red':colorRed}"
			persistent-hint
			hide-details="auto"
			:rows="rows"
			:rules="rules"
			:auto-grow="autoGrow"
			:readonly="readonly"
			:disabled="disabled"
			:error="error"
			:hint="(versionType.indexOf('连云港')!=-1&&uppercase)?hint:hint||tip"
			:error-messages="errorMessages"
			suffix="万元"
			:prefix="label?label+' ':''"
			:clearable="clearable"
			:uppercase = "uppercase"
			:append-outer-icon = "appendOuterIcon"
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
		></v-textarea>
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
			suffix="万元"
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
		></v-text-field>
	</div>
</template>
<script>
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
			default: '万元'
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
		}
	},
	data() {
		return {
			inputVal: '',
			tip:'',
			offsetWidth:0,
			versionType:window.baseConfig.versionType
		};
	},
	created() {
		this.inputVal = +this.value/10000;
		if(this.value+''=='0'|| this.value+''==='0.0'||this.value+'' ==='0.00'){this.inputVal = '0'}
		if(this.mathRound+''&&+this.mathRound>=0){
			this.inputVal = ((Math.round(this.inputVal*10*(+this.mathRound>0?+this.mathRound:0.1)))/(10*(+this.mathRound>0?+this.mathRound:0.1)))+'';
		}
		if(this.uppercase&&this.inputVal){
			if(this.suffix.indexOf('万元')!=-1){
				this.tip = this.$bit.digitUppercase((+this.inputVal*10000)+'');
			}else{
				this.tip = this.$bit.digitUppercase(this.inputVal+'');
			}
		}
		if(this.uppercasenum&&this.inputVal){
			if(this.suffix.indexOf('万元')!=-1){
				this.tip = this.$bit.numUppercase((+this.inputVal*10000)+'');
			}else{
				this.tip = this.$bit.numUppercase(this.inputVal+'');
			}
		}
	},
	watch: {
		value(nVal, oVal) {
			this.inputVal = +nVal/10000;
			if(nVal+''=='0'){this.inputVal = '0'}
			if(this.mathRound+''&&+this.mathRound>=0){
				this.inputVal = ((Math.round(nVal*10*(+this.mathRound>0?+this.mathRound:0.1)))/(10*(+this.mathRound>0?+this.mathRound:0.1)))+'';
			}
			if(this.uppercase&&this.inputVal){
				if(this.suffix.indexOf('万元')!=-1){
					this.tip = this.$bit.digitUppercase((+this.inputVal*10000)+'');
				}else{
					this.tip = this.$bit.digitUppercase(this.inputVal+'');
				}
			}
			if(this.uppercasenum&&this.inputVal){
				if(this.suffix.indexOf('万元')!=-1){
					this.tip = this.$bit.numUppercase((+this.inputVal*10000)+'');
				}else{
					this.tip = this.$bit.numUppercase(this.inputVal+'');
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
			console.log(`${+this.inputVal * 10000 + ''}`)
			this.$emit('input', `${+this.inputVal * 10000 + ''}`);
		},
		//changeFn
		changeFn(e) {
			this.$emit('change', `${+this.inputVal * 10000 + ''}`);
		},
		//focus
		focusFn(e){
			this.$emit('focus', `${+this.inputVal * 10000 + ''}`);
		},
		//blur
		blurFn(e){
			this.$emit('blur', `${+this.inputVal * 10000 + ''}`);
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
