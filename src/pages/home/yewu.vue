<template>
	<div class="yw-div">
		<!-- 最近办理 -->
		<div class="history-div">
			<bit-title title="最近办理">
				<template slot="btn">
					<v-btn depressed text color="primary" @click="refreshFn">
						<span style="line-height: 20px;">更多></span>
					</v-btn>
				</template>
			</bit-title>
		</div>
		<div style="width: 100%;height: auto;overflow: hidden;">
				  <v-btn class="ma-1" outlined color="primary" @click="signFn(0)">卖方1</v-btn>
				  <v-btn class="ma-1" outlined color="primary" @click="signFn(1)">卖方2</v-btn>
				  <v-btn class="ma-1" outlined color="primary" @click="signFn(2)">买方1</v-btn>
				  <v-btn class="ma-1" outlined color="primary" @click="signFn(3)">买方2</v-btn>
				  <v-btn class="ma-1" outlined color="primary" @click="signFn(4)">银行工作人员</v-btn>
				  <v-btn class="ma-1" outlined color="primary" @click="signFn(5)">预审工作人员</v-btn>
				  <v-btn class="ma-1" outlined color="primary" @click="regFn()">注册</v-btn>
		</div>
	</div>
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
		getGrInfoFn(){
			this.$api.getGrInfo().then(res=>{
				this.$store.commit('userInfo/set',res)
			})
		},
		// 登录
		async signFn(index){
			let signData=[
				{//卖方1
					account: '13880808005',
					password: '123456',
					grqch:'朱云芝',
				},
				{//卖方2
					account: '13880605103',
					password: '123456',
					grqch:'王钢'
				},
				{//买方1
					account: '13880605025',
					password: '123456',
					grqch:'王小天'
				},
				{//买方2
					account: '33880605025',
					password: '123456',
					grqch:'静静'
				},
				{//银行
					account: '43880605025',
					password: '123456',
					grqch:'银行工作人员'
				},
				{//预审
					account: '53880605025',
					password: '123456',
					grqch:'预审工作人员'
				}
			];
			await this.$loading.show();
			console.log(signData[index])
			await this.$http.post('/sys/login/login', signData[index]).then(async res => {
					this.$bit.storage.setItem('isToken', res);
					this.$message.success('切换成功,当前登录 ' + signData[index].grqch + '!');
					this.getGrInfoFn();
					await this.$loading.hide();
				}).catch(err => {
					this.$message.error('切换用户失败,请重试!');
				});
		},
		async regFn(){
			// let regData = {
			// 	grqch:'朱云芝',
			// 	zjlb:'居民身份证',
			// 	zjhm:'340702192802285027',
			// 	lxdh:'13880808005',
			// 	dlzh:'13880808005',
			// 	dlmm:'123456'
			// };
			// await this.$loading.show();
			// await this.$http.post('/v1/user/register', regData).then(async res => {
			// 		this.$message.success('注册成功,当前注册 ' + regData.grqch + '!');
			// 		await this.$loading.hide();
			// 	}).catch(err => {
			// 		this.$message.error('注册用户失败,请重试!');
			// 	});
			this.getGridData()
		},
		//获取历史记录
		async getGridData(){
			await this.$api.getGridData({_code:202006230001,rows:20,page:1}).then(res=>{
				console.log(5555,res)
			})
		}
    }
}
</script>
<style scoped>

</style>