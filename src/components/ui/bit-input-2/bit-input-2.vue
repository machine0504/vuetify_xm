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
			:placeholder="!disabled?(placeholder?placeholder:'请输入'+label):''"
			@input="inputFn"
			@change="changeFn"
			@click:append="$emit('click:append',$event)"
			@click:append-outer = "$emit('click:append-outer',$event)"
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
	name: 'bitInput2',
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
		if(this.value+''==0){
			this.inputVal = '0';
		}else{
			this.inputVal = this.date?(this.value?this.value+'':'').split(' ')[0]:(this.value?(+this.value/10000):'');
		}
		if(this.uppercase&&this.inputVal){
			this.tip = this.$bit.digitUppercase(`${+this.inputVal*10000}`)
		}
		if(this.uppercasenum&&this.inputVal){
			this.tip = this.$bit.numUppercase(`${+this.inputVal*10000}`)
		}
	},
	watch: {
		value(nVal, oVal) {
			if(nVal+''==0){
				this.inputVal = '0';
			}else{
				this.inputVal = this.date?(nVal?nVal+'':'').split(' ')[0]:(nVal?+nVal/10000:'');
			}
			this.$emit('input', this.inputVal+'');
			if(this.uppercase){
				this.tip = this.$bit.digitUppercase(`${+this.inputVal*10000}`)
			}
			if(this.uppercasenum){
				this.tip = this.$bit.numUppercase(`${+this.inputVal*10000}`)
			}
		}
	},
	mounted() {
		this.offsetWidth = this.$refs.inputRef.querySelector('.v-text-field__prefix')&&this.$refs.inputRef.querySelector('.v-text-field__prefix').offsetWidth?+this.$refs.inputRef.querySelector('.v-text-field__prefix').offsetWidth:0;
	},
	methods: {
		//inputFn
		inputFn(e) {
			if(this.inputVal+''==0){
				this.inputVal = '0';
			}
			console.log(this.inputVal+''==0)
			this.$emit('input', `${this.inputVal?+this.inputVal*10000+'':this.inputVal+''}`);
		},
		//changeFn
		changeFn(e) {
			if(this.inputVal+''==0){
				this.inputVal = '0';
			}
			console.log(this.inputVal)
			this.$emit('change', `${this.inputVal?+this.inputVal*10000+'':this.inputVal+''}`);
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
