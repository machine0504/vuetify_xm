<template>
	<div class="input-container">
		<v-textarea v-if="autoGrow"
			class="bit-input-com"
			outlined persistent-hint
			hide-details="auto"
			rows="1"
			:auto-grow="autoGrow"
			:readonly="readonly"
			:disabled="disabled"
			:error="error"
			:hint="hint"
			:error-messages="errorMessages"
			:suffix="suffix"
			:label="label"
			v-model="inputVal"
			:placeholder="placeholder"
			@input="inputFn"
			@change="changeFn"
		></v-textarea>
		<v-text-field v-if="!autoGrow"
			class="bit-input-com"
			outlined persistent-hint
			hide-details="auto"
			:readonly="readonly"
			:disabled="disabled"
			:error="error"
			:hint="hint"
			:error-messages="errorMessages"
			:suffix="suffix"
			:label="label"
			v-model="inputVal"
			:placeholder="placeholder"
			@input="inputFn"
			@change="changeFn"
		></v-text-field>
	</div>
</template>
<script>
export default {
	props: {
		autoGrow: {
			type: Boolean,
			default: false
		},
		label:{
			type: String,
			default: ''
		},
		value:{
			type: String,
			default: ''
		},
		placeholder:{
			type: String,
			default: '请输入'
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
		hint:{
			type: String,
			default: ''
		},
		errorMessages:{
			type: String,
			default: ''
		},
		suffix:{
			type: String,
			default: ''
		}
	},
	data() {
		return {
			inputVal:''
		};
	},
	created() {
		this.inputVal = this.value;
	},
	methods: {
		//inputFn
		inputFn(e){
			this.$emit('input',e);
		},
		//changeFn
		changeFn(e){
			this.$emit('change',e);
		}
	}
};
</script>
<style lang="scss" scoped>
.input-container {
	position: relative;
	padding: 0;
	margin-top: 5px;
	margin-bottom: 12px;
}
</style>
