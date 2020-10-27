<template>
	<!-- 人 -->
	<div class="modules-div">
		<div class="bit-title">
			<bit-title :title="title">
				<template slot="btn" v-if="config.hdwzh=='首活动'&&editAble&&canAddQlr">
					<id-card-read-tl btnType="1" @read="idCardReadTlFn"></id-card-read-tl>
					<v-btn title="添加" class="add-btn" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
				</template>
			</bit-title>
		</div>
		<template v-if="grData.length == 0">
			<div class="modules-content"></div>
		</template>
		<template v-if="grData.length > 0">
			<div class="modules-content" v-for="(gr, index) in grData" :key="'index2_' + index">
				<v-card class="pt-6" outlined v-if="gr.qllb == config.qllb">
					<v-btn title="读取身份证" class="search-btn mb-2 ml-2" large color="primary" @click="dqspz(index)"><v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-smart-card-reader-outline</v-icon>读取身份证</v-btn>
					<v-btn  title="移除" class="del-btn" v-if="config.hdwzh=='首活动'&&editAble && gr.grlb != '出让方' && gr.grlb != '抵押人' && gr.grlb != '出租方' && gr.grlb != '被限制方'" depressed text color="error" @click="delGrFn(gr)">
						<v-icon size="36">mdi-minus-circle</v-icon>
					</v-btn>
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<template v-if="gr.grlb == '出让方' || gr.grlb == '抵押人' || gr.grlb == '出租方' || gr.grlb == '被限制方'">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled  auto-grow label="角色" v-model="gr.grlb" ></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
									<!-- <bit-select disabled auto-grow label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue"></bit-select> -->
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-input required auto-grow label="联系电话" v-model="gr.lxdh" :rules="formRules.NOEmpty"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="联系电话" v-model="gr.lxdh"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-input auto-grow label="微信号" v-model="gr.wxno"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled auto-grow label="微信号" v-model="gr.wxno"></bit-input>
									</template>
								</v-col>
							</template>
							<template v-else>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-select required auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" @change="grlbChangeFn($event, gr)" itemValue="dicKey" itemText="dicValue"></bit-select>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="角色" v-model="gr.grlb"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-input required auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-select required auto-grow label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue"></bit-select>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-input required auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-input required auto-grow label="联系电话" v-model="gr.lxdh" :rules="formRules.NOEmpty"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="联系电话" v-model="gr.lxdh"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-input auto-grow label="微信号" v-model="gr.wxno"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled auto-grow label="微信号" v-model="gr.wxno"></bit-input>
									</template>
								</v-col>
							</template>
							<!-- 家庭信息 -->
							<my-home :data="gr" v-if="(gr.grlb === '出让方' || gr.grlb === '受让方') && jtinfo !== 0 && isshow && config.llywmc.indexOf('存量房转移') !== -1" :ydgr="grData" :editAble="config.hdwzh=='首活动'&&editAble"></my-home>
							<!-- 承诺书 -->
							<!-- <my-cn :data="gr" v-if="(gr.grlb === '出让方' || gr.grlb === '受让方') && jtinfo !== 0 && isshow && config.llywmc.indexOf('存量房转移') !== -1" :editAble="config.hdwzh=='首活动'&&editAble"></my-cn> -->
						</v-row>
					</v-card-text>
				</v-card>
			</div>
		</template>


    <v-dialog
      v-model="dialog1"
      persistent
      width="600"
    >
      <v-card>
        <v-card-title class="headline">
          请输入一体机上面的联机编号
        </v-card-title>
        <v-card-text>
			<v-row>
				<v-col cols="12">
					<v-text-field prefix="联机编号："
								v-model="machineCode"></v-text-field>
				</v-col>
			</v-row>	
		</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="green darken-1"
            text
            @click="srOk"
          >
            确定
          </v-btn>
          <v-btn
            color="green darken-1"
            text
            @click="dialog1 = false"
          >
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog
      v-model="dialogDuQu"
      persistent
      width="600"
    >
      <v-card>
        <v-card-title class="headline">
        </v-card-title>
        <v-card-text>
			点击读取身份证
		</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="green darken-1"
            text
            @click="duquSFZOk"
          >
            读取身份证
          </v-btn>
          <v-btn
            color="green darken-1"
            text
            @click="dialogDuQu = false"
          >
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

	</div>
</template>
<script>
import axios from 'axios';
import MachineCodeUtil from '@/pages/ext-device/MachineCodeUtil'

