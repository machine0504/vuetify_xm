<template>
	<v-container>
		<v-card elevation="12">
			<v-toolbar color="primary" dark flat>
				<v-icon>mdi-silverware</v-icon>
				<v-toolbar-title>账户切换</v-toolbar-title>
			</v-toolbar>
			<v-list shaped rounded>
				<v-list-item-group color="primary" v-model="item">
					<v-list-item v-for="(item, i) in items" :key="i">
						<v-list-item-icon><v-icon v-text="item.icon" color="info"></v-icon></v-list-item-icon>
						<v-list-item-content @click="item.fn"><v-list-item-title v-text="item.text"></v-list-item-title></v-list-item-content>
					</v-list-item>
				</v-list-item-group>
			</v-list>
		</v-card>
	</v-container>
</template>
<script>
import baseconf from '@/common/baseurl.js';
export default {
	data() {
		return {
			item: 0,
			items: [
				{
					text: '开发企业',
					icon: 'mdi-domain',
					fn: () => {
						this.loginFn({
							account: '13880605025',
							password: '123456'
						});
					}
				},
				//孟秀明
				// {
				//   text: "消费者",
				//   icon: "mdi-account",
				//   fn: () => {
				//     this.loginFn({
				//       account: "18225621182",
				//       password: "123456",
				//     });
				//   },
				// },
				// 张凯
				{
					text: '消费者',
					icon: 'mdi-account',
					fn: () => {
						this.loginFn({
							account: '18384235086',
							password: '123456'
						});
					}
				},
				{
					text: '银行',
					icon: 'mdi-city',
					fn: () => {
						this.loginFn({
							account: '15208343404',
							password: '123456'
						});
					}
				},
				{
					text: '住建/房管',
					icon: 'mdi-garage',
					fn: () => {
						this.loginFn({
							account: '18792647289',
							password: '123456'
						});
					}
				},
				{
					text: '存量房主',
					icon: 'mdi-garage-variant',
					fn: () => {
						this.loginFn({
							account: '17628076876',
							password: '123456'
						});
					}
				},
				{
					text: '法院',
					icon: 'mdi-home-flood',
					fn: () => {
						this.loginFn({
							account: '13808205237',
							password: '123456'
						});
					}
				},
				{
					text: '体验师',
					icon: 'mdi-yoga',
					fn: () => {
						this.loginFn({
							account: 'exp123',
							password: '123456'
						});
					}
				}
			]
		};
	},
	async created() {
		//默认进来选中角色
		await this.$http.get('/v1/user/getSession').then(res => {
			console.log(res);
			for (let i in this.items) {
				if (res.dwinfo !== undefined) {
					if (this.items[i].text === res.dwinfo.dwlb) {
						this.item = Number(i);
					}
				} else {
					if (res.userinfo.grxh === 71162) {
						this.item = 5;
					} else {
						this.item = 1;
					}
				}
			}
		});
	},
	methods: {
		async loginFn(logData) {
			await this.$loading.show();
			let tempSelectList = this.$bit.storage.getItem('tempSelectList');
			//清除后台token
			await this.$http.get('/sys/login/logout').then(async res=>{
				//登录
				await this.$bit.storage.clear();
				await this.$bit.session.clear();
				let timer = setTimeout(async ()=>{
					clearTimeout(timer);
					await this.$http.post('/sys/login/login', logData).then(async res1 => {
						await this.$bit.storage.setItem('isLogin', true);
						await this.$bit.storage.setItem('isToken', res1);
						if (tempSelectList) {
							await this.$bit.storage.setItem('tempSelectList', tempSelectList);
						}
						await this.$store.commit('isLogin', true);
						await this.$store.commit('isToken', res1);
						await this.$loading.hide();
						await this.$message.success('账号切换成功!');
						let timer2 = setTimeout(async ()=>{
							await this.$router.replace('/index');
						},500)
					}).catch(async err=>{
						await this.$loading.hide();
						await this.$bit.storage.clear();
						await this.$bit.session.clear();
						await this.$confirm('账号切换失败,请重新登录!', [{text: '知道了',onPress: async () => {
									if (baseconf.baseconf.client == 'amazon') {
										await this.$router.replace('/login');
									}
								}}
						]);
					})
				},500)	
			}).catch(async err=>{
				await this.$loading.hide();
				await this.$bit.storage.clear();
				await this.$bit.session.clear();
				await this.$confirm('账号切换失败,请重新登录!', [{text: '知道了',onPress: async () => {
							if (baseconf.baseconf.client == 'amazon') {
								await this.$router.replace('/login');
							}
						}}
				]);
			})
		}
	}
};
</script>
