<template>
	<div class="page-my-houses">
		<!-- 搜索房屋 -->
		<v-row class="pa-1 ma-0">
			<v-col cols="12">
				<v-card  class="pa-4 pa-md-5 pa-lg-6 py-0 py-md-0 py-lg-0" elevation="10">
					<v-row class="pa-0 ma-0">
						<v-col class="pa-1" cols="12" sm="12" md="4" lg="4">
							<v-text-field single-line hide-details dense
							    placeholder="权证号"        
							></v-text-field>
						</v-col>
						<v-col class="pa-1" cols="12" sm="12" md="3" lg="3">
							<v-text-field single-line hide-details dense
							    placeholder="全称"        
							></v-text-field>
						</v-col>
						<v-col class="pa-1" cols="12" sm="12" md="3" lg="3">
							<v-text-field single-line hide-details dense
							    placeholder="证件号码"        
							></v-text-field>
						</v-col>

						<v-col class="pa-1" cols="12" sm="12" md="2" lg="2" align="right">
							<v-btn max-width="50%" class="info" @click="cs">查询</v-btn>
						</v-col>
					</v-row>
				</v-card>
			</v-col>
		</v-row>
		<!-- 房屋列表 -->
		<v-row class="pa-1 ma-0">
			<v-col cols="12" sm="12" md="6" lg="4">
				<v-card class="pa-4 pa-md-5 py-md-4 pa-lg-6 py-lg-4" elevation="10">
					<v-card-title class="pa-0 ma-0"><v-icon>mdi-domain</v-icon>房屋</v-card-title>
					<v-textarea auto-grow rows="1" hide-details readonly
					class="bit-input-textarea ma-0"
					prefix="坐落"
					value="四川成都是武侯区红牌楼288号香樟林4栋2单元702室"
					>
					</v-textarea>
					<v-textarea auto-grow  rows="1" hide-details readonly
					class="bit-input-textarea ma-0"
					prefix="面积"
					value="110.55 m²"
					>
					</v-textarea>
					<v-textarea auto-grow  rows="1" hide-details readonly
					class="bit-input-textarea ma-0"
					prefix="当前状态"
					value="正常"
					>
					</v-textarea>
					<v-card-actions class="mt-3">
						<v-spacer></v-spacer>
						<v-btn class="info">我要出售</v-btn>
					</v-card-actions>
				</v-card>
			</v-col>
			<v-col cols="12" sm="12" md="6" lg="4">
				<v-card class="pa-4 pa-md-5 py-md-4 pa-lg-6 py-lg-4" elevation="10">
					<v-card-title class="pa-0 ma-0"><v-icon>mdi-domain</v-icon>房屋</v-card-title>
					<v-textarea auto-grow  rows="1"  hide-details readonly
					class="bit-input-textarea ma-0"
					prefix="坐 落"
					value="四川成都是武侯区红牌楼288号香樟林4栋2单元702室"
					>
					</v-textarea>
					<v-textarea auto-grow  rows="1"  hide-details readonly
					class="bit-input-textarea ma-0"
					prefix="面 积"
					value="110.55 m²"
					>
					</v-textarea>
					<v-textarea auto-grow  rows="1"  hide-details readonly
					class="bit-input-textarea ma-0"
					prefix="当前状态"
					value="正常"
					>
					</v-textarea>
					<v-card-actions class="mt-3">
						<v-spacer></v-spacer>
						<v-btn class="info">我要出售</v-btn>
					</v-card-actions>
				</v-card>
			</v-col>
			<v-col cols="12" sm="12" md="6" lg="4">
				<v-card class="pa-4 pa-md-5 py-md-4 pa-lg-6 py-lg-4" elevation="10">
					<v-card-title class="pa-0 ma-0"><v-icon>mdi-domain</v-icon>房屋</v-card-title>
					<v-textarea auto-grow  rows="1"  hide-details readonly
					class="bit-input-textarea ma-0"
					prefix="坐 落"
					value="四川成都是武侯区红牌楼288号香樟林4栋2单元702室"
					>
					</v-textarea>
					<v-textarea auto-grow  rows="1"  hide-details readonly
					class="bit-input-textarea ma-0"
					prefix="面 积"
					value="110.55 m²"
					>
					</v-textarea>
					<v-textarea auto-grow  rows="1"  hide-details readonly
					class="bit-input-textarea ma-0"
					prefix="当前状态"
					value="正常"
					>
					</v-textarea>
					<v-card-actions class="mt-3">
						<v-spacer></v-spacer>
						<v-btn class="info">我要出售</v-btn>
					</v-card-actions>
				</v-card>
			</v-col>
		</v-row>
	</div>
</template>
<script>
	import {register} from '../../apis/login-register'
export default {
	name: 'my-houses',
	components: {},
	data() {
		return {};
	},
	mounted() {},
	methods: {
		cs(){
			this.$http.post('/newuser/register',{account:'AITT',password:'AITT'}).then(resp => {
			    console.log('成功2',resp)
			
			}).catch((err) => {
			    console.log('失败2',err)
			});
			// register1({account:123,password:321}).then(resp => {
			//     console.log('成功2',resp)
			
			// }).catch((err) => {
			//     console.log('失败2',err)
			// })
		}
	}
};
</script>
<style lang="scss" scoped>
	
</style>
