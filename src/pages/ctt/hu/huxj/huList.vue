<template>
	<v-container fluid>
		<v-card class="hidden-xs-only">
			<!-- table 显示           -->
			<v-data-table class="light-blue lighten-3" :headers="headers" :items="items" :search="search">
				<template v-slot:item.actions="{ item }">
					<v-btn color="primary" text @click="goDetail(item)">详情</v-btn>
				</template>
			</v-data-table>
		</v-card>
		<!-- card 显示           -->
		<v-container class="hidden-sm-and-up" fluid>
			<v-data-iterator :items="items" :search="search">
				<template v-slot:default="props">
					<v-row>
						<v-col v-for="item in props.items" :key="item.name" cols="12" sm="6" md="4" lg="3">
							<v-card class="text-center">
								<v-list dense class="light-blue lighten-3">
									<v-list-item v-for="(key, index) in headers" :key="index">
										<v-list-item-content v-show="'操作'!=key.text">{{ key.text }}:
										</v-list-item-content>
										<v-list-item-content class="align-end">{{
											item[key.value.toLowerCase()] }}
										</v-list-item-content>
									</v-list-item>
									<v-list-item-action>
										<v-btn class="btnRightInner" color="info" small @click="goDetail(item)">详情</v-btn>
									</v-list-item-action>
								</v-list>
							</v-card>
						</v-col>
					</v-row>
				</template>
			</v-data-iterator>
		</v-container>
	</v-container>
</template>

<script>
	import {
		hu_querylist
	} from '../../../../apis/ctt-hu.js'
	
	export default {
		data: () => ({
				search: '',
				headers: [
					// {
					//     text: '序号',
					//     align: 'start',
					//     sortable: false,
					//     value: 'xh',
					// },
					{
						text: '业务编号',
						value: 'ywbh'
					},
					{
						text: '幢序号',
						value: 'zxh'
					},
					{
						text: '户序号',
						value: 'hxh'
					},
					{
						text: '名义层',
						value: 'mylc'
					},
					{
						text: '室号/部位',
						value: 'fh'
					},
					{
						text: '规划用途',
						value: 'ghyt'
					},
					{
						text: '建筑面积',
						value: 'jzmj'
					},
					{
						text: '操作',
						value: 'actions',
						sortable: false
					},
				],
				items: [{
						ywbh: '202006020001',
						zxh: '12',
						hxh: '120253',
						mylc: '12',
						fh: '1205',
						ghyt: '住宅',
						jzmj: '85',
						xx: '详细'
					},
					{
						ywbh: '202006020002',
						zxh: '13',
						hxh: '120255',
						mylc: '12',
						fh: '1201',
						ghyt: '公寓',
						jzmj: '120',
						xx: '详细'
					},
				],
			}),
			created() {
				hu_querylist().then(resp => {
					this.items = resp.data;
				}).catch((err) => {
					this.$message.error(err);
				});
			},
			methods: {
				goDetail: function(obj) {
					console.log("goDetail", obj)
					const postDat = {
						ywxh: obj.ywbh,
						hxh: obj.hxh
					};
					this.$router.push({ name: 'ctt-hudetail', params: postDat});
				}
			}
		}
	
</script>


<style scope>
</style>
