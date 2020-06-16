<template>
	<v-app v-if="$store.state.tabload.tabload.show">
		<v-app-bar app>
			<v-app-bar-nav-icon class="lg2"><v-img class="lg3" src="@/assets/applogo2.png"></v-img></v-app-bar-nav-icon>
			<v-toolbar-title class="headline text-uppercase">一体化平台</v-toolbar-title>
			<v-spacer></v-spacer>
			<v-toolbar-items>
				<v-btn text to="/login" v-if="!$store.state.login.isLogin.login">登录</v-btn>
				<v-btn icon color="pink" v-else to="/user"><v-icon>mdi-account</v-icon></v-btn>
			</v-toolbar-items>
		</v-app-bar>
		
		<v-content><router-view></router-view></v-content>
	</v-app>
	<v-app v-else><router-view></router-view></v-app>
</template>
<script>
/*eslint-disable*/
import { mapState } from 'vuex';
export default {
	name: 'App',
	data() {
		return {
		};
	},
	watch: {
		$route(to, from) {
			console.log('path');
			console.log(to.path);
			this.path = to.path;
		}
	},
	methods: {
		exit() {
			console.log('sss');
		}
	},
	created() {
		if (localStorage['isLogin'] !== undefined) {
			let isLogin = Boolean(localStorage['isLogin']);
			this.$store.commit('isLogin', isLogin);
		}
	}
};
</script>
<style>
@import url('./common/common.css');
@import url('./common/ctt_dwgr.css');
.lg2 > .v-btn__content {
	width: 100%;
	height: 100%;
	margin-left: 20px;
}
</style>
