<template>
	<v-app>
		<v-app-bar :ripple="false" class="bit-app-bar" dense app  v-if="$store.state.tabload.tabload.show">
			<v-app-bar-nav-icon :ripple="false">
				<v-img width=40 src="@/assets/applogo2.png" v-if="+appBar.logoType==1"></v-img>
				<v-icon :ripple="false" size="40" style="width: 40px; height: 40px;"  v-if="+appBar.logoType>1" @click="backFn">mdi-chevron-left</v-icon>
			</v-app-bar-nav-icon>
			<v-toolbar-title class="text-uppercase">{{appBar.title}}</v-toolbar-title>
			<v-spacer></v-spacer>
			<v-toolbar-items v-if="+appBar.logoType==1">
				<v-btn text to="/login" v-if="!$store.state.login.isLogin.login">登录</v-btn>
				<v-btn icon color="pink" v-else to="/user"><v-icon>mdi-account</v-icon></v-btn>
			</v-toolbar-items>
			<v-toolbar-items style="display: flex;justify-content: center;align-items: center;" v-if="+appBar.logoType>1">
				<v-img width=47 height=25 src="@/assets/applogo3.jpg"></v-img>
				<span class="d-none d-sm-inline-block" style="font-size: 12px;letter-spacing: 0;color: #ccc; margin-left: 5px;">必特思维©2020</span>
			</v-toolbar-items>
		</v-app-bar>
		
		<v-content><router-view></router-view></v-content>
	</v-app>
</template>
<script>
/*eslint-disable*/
export default {
	name: 'App',
	data() {
		return {
			
		};
	},
	computed:{
		appBar(){
			return this.$store.getters['appBar/get'];
		}
	},
	created() {
		if (localStorage['isLogin'] !== undefined) {
			let isLogin = Boolean(localStorage['isLogin']);
			this.$store.commit('isLogin', isLogin);
		}
	},
	methods:{
		backFn(){
			if(this.$route.fullPath !=='/index'){
				this.$router.back();
			}
		}
	}
};
</script>
<style>
@import url('./common/common.css');
@import url('./common/ctt_dwgr.css');
</style>
