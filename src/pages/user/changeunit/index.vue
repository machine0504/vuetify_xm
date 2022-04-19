<template>
    <v-container class="wrap">
		<!-- <v-card elevation="12">
			<v-toolbar color="primary" dark flat>
				<v-icon>mdi-silverware</v-icon>
				<v-toolbar-title>单位切换</v-toolbar-title>
			</v-toolbar>
			<v-list shaped rounded>
				<v-list-item-group color="primary" v-model="item">
					<v-list-item v-for="(item, i) in items" :key="i">
						<v-list-item-content @click="loginFn(item.grxh, item.dwlb)">
							<v-list-item-title
								v-text="
									item.dwlb === '消费者'
										? '游客'
										: (item.dwlb.indexOf('有房家庭') !== -1
												? '购房家庭和有房家庭'
												: item.dwlb.indexOf('有房单位') !== -1
												? '购房企业和有房企业'
												: item.dwlb.indexOf('住建/房管') !== -1
												? '住建/房管局'
												: item.dwlb.indexOf('权籍调查企业') !== -1
												? '权调企业'
												: item.dwlb) +
										  '-' +
										  (item.dwqch.indexOf('有房家庭') !== -1
												? item.dwqch.replace('有房家庭', '')
												: item.dwqch.indexOf('有房单位') !== -1
												? item.dwqch.replace('有房单位', '')
												: item.dwqch)
								"
							></v-list-item-title>
						</v-list-item-content>
						<v-chip
							@click="item.zt === '审核中' ? selectYj($event, item.ywbh, item.hdwzh) : loginFn(item.grxh, item.dwlb)"
							v-if="item.dwlb !== '消费者'"
							small
							text-color="white"
							:color="item.zt === '已审核' ? 'green' : item.hdwzh === '首活动' ? 'red' : 'orange'"
						>
							{{ item.hdwzh === '首活动' ? '重新编辑并发送' : item.zt === '已审核' ? item.zt : '发送二维码审核' }}
						</v-chip>
					</v-list-item>
				</v-list-item-group>
			</v-list>
		</v-card> -->
         <v-card
 elevation="12"
    >
      <v-list shaped>
        <v-list-item-group
          v-model="model"
          multiple
        >
          <template v-for="(item, i) in itemss">
            <v-list-item
              :key="`item-${i}`"
              :value="item"
              active-class="blue--text text--accent-4">
              <template v-slot:default="{ active }">
                <v-list-item-content>
                  <v-list-item-title v-text="item"></v-list-item-title>
                </v-list-item-content>
                <v-list-item-action>
                  <v-checkbox
                    :input-value="active"
                    color="blue accent-4"
                  ></v-checkbox>
                        <v-radio-group>
                            <v-radio
                            :label="`Radio`"
                            ></v-radio>
                        </v-radio-group>
                </v-list-item-action>
              </template>
            </v-list-item>
          </template>
        </v-list-item-group>
      </v-list>
    </v-card>
    </v-container>
</template>
<script>
export default {
    data(){
        return{
            //角色切换
			// item: 0,
			// items: [],
            // dwxh:JSON.parse(localStorage.getItem('_userinfo')).dwxh
    itemss: [
      'Dog Photos',
      'Cat Photos',
      'Potatoes',
      'Carrots',
    ],
    model: ['Carrots'],
        }
    },
    async created(){
        await this.$http.get('/v1/user/getSsdwlbByGrxh').then(res => {
            console.log(res);
            this.items = res;
            	//单位列表去重
				let hash = {};
				this.items = this.items.reduce((preVal, curVal) => {
					hash[curVal.dwxh] ? '' : (hash[curVal.dwxh] = true && preVal.push(curVal));
					return preVal;
				}, []);
				//角色切换
				this.items.map((v, i) => {
					if (v.dwxh === this.dwxh) {
						this.item = i;
						return;
					}
				});
        });
    },
    methods:{
        //查询意见
		selectYj(e, ywbh, hdwz) {
			//阻止冒泡
			e.stopPropagation();
			this.$router.replace(`/user/myunit/selectyj?ywbh=${ywbh}&hdwz=${hdwz}`);
		},
        //角色切换
		async loginFn(logData, dwlb) {
			if (dwlb === '消费者') {
				this.nousershow = false;
			} else {
				this.nousershow = true;
			}
			await this.$loading.show();
			await this.$http
				.get(`/sys/login/changeRoleType?grxh=${logData}`, { bitload: false })
				.then(async res1 => {
					await this.$bit.storage.clear();
					await this.$bit.session.clear();
					await this.$bit.storage.setItem('isLogin', true);
					await this.$bit.storage.setItem('isToken', res1);
					await this.$store.commit('isLogin', true);
					await this.$store.commit('isToken', res1);
					let timer = setTimeout(async () => {
						clearTimeout(timer);
						await this.$api.getGrInfo().then(async res => {
							res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
							//存到vuex
							await this.$store.commit('userInfo/set', res);
							await this.$loading.hide();
							await this.$message.success('账号切换成功!');
							await this.$router.replace('/index');
						});
					}, 1000);
				})
				.catch(async err => {
					await this.$loading.hide();
					await this.$bit.storage.clear();
					await this.$bit.session.clear();
					await this.$confirm('角色切换失败,请重新登录.014MDX', [
						{
							text: '知道了',
							onPress: async () => {
								if (window.baseConfig.versionType.indexOf('体验区') !== -1) {
									await this.$router.replace('/login');
								}
							}
						}
					]);
				});
		}
    }
}
</script>
<style scoped>
.wrap {
	overflow-x: hidden;
	overflow-y: auto;
	-webkit-overflow-scrolling: touch;
}
</style>