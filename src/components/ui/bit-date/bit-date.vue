<template>
	<div class="input-container date-container">
		<v-menu bottom min-width="initial !important" max-width="100%" origin="center center" transition="scale-transition" v-model="menu" :close-on-content-click="false">
			<template v-slot:activator="{ on, attrs }">
				<v-text-field
					class="bit-input-com bit-date-com"
					:class="{'bit-required':required}"
					persistent-hint
					hide-details="auto"
					:rules="disabled?[]:rules"
					:dark="dark"
					:dense="dense"
					readonly
					append-icon="mdi-calendar-month"
					:disabled="disabled"
					:error="error"
					:hint="hint"
					:error-messages="errorMessages"
					:prefix="label+' '"
					:clearable="clearable"
					v-model="inputVal"
					v-bind="attrs"
					v-on="on"
					:placeholder="!disabled?(placeholder?placeholder:'请选择'+label):''"
					@click:append="menu = true"
					@input="inputFn"
					@change="changeFn"
				></v-text-field>
			</template>
			<v-date-picker
				class="bit-date-picker"
				v-model="inputVal"
				:first-day-of-week="0"
				locale="zh-cn"
				:min="min"
				:max="max"
				:day-format="val => {return val.split('-')[2]}"
				@change="menu = false"
			></v-date-picker>
		</v-menu>
	</div>
</template>
<script>
export default {
	name: 'bitDate',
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
		clearable: {
			type: Boolean,
			default: false
		},
		appendIcon: {
			type: String,
			default: ''
		},
		dark:{
			type: Boolean,
			default: false
		},
		dense:{
			type: Boolean,
			default: false
		},
		today:{
			type: Boolean,
			default: false
		},
		min:{
			type:String,
			default:''
		},
		max:{
			type:String,
			default:''
		},
		required: {
			type: Boolean,
			default: false
		},
	},
	data() {
		return {
			inputVal: this.value,
			menu:false
		};
	},
	watch: {
		value(nVal, oVal) {
			if(!nVal){
				nVal = "";
			}
			this.inputVal = nVal.split(' ')[0];
		},
		inputVal(nVal, oVal) {
			this.inputVal = nVal;
			this.$emit('input', this.inputVal);
		},
		min(nVal, oVal) {
			this.min = nVal;
		},
		max(nVal, oVal) {
			this.max = nVal;
		}
	},
	async created() {
		//默认返回今天
		if(!this.value&&this.today){
			let dateobj = await this.returnTodayFn();
			this.inputVal = `${dateobj.year}-${dateobj.month>9?dateobj.month:('0'+dateobj.month)}-${dateobj.day>9?dateobj.day:('0'+dateobj.day)}`;
			this.$emit('input', this.inputVal);
		}else{
			this.inputVal = this.value?this.value.split(' ')[0]:'';
			this.$emit('input', this.inputVal);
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
		},
		//返回今天
		async returnTodayFn(){
			let nowDate = new Date();
			let nowYear = nowDate.getFullYear();
			let nowMonth = nowDate.getMonth() + 1;
			let nowDay = nowDate.getDate();
			return {
				year:nowYear,
				month:nowMonth,
				day:nowDay
			}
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
