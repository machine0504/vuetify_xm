<template>
	<v-container fluid>
		<div class="bit-title">
			<bit-title :title="$CT.TITLE_YWCL">
				<template slot="btn">
					<v-btn depressed text color="primary" @click="yewuFresh">
						<v-icon size="18">mdi-refresh</v-icon>
						<span style="line-height: 20px;">刷新</span>
					</v-btn>
				</template>
			</bit-title>
		</div>
		<div>
			<v-card class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
				<v-card-text class="py-0">
					<v-row>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
						    <bit-input auto-grow label="地籍区名称" v-model="item.djqmc" disabled></bit-input>
						</v-col>
                       <!-- <v-col cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="业务名称" v-model="item.sjywmc" disabled></bit-input>
                        </v-col> -->
                        <!-- <v-col cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="创建人" v-model="item.cjrmc" disabled></bit-input>
                        </v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="创建人单位名称" v-model="item.cjrdwmc" disabled></bit-input>
                        </v-col> -->
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="item.hdwzh != '首活动'" x-large color="primary" @click="huitui(item)">回退</v-btn>
					<v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" x-large color="primary" @click="shanchu(item)">清除</v-btn>
					<v-btn v-if="item.zt == 0" x-large color="primary" @click="tijiao(item)">提交</v-btn>
					<v-btn x-large color="primary" @click="detail(item)">详情</v-btn>
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div>
		<v-btn v-if="ywxh==7773" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="detail()">
			新建
		</v-btn>
		<v-btn v-if="ywxh==7803" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="goMerge()">
			合并
		</v-btn>
		<!-- 可操作的资源列表 -->
		<template v-if="ywxh==7773 || ywxh==7783 || ywxh==7793 || ywxh==7803 || ywxh==7813">
			<div class="bit-title">
				<bit-title title="地籍区列表"></bit-title>
			</div>
			<div>
				<v-card v-show="!selectedFjzy||selectedFjzy===item.xzqhxh" class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-checkbox v-if="ywxh==7803" v-model="item.checked" class="ctt_zy_checkbox" @change="checkboxBt(item,$event)"></v-checkbox>
						<v-row>
                            <v-col cols="12" sm="12" md="6" lg="4">
                                <bit-select auto-grow label="行政区划" v-model="item.xzqhxh" :items="xzqhItems" disabled></bit-select>
                            </v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="地籍区名称" v-model="item.djqmc" disabled></bit-input>
							</v-col>
                            <v-col cols="12" sm="12" md="6" lg="4">
                                <bit-input auto-grow label="街道办/乡镇" v-model="item.jdb" disabled></bit-input>
                            </v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="地籍区面积" v-model="item.djqmj" suffix="㎡" disabled></bit-input>
							</v-col>

						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn v-if="ywxh==7783" x-large color="primary" @click="goCancel(item)">
							注销
						</v-btn>
						<v-btn v-if="ywxh==7793" x-large color="primary" @click="goChange(item)">
							变更
						</v-btn>
						<v-btn v-if="ywxh==7813" x-large color="primary" @click="goSplit(item)">
							拆分
						</v-btn>
						<v-btn v-if="ywxh==7773" x-large color="primary" @click="zyDetail(item)">
							详情
						</v-btn>
					</v-card-actions>
				</v-card>
				<v-card v-if="ziyuanItems.length == 0">
					<bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
				</v-card>
			</div>
		</template>
	</v-container>
</template>

