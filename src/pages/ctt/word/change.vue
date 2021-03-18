<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<bit-hd :data="yw_obj"></bit-hd>
		<template>
			<div class="bit-title">
				<bit-title title="文档信息"></bit-title>
			</div>
			<v-form ref="form" v-model="valid">
				<v-card class="mb-5 blue lighten-5">
					<v-card-text>
						<bit-res-word :obj="wordObj" :fthis="this" :ifEdit="isAdd" :isAdd="isAdd" :iskfqy="grInfo.dwinfo.dwlb.indexOf('开发企业')!==-1"
						></bit-res-word>
					</v-card-text>
				</v-card>
			</v-form>
		</template>
		<!-- 按钮区 -->
		<v-col class="d-flex justify-space-around" cols="12">
			<v-btn v-if="isAdd" color="primary" @click="save()">
				保存
			</v-btn>
			<v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn>
		</v-col>
	</div>
</template>
<script>
	import Vue from 'vue'
	export default {
		data() {
			return {
				isAdd: false, //是否新建
				//form表单校验结果
				valid: false,
				ywxh: null,
				paramObj: null,
				yw_obj: {},
				wordObj: {},
        		savewordObj: {},
				grInfo:{},
			}
		},
		created() {
			this.$getTop();

			let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
			this.grInfo = grInfo;

			if(this.wordObj&&this.wordObj.wdmc&&this.wordObj.wdmc.lastIndexOf("【")!==-1){
				this.wordObj.wdqz=this.wordObj.wdmc.substr(0,this.wordObj.wdmc.lastIndexOf("【"))
				this.wordObj.wdhz=this.wordObj.wdmc.substr(this.wordObj.wdmc.lastIndexOf("【"))
			}else{
				this.wordObj.wdqz=this.wordObj.wdmc
			}
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数', this.paramObj)
			this.ywdl = this.paramObj.ywdl
			this.ywxh = this.paramObj.ywxh
			this.ywdy = this.paramObj.ywdy;
			this.oldwdbm =  this.paramObj.oldwdbm;
			if ('bg_tx' == this.ywdy) {
				this.isAdd = true;
			}
			this.ywbh = this.paramObj.ywbh
			Vue.prototype.if_entered_detail = true;
			if (this.paramObj.wdbm) { //查询文档key-vakue
				this.$http.post('/wd/queryWdkeyandvalueByWdbm', {
					wdbm: this.paramObj.wdbm,
				}).then(res => {
					this.yw_obj = res;
					this.wordObj = res;
					if(this.wordObj&&this.wordObj.wdmc&&this.wordObj.wdmc.lastIndexOf("【")!==-1){
						this.wordObj.wdqz=this.wordObj.wdmc.substr(0,this.wordObj.wdmc.lastIndexOf("【"))
						this.wordObj.wdhz=this.wordObj.wdmc.substr(this.wordObj.wdmc.lastIndexOf("【"))
					}else{
						this.wordObj.wdqz=this.wordObj.wdmc
					}
					// //重替换当前界面，加入业务编号参数入参
					// this.$bit.router.replace('/ctt/word/detail', {
					// 	ywdy: this.ywdy,
					// 	ywdl: this.ywdl,
					// 	ywxh: this.ywxh,
					// 	ywbh: res.ywbh
					// }, true)
				})
			}
		},
		methods: {
			save() {
				this.$refs.form.validate()
				if (this.valid) {
          let Base64 = require('js-base64').Base64
          this.savewordObj=this.wordObj
          //console.log('savewordObj.keyvalue:', this.savewordObj.keyvalue)
          for(let index in this.savewordObj.keyvalue){
            if(this.savewordObj.keyvalue[index].value&&this.savewordObj.keyvalue[index].keybm=="ht-content"){
              this.savewordObj.keyvalue[index].value=Base64.encode(this.savewordObj.keyvalue[index].value)
            }
            //console.log(index+":"+this.savewordObj.keyvalue[index].value)
          }
					this.$http.post('/wd/changeWd', {
						type: 'justmc',
						ywbh: this.ywbh ? this.ywbh : '',
						ywxh: this.ywxh,
						oldwdbm: this.oldwdbm,
						...this.savewordObj,
					}).then(res => {
						this.yw_obj = res;
						this.wordObj = res;
						if(this.wordObj&&this.wordObj.wdmc&&this.wordObj.wdmc.lastIndexOf("【")!==-1){
							this.wordObj.wdqz=this.wordObj.wdmc.substr(0,this.wordObj.wdmc.lastIndexOf("【"))
							this.wordObj.wdhz=this.wordObj.wdmc.substr(this.wordObj.wdmc.lastIndexOf("【"))
						}else{
							this.wordObj.wdqz=this.wordObj.wdmc
						}
						if (!this.paramObj.wdbm) { //首次新建时，需要进行替换
							//重替换当前界面，加入业务编号参数入参
							this.$bit.router.replace('/ctt/word/detail', {
								ywdy: this.ywdy,
								ywdl: this.ywdl,
								ywxh: this.ywxh,
								wdbm: res.wdbm
							}, true)
						}
						this.$message.success("操作成功");
					})
				} else {
					this.$message.error('输入校验不合格!')
				}
			}
		}
	};
</script>
<style>

</style>