import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'yd-gr',
	props: {
		config: {
			type: Object,
			default: () => {
				return {};
			}
		},
		data: {
			type: Array,
			default: () => {
				return [];
			}
		},
		title: {
			type: String,
			default: ''
		},
		jtinfo: {
			type: Number,
			default: 1
		},
		editAble:{
			type:Boolean,
			default:true
		},
		canAddQlr:{
			type:Boolean,
			default:true
		}
	},
	components: {
		idCardReadTl:()=>import('../components/idCardReadTl'),
		myHome: () => import('../components/myhome'),
		// myCn: () => import('../components/cn')
	},
	data() {
		return {
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			formRules,
			grData: [],
			grlbOpts: [],
			isshow: true,


			dialogDuQu:false,
			dialog1:false,
            machineCode: '',
            ip: '',
			http: null,
			pageInfo: 'index',
			index:0,
		};
	},
	async created() {
		this.grData = this.data;
		await this.getGrlbDicFn(this.config);


        this.http = axios.create()
        this.http.interceptors.request.use( config => {
           config.headers['Content-Type'] = 'text/plain'
            if(config.method === 'post'){
                config.data = JSON.stringify(config.data)
            }
            return config
        },error => {
            return Promise.reject(error)
        })
        this.http.interceptors.response.use(async response => {
            console.log(response)
            let res = response.data
            if (res.type == 'success') {
                console.log(res)
                return Promise.resolve(res.data);
            } else {
                console.log(res.msg)
                return Promise.reject(res.msg)
            }
        }, error => Promise.reject(error))
        this.machineCode = window.localStorage.getItem('ext-device-code')
	},
	watch: {
		data(nVal, oVal) {
			this.grData = nVal;
		},
        machineCode(val) {
            this.ip = MachineCodeUtil(val)
            if (this.ip) {
                window.localStorage.setItem('ext-device-code', val)
            }
        }
	},
	methods: {
		duquSFZOk(){
			this.http.get(this.getServerUrl('/IDCardInfo')).then(respData => {
				let idCardInfo = respData;
				console.log(idCardInfo);
				this.grData[this.index].grqch = idCardInfo.name;
				this.grData[this.index].zjhm = idCardInfo.id;
				this.pageInfo = 'IDCard'
				this.dialogDuQu = false;
			}).catch(err => {
				this.$message.error(err)
			})
		},
		srOk(){
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/index')).then(respData => {
                    this.$message.info(respData)
                    this.pageInfo = 'index'
					this.http.get(this.getServerUrl('/device2/IDCard')).then(respData => {
						this.$message.info("读取成功点击识别")
						this.pageInfo = 'IDCard'
						this.dialog1 = false;
						this.dialogDuQu = true;
					}).catch(err => {
						this.$message.error(err)
					})
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
		},
		dqspz(index){
			this.index = index;
			this.dialog1 = true;
		},
        //拼接URL
        getServerUrl(url) {
            return `http://${this.ip}:8795${url}`
		},


		//读卡器
		async idCardReadTlFn(res){
			await this.$loading.show();
			let rObj = {
				qllb: this.config.qllb,
				grlb: '',
				grqch: res.partyName,
				zjlb: '居民身份证',
				zjhm: res.certNumber,
				lxdh: '',
				hj: '',
				wxno: '',
				dz: res.certAddress,
				mz: res.nation,
				gj: '',
				sshy: '',
				fzjg: res.certOrg,
				sfyx: '1'
			};
			this.grData.unshift(rObj);
			await this.$loading.hide();
		},
		//获取getGrlbDic
		async getGrlbDicFn(data) {
			data.sfyd = '已登';
			await this.$api.getGrlbDic(data).then(res => {
				this.grlbOpts = res.filter(item => {
					if (item.dicKey != '出让方' && item.dicKey != '抵押人' && item.dicKey != '出租方' && item.dicKey != '被限制方') {
						return item;
					}
				});
			});
		},
		//添加人
		async addGrFn() {
			await this.$loading.show();
			let rObj = {
				qllb: this.config.qllb,
				grlb: '',
				grqch: '',
				zjlb: '',
				zjhm: '',
				lxdh: '',
				hj: '',
				wxno: '',
				dz: '',
				mz: '',
				gj: '',
				sshy: '',
				fzjg: '',
				sfyx: '1'
			};
			this.grData.unshift(rObj);
			await this.$loading.hide();
		},
		//删除人
		async delGrFn(gr) {
			await this.$loading.show();
			gr.sfyx = '0';
			this.grData.splice(this.grData.findIndex(val => val.sfyx && val.sfyx === '0'), 1);
			await this.$loading.hide();
		},
		//权力改变
		async grlbChangeFn(e, gr) {
			gr.qllb = this.config.qllb;
			gr.grlb = e;
		}
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
}
.zj-title {
	padding: 0 10px;
	color: #999;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn {
	position: absolute;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