<script>
	import Vue from 'vue';
    import {
        zyyw_querylist,
        zy_query
    } from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			yewuItems: [],
			ziyuanItems: [],
			ywdl: null,
			ywxh: null, //业务序号
			selectedFjzy:null,
            xzqhItems:[]
		}),
		created() {
            zy_query('xzqh').then(res => {
                     console.log('查询行政区区划', res)
                let result = []
                for (let item of res.rows) {
                    let text = item.qxmc
                    if (item.sh2mc) {
                        text = item.sh2mc + '-' + text
                    }
                    if (item.sh1mc) {
                        text = item.sh1mc + '-' + text
                    }
                    result.push({
                        value: item.xzqhxh,
                        text: text
                    })
                }
                this.xzqhItems = result
            })

			this.ywdl = this.$route.query.ywdl
			this.ywxh = this.$route.query.ywxh
			this.setTitle()
			if(this.ywxh==7773&&Vue.prototype.if_entered_detail != true){//没有进入过详情界面
				this.$bit.router.push('/ctt/res/djq/yw/detail',{
					type:'zyxj',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
				},true)
			}else{
				//进入过了，这里再次重置
				Vue.prototype.if_entered_detail = false;
				this.yewuFresh()
				if(this.ywxh==7773 || this.ywxh==7783 || this.ywxh==7793 || this.ywxh==7803 || this.ywxh==7813){
					this.ziyuanFresh()
				}
			}
		},
		computed: {},
		methods: {
			checkboxBt(_item,checkbox){
				if(checkbox){
					this.selectedFjzy=_item.xzqhxh
				}else{
					if(this.checkItemNum().length<1){
						this.selectedFjzy=null
					}
				}
			},
			//设置标题
			setTitle(){
				if(this.ywxh == 7773){
					this.$setAppBar("地籍区新建-填写")
				}else if(this.ywxh == 7778){
					this.$setAppBar("地籍区新建-审核")
				}else if(this.ywxh == 7783){
					this.$setAppBar("地籍区注销-填写")
				}else if(this.ywxh == 7788){
					this.$setAppBar("地籍区注销-审核")
				}else if (this.ywxh == 7793) {
					this.$setAppBar("地籍区变更-填写")
				}else if (this.ywxh == 7798) {
					this.$setAppBar("地籍区变更-审核")
				}else if (this.ywxh == 7803) {
					this.$setAppBar("地籍区合并-填写")
				}else if (this.ywxh == 7808) {
					this.$setAppBar("地籍区合并-审核")
				}else if (this.ywxh == 7813) {
					this.$setAppBar("地籍区拆分-填写")
				}else if (this.ywxh == 7818) {
					this.$setAppBar("地籍区拆分-审核")
				}else {
					this.$setAppBar("地籍区")
				}
			},
			//业务待处理列表
			yewuFresh() {
				zyyw_querylist(this.ywxh, 'djq', 1, this.$CT.PAGESIZI_YEWU, {
					zt: 0,
					zylx: "djq"
				}).then(resp => {
					this.yewuItems = resp.rows
				})
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					// zl:this.zl,
					// djqxh:this.djqxh
				}
				zy_query('djq', postData).then(resp => {
					this.ziyuanItems = resp.rows
				})
			},
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("djq", item.ywbh, ()=>{this.yewuFresh()});
			},
			//提交
			tijiao(item) {
				this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.yewuFresh();
				})
			},
			//回退
			huitui(item) {
				this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.yewuFresh();
				})
			},
			// 详情
			detail(_item) {
				if (_item) {
					if (this.ywdl == 6598) { //合并
						this.$bit.router.push('/ctt/res/djq/merge', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else if (this.ywdl == 6603) { //拆分
						this.$bit.router.push('/ctt/res/djq/split', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else if (this.ywdl == 6593) { //变更
						this.$bit.router.push('/ctt/res/djq/change', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else {
						this.$bit.router.push('/ctt/res/djq/yw/detail', {
							ywbh: _item.ywbh,
							ywxh: this.ywxh,
						}, true)
					}
				} else {
					this.$bit.router.push('/ctt/res/djq/yw/detail', {
						type: 'zyxj', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
					}, true)
				}
			},
			zyDetail(_item) {
				this.$bit.router.push('/ctt/res/djq/yw/detail', {
					type: 'zyxx', //区分资源列表中详细和注销与变更的
					ywxh: this.ywxh,
					djqxh: _item.djqxh,
				}, true)
			},
			//注销
			goCancel(_item) {
				console.log('打印待注销数据:', _item)
				this.$zy_querySfql("djq", _item).then(resp => {
					this.$bit.router.push('/ctt/res/djq/yw/detail', {
						type: 'zyzx', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
						djqxh: _item.djqxh,
					}, true)
				});
			},
			//变更
			goChange(_item) {
				console.log('打印待变更数据:', _item)
				this.$zy_querySfql("djq", _item).then(resp => {
					this.$bit.router.push('/ctt/res/djq/change', {
						type: 'zybg', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
						ywdl: this.ywdl,
						item: _item,
					}, true)
				});
			},
			//拆分
			goSplit(_item) {
				this.$zy_querySfql("djq", _item).then(resp => {
					this.$bit.router.push("/ctt/res/djq/split", {
						type: 'zycf',
						ywxh: this.ywxh,
						ywdl: this.ywdl,
						item: _item,
					}, true);
				});
			},
			/**
			 * 返回ziyuanItems中选中的数据
			 */
			checkItemNum(){
				let arr = []
				for(let i of this.ziyuanItems){
					if(i.checked){
						arr.push(i)
					}
				}
				return arr
			},
			/**
			 * 合并
			 */
			async goMerge() {
				let selectedItems=this.checkItemNum()
				if (this.$ctt_checkMerge(selectedItems, "djq", "xzqhxh")) {
					let haveRight = false; //资源是否有权利
					await this.$zy_querySfql("djq", selectedItems).catch(err => {
						haveRight = true;
					});
					if (haveRight) {
						return false;
					}
					this.$store.commit('CTTYw/zy/clearOrigins')
					this.$store.commit('CTTYw/zy/setOrigins', selectedItems)
					this.$bit.router.push('/ctt/res/djq/merge', {
						type: 'zyhb',
						ywdl: this.ywdl,
						ywxh: this.ywxh
					}, true)
				}
			},
			submit() {
				this.drawer = !this.drawer;
				this.queryByPage();
			},
			clear() {
				this.zl = null;
				this.djqxh = null;
			},
		}
	}
</script>

<style>
</style>
