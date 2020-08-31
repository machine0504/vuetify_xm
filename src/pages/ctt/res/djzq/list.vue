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
							<bit-input auto-grow label="地籍子区名称" v-model="item.djzqmc" disabled></bit-input>
						</v-col>
						<!-- <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="实际业务名称" v-model="item.sjywmc" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="创建人" v-model="item.cjrmc" disabled></bit-input>
                        </v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="创建人单位名称" v-model="item.cjrdwmc" disabled></bit-input>
                        </v-col> -->
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" color="primary" @click="shanchu(item)">{{$CT.CLEAN}}</v-btn>
					<v-btn v-if="item.hdwzh != '首活动'" color="primary" @click="shenpi(item, 'back')">{{$CT.BACK}}</v-btn>
					<v-btn v-if="item.zt == 0" color="primary" @click="shenpi(item, 'submit')">{{$CT.SUBMIT}}</v-btn>
					<v-btn color="primary" @click="detail(item)">{{$CT.DETAIL}}</v-btn>
					<v-btn color="primary" @click="$ctt_goYwrz($router,item)">{{$CT.YWRZ}}</v-btn>
				</v-card-actions>
			</v-card>
			<v-card v-if="yewuItems.length == 0">
				<bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
			</v-card>
		</div>
		<v-btn v-if="ywxh==7823" color="blue darken-3" class="btn_fab_r_2" fab fixed dark right bottom @click="detail()">
			新建
		</v-btn>
		<v-btn v-if="ywxh==7853" color="blue darken-3" class="btn_fab_r_2" fab fixed dark right bottom @click="goMerge()">
			合并
		</v-btn>
		<!-- 可操作的资源列表 -->
		<template v-if="ywxh==7823 || ywxh==7833 || ywxh==7843 || ywxh==7853 || ywxh==7863">
			<div class="bit-title">
				<bit-title title="地籍子区筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input label="地籍子区名称" v-model="djzqmc" placeholder="输入地籍子区名称" clearable append-icon="mdi-magnify" @click:append="ziyuanFresh"></bit-input>
			</v-col>
			<div class="bit-title">
				<bit-title title="地籍子区列表"></bit-title>
			</div>
			<div>
				<v-card v-show="!selectedFjzy||selectedFjzy===item.djqxh" class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-checkbox v-if="ywxh==7853" v-model="item.checked" class="ctt_zy_checkbox" @change="checkboxBt(item,$event)"></v-checkbox>
						<v-row>
                            <v-col cols="12" sm="12" md="6" lg="4">
                                <bit-select auto-grow label="地籍区名称" v-model="item.djqxh" :items="djqItems" disabled></bit-select>
                            </v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="地籍子区名称" v-model="item.djzqmc" disabled></bit-input>
							</v-col>
                            <v-col cols="12" sm="12" md="6" lg="4">
                                <bit-input auto-grow label="社区（街坊）/村组" v-model="item.sq" disabled></bit-input>
                            </v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="地籍子区面积" v-model="item.jfcmj" suffix="㎡" disabled></bit-input>
							</v-col>

						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn v-if="ywxh==7833" color="primary" @click="goCancel(item)">
							注销
						</v-btn>
						<v-btn v-if="ywxh==7843" color="primary" @click="goChange(item)">
							变更
						</v-btn>
						<v-btn v-if="ywxh==7863" color="primary" @click="goSplit(item)">
							拆分
						</v-btn>
						<v-btn v-if="ywxh==7823" color="primary" @click="zyDetail(item)">
							详情
						</v-btn>
					</v-card-actions>
				</v-card>
				<v-card v-if="ziyuanItems.length == 0">
					<bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
				</v-card>
			</div>
		</template>
		<!-- 填写意见 -->
		<div v-if="dialog.flag">
			<bit-res-txyj :click_item="click_item" @doFresh="doFresh" :dialog="dialog"></bit-res-txyj>
		</div>
	</v-container>
</template>

