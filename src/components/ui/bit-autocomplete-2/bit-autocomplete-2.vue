<template>
	<div class="autocomplete-container">
		<v-menu ref="autocompleteMenu" v-model="autocompleteMenu" :open-on-click="false" :close-on-click="false" offset-y allow-overflow :max-height="280" bottom>
			<template v-slot:activator="{ on, attrs }">
				<v-textarea
					class="bit-input-com"
					:class="{'bit-required':required}"
					persistent-hint
					hide-details="auto"
					:rows="rows"
					:rules="rules"
					auto-grow
					:readonly="readonly"
					:disabled="disabled"
					:error="error"
					:hint="hint"
					:error-messages="errorMessages"
					:prefix="label?label+' ':''"
					:clearable="clearable"
					:append-outer-icon = "appendOuterIcon"
					v-model="inputVal"
					v-bind="attrs"
					v-on="{ ...on, keydown: stopDefaultHandler(on.keydown), click: stopDefaultHandler(on.click) }"
					:placeholder="!disabled?(placeholder?placeholder:'请输入/选择'+label):''"
					@input="inputFn"
					@change="changeFn"
					@focusin="inputFocusin"
					@blur="textAreaBlur"
					@click:append="$emit('click:append',$event)"
					@click:append-outer = "$emit('click:append-outer',$event)"
				></v-textarea>
			</template>
			<v-list>
				<v-list-item>
					<v-list-item-title>1111</v-list-item-title>
				</v-list-item>
				<v-list-item>
					<v-list-item-title>2222</v-list-item-title>
				</v-list-item>
				<v-list-item>
					<v-list-item-title>333</v-list-item-title>
				</v-list-item>
				<v-list-item>
					<v-list-item-title>4444</v-list-item-title>
				</v-list-item>
				<v-list-item>
					<v-list-item-title>5555</v-list-item-title>
				</v-list-item>
				<v-list-item>
					<v-list-item-title>666</v-list-item-title>
				</v-list-item>
				<v-list-item>
					<v-list-item-title>77</v-list-item-title>
				</v-list-item>
				<v-list-item>
					<v-list-item-title>8888888888888888888888888888888888adada</v-list-item-title>
				</v-list-item>
				
			</v-list>
		</v-menu>
	</div>
</template>
<script>
export default {
	name: 'bit-autocomplete-2',
	props: {
		rules: {
			type: Array,
			default: function() {
				return [];
			}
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
		required: {
			type: Boolean,
			default: false
		},
		appendOuterIcon:{
			type: String
		}
	},
	data() {
		return {
			autocompleteMenu:false,
			inputVal:''
		};
	},
	computed: {},
	watch: {
		
	},
	methods: {
		inputFocusin(){
			this.autocompleteMenu = true;
		},
		textAreaBlur(){
			this.autocompleteMenu = false;
		},
		stopDefaultHandler(e){
			return () => {};
		},
		inputFn(){
			
		},
		changeFn(){
			
		}
	}
};
</script>
<style lang="scss" scoped>
.autocomplete-container {
	position: relative;
	padding: 0;
	margin-bottom: 2px;
}
</style>
