<template>
	<div class="page-detail">
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			dark
			:centered="true"
			:grow="true"
			:prev-icon="undefined"
			:next-icon="undefined"
		   >
			
			<v-tab :href="`#tab-${i}`" ><span>业务</span></v-tab>
			<v-tab-item :value="'tab-' + i" >
				<v-card flat tile height="300">
					<v-card-text>
					{{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}}
					{{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}} {{'tab-' + i}}
					</v-card-text>
				</v-card>
				<v-card flat tile height="300">
					<v-card-text>{{'tab-' + i}}</v-card-text>
				</v-card>
			</v-tab-item>

		</v-tabs>
	</div>
</template>
<script>
import hd2 from '@/components/modules/hd2.vue';
import ydGr2 from '@/components/modules/yd-gr.vue';
import jdGr2 from '@/components/modules/jd-gr.vue';
import ydF2 from '@/components/modules/yd-f.vue';
import jdF2 from '@/components/modules/jd-f.vue';
import ydQl2 from '@/components/modules/yd-ql.vue';
import jdQl2 from '@/components/modules/jd-ql.vue';
import { updateContractContent } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
export default {
	inject: ['refreshCurrentPageFn'],
	components: {  },
	data() {
		return {
			updateContractContent,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			isLoad: true,
			pageConfig: null,
			configName:{},
			ywbh: '',
			ywxh: '',
			ywdy: null,
			modulesData: {},
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		this.grInfo = grInfo;
		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			await this.init();
		}else{
			await this.$confirm('参数错误!', [
				{
					text: '知道了'
				}
			]);
		}
	},
	async beforeRouteLeave(to, from, next) {
		
		next();
	},
	methods: {
		//初始化
		async init() {
			if (this.ywxh&&this.ywbh) {
				this.isLoad = true;
				await this.getYwdyFn(async () => {
					await this.getPageConfigFn(async () => {
						await this.getDetailDataFn();
					});
				});
			} else {
				await this.$loading.hide();
				await this.$confirm('参数错误,缺少ywxh!', [
					{
						text: '知道了'
					}
				]);
			}
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback, ywxlxh) {
			if (!ywxlxh) {
				ywxlxh = this.ywdy.ywxl[0].ywdyxh;
			}
			await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, ywxlxh).then(async res => {
				if (res.sort.length > 0) {
					this.pageConfig = res;
					this.configName = this.$bit.returnConfigNameFn(this.pageConfig,this.ywdy.hddy);
					if (callback) {
						callback();
					}
				} else {
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [
						{
							text: '知道了'
						}
					]);
				}
			});
		},
		
	}
};
</script>
<style lang="scss" scoped>
.page-detail{
	width: 100%;
	height: 100%;
	position: relative;
}
</style>
