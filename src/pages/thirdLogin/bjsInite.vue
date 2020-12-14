<template>
	<v-container class="bjsInite" fluid style="padding:0">
		<v-row no-gutters cols="12" height="46" align="center" style="width:100%;margin-top:10px;">
			<v-col cols="1"></v-col>
			<v-col cols="7" style="float:left;">
				<v-img style="float:left;margin-right:4px;" width="46" height="46" src="@/assets/bdcLogo.png"></v-img>
				<div>
					<div style="font-size:20px;font-weight: bold;">宝鸡不动产</div>
					<div style="font-size:6px;color:#CE743F;">BAOJIBUDONGCHAN</div>
				</div>
			</v-col>
			<!-- <v-col cols="3" class="text-right">
				PC端访问：http://113.200.250.1
			</v-col> -->
			<v-col cols="3" align="end" justify="end">
				<v-btn @click="goLogin" small outlined color="#FDA345">登录注册</v-btn>
				<!-- <div style="font-size:6px;">PC端 <span style="color:#FDA345;">http://113.200.250.16/ii/</span></div> -->
			</v-col>
			<v-col cols="1"></v-col>
		</v-row>
		<v-row no-gutters style="margin-top:10px;">
			<v-img style="width:100%" src="@/assets/bjsBanner.png"></v-img>
		</v-row>
		<v-row>
            <v-col
              cols="3"
              align="center"
              justify="center"
              md="2"
              @click="goLogin"
            >
              <v-img
                width="40"
                height="40"
                src="@/assets/bjsLogo1.png"
                lazy-src="@/assets/loading.gif"
              ></v-img>
              <span class="icon-text">存量房买卖</span>
            </v-col>

            <v-col
              cols="3"
              align="center"
              justify="center"
              md="2"
              @click="goLogin"
            >
              <v-img
                width="40"
                height="40"
                src="@/assets/bjsLogo2.png"
                lazy-src="@/assets/loading.gif"
              ></v-img>
              <span class="icon-text">存量房抵押</span>
            </v-col>

            <v-col
              cols="3"
              align="center"
              justify="center"
              md="2"
              @click="goLogin"
            >
              <v-img
                width="40"
                height="40"
                src="@/assets/bjsLogo3.png"
                lazy-src="@/assets/loading.gif"
              ></v-img>
              <span class="icon-text">存量房买卖抵</span>
            </v-col>

            <v-col
              cols="3"
              align="center"
              justify="center"
              md="2"
              @click="goLogin"
            >
              <v-img
                width="40"
                height="40"
                src="@/assets/bjsLogo4.png"
                lazy-src="@/assets/loading.gif"
              ></v-img>
              <span class="icon-text">进度查询</span>
            </v-col>
		</v-row>
	</v-container>
</template>
<script>

export default {
	components: {},
	data() {
		return {

		};
	},
	async created() {

	},
	methods: {
		goLogin(){
			this.$router.push('/bjsLogin');
		}
	}
};
</script>
<style lang="scss" scoped>
	.bjsInite{

	}
</style>
