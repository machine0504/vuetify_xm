<template>
	<div class="input-container">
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
			:hint="hint||tip"
			:error-messages="errorMessages"
			:suffix="suffix"
			:prefix="label+' '"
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
			:hint="hint||tip"
			:error-messages="errorMessages"
			:suffix="suffix"
			:prefix="label+' '"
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
		}
	},
	data() {
		return {
			inputVal: '',
			tip:'',
		};
	},
	created() {
		this.inputVal = this.date?(this.value?this.value+'':'').split(' ')[0]:this.value;
		if(this.uppercase&&this.inputVal){
			this.tip = this.$bit.digitUppercase(this.inputVal)
		}
		if(this.uppercasenum&&this.inputVal){
			this.tip = this.$bit.numUppercase(this.inputVal)
		}
	},
	watch: {
		value(nVal, oVal) {
			this.inputVal = this.date?(nVal?nVal+'':'').split(' ')[0]:nVal;
			this.$emit('input', this.inputVal);
			if(this.uppercase){
				this.tip = this.$bit.digitUppercase(this.inputVal)
			}
			if(this.uppercasenum){
				this.tip = this.$bit.numUppercase(this.inputVal)
			}
		}
	},
	methods: {
		//inputFn
		inputFn(e) {
			this.$emit('input', this.inputVal);
		},
		//changeFn
		changeFn(e) {
			this.$emit('change', this.inputVal);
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