<script>
	import Vue from 'vue';
    import {
        zyyw_querylist,
        zy_query
    } from '@/apis/ctt-yw/zy.js'
	export default {
        name: 'djzqList',
		data: () => ({
			djzqmc:null,
			yewuItems: [],
			ziyuanItems: [],
			ywdl: null,
			ywxh: null, //业务序号
			selectedFjzy:null,
            djqItems:[],
			click_item:{},
			dialog:{
				flag:false
			},
		}),
		created() {
			this.$getTop()
            zy_query('djq').then(res => {
                     console.log('查询地籍区', res)
                let result = []
                if (res && res.rows && res.rows.length > 0) {
                    let itemList = res.rows
                    for (let item of itemList) {
                        result.push({
                            value: item.djqxh,
                            text: item.djqmc
                        })
                    }
                }
                console.log('地籍区Items', result)
                this.djqItems = result
            })
			this.ywdl = this.$route.query.ywdl
			this.ywxh = this.$route.query.ywxh
			this.setTitle()
			if(this.ywxh==7823&&Vue.prototype.if_entered_detail != true && this.$CT.ADD_GO_DETAIL){//没有进入过详情界面
				this.$bit.router.push('/ctt/res/djzq/yw/detail',{
					type:'zyxj',//区分资源列表中详细和注销与变更的
					ywxh:this.ywxh,
				},true)
			}else{
				//进入过了，这里再次重置
				Vue.prototype.if_entered_detail = false;
				this.yewuFresh()
				if(this.ywxh==7823 || this.ywxh==7833 || this.ywxh==7843 || this.ywxh==7853 || this.ywxh==7863){
					this.ziyuanFresh()
				}
			}
		},
		computed: {},
		methods: {
			doFresh(){
				this.yewuFresh();
			},
			checkboxBt(_item,checkbox){
				if(checkbox){
					this.selectedFjzy=_item.djqxh
				}else{
					if(this.checkItemNum().length<1){
						this.selectedFjzy=null
					}
				}
			},
			//设置标题
			setTitle(){
				if(this.ywxh == 7823){
					this.$setAppBar("地籍子区新建填写")
				}else if(this.ywxh == 7828){
					this.$setAppBar("地籍子区新建审核")
				}else if(this.ywxh == 7833){
					this.$setAppBar("地籍子区注销填写")
				}else if(this.ywxh == 7838){
					this.$setAppBar("地籍子区注销审核")
				}else if (this.ywxh == 7843) {
					this.$setAppBar("地籍子区变更填写")
				}else if (this.ywxh == 7848) {
					this.$setAppBar("地籍子区变更审核")
				}else if (this.ywxh == 7853) {
					this.$setAppBar("地籍子区合并填写")
				}else if (this.ywxh == 7858) {
					this.$setAppBar("地籍子区合并审核")
				}else if (this.ywxh == 7863) {
					this.$setAppBar("地籍子区拆分填写")
				}else if (this.ywxh == 7868) {
					this.$setAppBar("地籍子区拆分审核")
				}else {
					this.$setAppBar("地籍子区")
				}
			},
			//业务待处理列表
			yewuFresh() {
				zyyw_querylist(this.ywxh, 'djzq', 1, this.$CT.PAGESIZI_YEWU, {
					zt: 0,
					zylx: "djzq"
				}).then(resp => {
					this.yewuItems = resp.rows;
				})
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					djzqmc:this.djzqmc
				}
				zy_query('djzq', postData).then(resp => {
					this.ziyuanItems = resp.rows
				})
			},
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("djzq", item.ywbh, ()=>{this.yewuFresh();this.ziyuanFresh()});
			},
			//审批
			shenpi(item, handle) {
				this.click_item = item;
				this.click_item.handle = handle;
				this.dialog.flag = true;
			},
			// 详情
			detail(_item) {
				if (_item) {
					if (this.ywdl == 6623) { //合并
						this.$bit.router.push('/ctt/res/djzq/merge', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else if (this.ywdl == 6628) { //拆分
						this.$bit.router.push('/ctt/res/djzq/split', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else if (this.ywdl == 6618) { //变更
						this.$bit.router.push('/ctt/res/djzq/change', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else {
						this.$bit.router.push('/ctt/res/djzq/yw/detail', {
							ywbh: _item.ywbh,
							ywxh: this.ywxh,
						}, true)
					}
				} else {
					this.$bit.router.push('/ctt/res/djzq/yw/detail', {
						type: 'zyxj', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
					}, true)
				}
			},
			zyDetail(_item) {
				this.$bit.router.push('/ctt/res/djzq/yw/detail', {
					type: 'zyxx', //区分资源列表中详细和注销与变更的
					ywxh: this.ywxh,
					djzqxh: _item.djzqxh,
				}, true)
			},
			//注销
			goCancel(_item) {
				console.log('打印待注销数据:', _item)
				this.$zy_querySfql("djzq", _item).then(resp => {
					this.$bit.router.push('/ctt/res/djzq/yw/detail', {
						type: 'zyzx', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
						djzqxh: _item.djzqxh,
					}, true)
				});
			},
			//变更
			goChange(_item) {
				console.log('打印待变更数据:', _item)
				this.$zy_querySfql("djzq", _item).then(resp => {
					this.$bit.router.push('/ctt/res/djzq/change', {
						type: 'zybg', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
						ywdl: this.ywdl,
						item: _item,
					}, true)
				});
			},
			//拆分
			goSplit(_item) {
				this.$zy_querySfql("djzq", _item).then(resp => {
					this.$bit.router.push("/ctt/res/djzq/split", {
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
				if (this.$ctt_checkMerge(selectedItems, "djzq", "djqxh")) {
					let haveRight = false; //资源是否有权利
					await this.$zy_querySfql("djzq", selectedItems).catch(err => {
						haveRight = true;
					});
					if (haveRight) {
						return false;
					}
					this.$store.commit('CTTYw/zy/clearOrigins')
					this.$store.commit('CTTYw/zy/setOrigins', selectedItems)
					this.$bit.router.push('/ctt/res/djzq/merge', {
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
				this.djzqxh = null;
			},
		}
	}
</script>

<style>
</style>
