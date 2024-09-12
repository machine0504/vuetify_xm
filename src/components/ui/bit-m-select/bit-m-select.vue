<template>
	<div class="input-container date-container">
		<v-textarea
			spellcheck="false"
			class="bit-input-com bit-date-com bit-m-select-com"
			:class="{'bit-required':required}"
			persistent-hint
			auto-grow
			hide-details="auto"
			:rules="disabled?[]:rules"
			:dark="dark"
			:dense="dense"
			:rows="1"
			readonly
			append-icon="mdi-form-select"
			:disabled="disabled"
			:error="error"
			:hint="hint"
			:error-messages="errorMessages"
			:prefix="label?label+' ':''"
			:clearable="clearable"
			v-model="inputVal"
			:placeholder="!disabled?(placeholder?placeholder:'请选择'+label):''"
			@click:clear="clearFn"
			@click:append="dialogShow = true"
			@click="dialogShow = true"
			@input="inputFn"
			@change="changeFn"
		></v-textarea>
		<v-dialog v-model="dialogShow" persistent scrollable max-width="95%" content-class="bit_xzqh_dialog">
			<div class="bit_dialog_xzqh_container py-1 px-4" ref="containerRef">
				<div class="bit_dialog_xzqh_title">
					<bit-title title="请选择行政区划"></bit-title>
				</div>
				<div class="bit_dialog_xzqh_content">
					<div class="modules-content mt-1 mb-2">
						<v-card outlined>
							<v-card-text class="pa-1 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="省级" v-model="sheng" :items="shengList" @change="selectProvince" itemText="dickey" itemValue="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="zhixiaList.indexOf(shi)==-1">
										<bit-select label="市级" v-model="shi" :items="shiList" @change="selectCity" itemText="dickey" itemValue="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="区县" v-model="qx" :items="qxList" @change="selectQx" itemText="dickey" itemValue="dicvalue"></bit-select>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
				<div class="bit_dialog_xzqh_btn">
					<v-btn color="error" style="margin: 0 10px;" @click="dialogColseFn">关闭</v-btn>
					<v-btn color="primary" style="margin: 0 10px;" @click="dialogOkFn">确定</v-btn>
				</div>
			</div>
		</v-dialog>
	</div>
</template>
<script>
export default {
	name: 'bitMSelect',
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
			default: true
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
		required: {
			type: Boolean,
			default: false
		},
	},
	data() {
		return {
			inputVal: '',
			dialogShow:false,
			shengList:JSON.parse(this.$bit.storage.getItem('allXZQH')),
			zhixiaList:['110100','120100','310100','500100'],
			shiList:[],
			qxList:[],
			sheng:'',
			shi:'',
			qx:'110101',
			sheng_text:'',
			shi_text:'',
			qx_text:'',
		};
	},
	async created() {
		this.qx = this.value+'';
		if(!this.qx){
			this.qx = '110101';
		}
		this.shi = this.qx.substring(0,4)+'00';
		this.sheng = this.qx.substring(0,2)+'0000';
		this.selectProvince(this.sheng);
		if(this.zhixiaList.indexOf(this.shi)!=-1){
			this.inputVal = `${this.sheng_text},${this.qx_text}`;
		}else{
			this.inputVal = `${this.sheng_text},${this.shi_text},${this.qx_text}`;
		}
	},
	methods: {
		//inputFn
		inputFn(e) {
			console.log(1)
			this.$emit('input', this.qx);
		},
		//changeFn
		changeFn(e) {
			console.log(2)
			this.$emit('change', this.qx);
		},
		//clearFn
		clearFn(e){
			this.sheng = '';
			this.shi = '';
			this.qx = '';
			this.shiList = [];
			this.qxList = [];
			this.$emit('input', this.qx);
			this.$emit('change', this.qx);
		},
		//dialogColseFn
		dialogColseFn(){
			this.dialogShow = false;
		},
		//dialogColseFn
		dialogOkFn(){
			if(this.zhixiaList.indexOf(this.shi)!=-1){
				this.inputVal = `${this.sheng_text},${this.qx_text}`;
			}else{
				this.inputVal = `${this.sheng_text},${this.shi_text},${this.qx_text}`;
			}
			this.$emit('input', this.qx);
			this.$emit('change', this.qx);
			this.dialogColseFn();
		},
		
		selectProvince(provinceValue) {
			this.sheng = provinceValue;
			this.shengList.some(val=>{
				if(val.dicvalue==provinceValue){
					this.sheng_text = val.dickey;
					this.shiList = val.shiList;
					return true;
				}
			})
			if(!this.shi||(provinceValue != this.shi.substring(0,2)+'0000')){
				this.shi = this.shiList[0].dicvalue + '';
			}
			this.selectCity(this.shi);
		},
		selectCity(cityVaule) {
			this.shi = cityVaule;
			this.shiList.some(val=>{
				if(val.dicvalue==cityVaule){
					this.shi_text = val.dickey;
					this.qxList = val.qxList;
					return true;
				}
			})
			if(!this.qx||(cityVaule != this.qx.substring(0,4)+'00')){
				this.qx = this.qxList[0].dicvalue + '';
			}
			this.selectQx(this.qx);
		},
		selectQx(qxVaule) {
			this.qx = qxVaule;
			this.qxList.some(val=>{
				if(val.dicvalue==qxVaule){
					this.qx_text = val.dickey;
					return true;
				}
			})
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
