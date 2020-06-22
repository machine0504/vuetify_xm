<template>
  <v-layout align-center justify-center>
      <v-col>
          <p>业务信息</p>
		  <v-row>
		      <v-col class="pr-0" cols="12" sm="12" md="12" lg="12">
		          <v-btn class="ma-1" outlined color="primary" @click="signFn(0)">卖方1</v-btn>
		          <v-btn class="ma-1" outlined color="primary" @click="signFn(1)">卖方2</v-btn>
		          <v-btn class="ma-1" outlined color="primary" @click="signFn(2)">买方1</v-btn>
		          <v-btn class="ma-1" outlined color="primary" @click="signFn(3)">买方2</v-btn>
		          <v-btn class="ma-1" outlined color="primary" @click="signFn(4)">银行工作人员</v-btn>
		          <v-btn class="ma-1" outlined color="primary" @click="signFn(5)">预审工作人员</v-btn>
		          <v-btn class="ma-1" outlined color="primary" @click="regFn()">注册</v-btn>
		      </v-col>
		      <v-col cols="12" sm="6">
		          <v-text-field label="业务编号" v-model="yeWu_code" placeholder="" outlined disabled></v-text-field>
		      </v-col>
		    </v-row>
          <v-row>
            <v-col cols="12" sm="6">
                <v-text-field label="业务名称" v-model="yeWu_name" placeholder="" outlined disabled></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
                <v-text-field label="业务编号" v-model="yeWu_code" placeholder="" outlined disabled></v-text-field>
            </v-col>
          </v-row>
          <p>流程信息</p>
            <v-stepper v-model="e6" vertical>
              <v-stepper-step :complete="e6 > 1" step="1">
                申请
                <small>办理时间：2020/6/5/1  13:48:10</small>
              </v-stepper-step>

              <v-stepper-content step="1">
                <v-card color="grey lighten-1" class="mb-12" height="200px"></v-card>
              </v-stepper-content>

              <v-stepper-step :complete="e6 > 2" step="2">
                  网签备案
                  <small>办理时间：2020/6/5/2  15:48:10</small>
              </v-stepper-step>

              <v-stepper-content step="2">
                <v-card color="grey lighten-1" class="mb-12" height="200px"></v-card>
              </v-stepper-content>

              <v-stepper-step :complete="e6 > 3" step="3">
                  资金监管
              </v-stepper-step>

              <v-stepper-content step="3">
                <v-card color="" class="mb-12">
                  <v-alert text border="left" color="#e0b02a" dense>
                      <p>开始时间：2020/6/5/2  15:48:10</p>
                      温馨提示：资金监管系统已收到资金2,000,000:00元，请等待缴纳税费的通知
                <v-row no-gutters>
                  <v-spacer></v-spacer>
                  <v-col cols="6">
                      <v-btn class="ma-2" outlined color="#1976d2"><v-icon left>mdi-clipboard-text</v-icon>资金监管协议</v-btn>
                  </v-col>
                  <v-spacer></v-spacer>
                </v-row>
                      
                  </v-alert>
                </v-card>
              </v-stepper-content>

              <v-stepper-step step="4">缴费</v-stepper-step>
              <v-stepper-content step="4">
                <v-card color="grey lighten-1" class="mb-12" height="200px"></v-card>
              </v-stepper-content>

              <v-stepper-step step="5">簿记</v-stepper-step>
              <v-stepper-content step="5">
                <v-card color="grey lighten-1" class="mb-12" height="200px"></v-card>
              </v-stepper-content>

              <v-stepper-step step="6">办结</v-stepper-step>
              <v-stepper-content step="6">
                <v-card color="grey lighten-1" class="mb-12" height="200px"></v-card>
              </v-stepper-content>
            </v-stepper>
    </v-col>
  </v-layout>
</template>
<script>

export default {
    data(){
        return{
          e6: 3,
          step:2,
          yeWu_name:"存量房买卖登记",
          yeWu_code:"2020041700044",
        }
    },
    methods:{
		//获取个人信息
		getGrInfoFn(grInfo){
			this.$api.getGrInfo().then(res=>{
				this.$store.commit('userInfo/set',{
					token:this.$bit.storage.getItem('isToken'),
					grqch: res.userinfo.grqch,
					zjhm: res.userinfo.zjhm,
					lxdh: res.userinfo.lxdh,
					roles:grInfo.roles
				})
			})
		},
		// 登录
		async signFn(index){
			let signData=[
				{//卖方1
					account: '13880605103',
					password: '123456',
					grqch:'王钢',
					roles:30
				},
				{//卖方2
					account: '13880605104',
					password: '123456',
					grqch:'刘玲',
					roles:30
				},
				{//买方1
					account: '13880605025',
					password: '123456',
					grqch:'王小天',
					roles:30
				},
				{//买方2
					account: '33880605025',
					password: '123456',
					grqch:'静静',
					roles:30
				},
				{//银行
					account: '13880605103',
					password: '123456',
					grqch:'银行工作人员',
					roles:26
				},
				{//预审
					account: '13880605103',
					password: '123456',
					grqch:'预审工作人员',
					roles:11
				}
			];
			await this.$loading.show();
			console.log(signData[index])
			await this.$http.post('/sys/login/login', signData[index]).then(async res => {
					this.$bit.storage.setItem('isToken', res);
					this.$message.success('切换成功,当前登录 ' + signData[index].grqch + '!');
					this.getGrInfoFn(signData[index]);
					await this.$loading.hide();
				}).catch(err => {
					this.$message.error('切换用户失败,请重试!');
				});
		},
		async regFn(){
			// let regData = {
			// 	grqch:'银行工作人员',
			// 	zjlb:'居民身份证',
			// 	zjhm:'513021198907262222',
			// 	lxdh:'43880605025',
			// 	dlzh:'43880605025',
			// 	dlmm:'123456'
			// };
			// await this.$loading.show();
			// await this.$http.post('/v1/user/register', regData).then(async res => {
			// 		this.$message.success('注册成功,当前注册 ' + regData.grqch + '!');
			// 		await this.$loading.hide();
			// 	}).catch(err => {
			// 		this.$message.error('注册用户失败,请重试!');
			// 	});
		}
    }
}
</script>
<style scoped>

</style>