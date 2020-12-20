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
				<!-- 现房已网签 权利人-->
				<template v-if="(gr.grlb=='受让方'||gr.grlb=='抵押权人'||gr.grlb=='承租方'||gr.grlb=='限制方')&&ywq">
					<v-card class="pt-6" outlined v-if="gr.qllb == config.qllb">
						<v-btn v-if="ywbh&&config.hdwzh=='首活动'&&editAble&&canAddQlr" title="签名" class="search-btn mb-2 ml-2" large color="primary" @click="goSignPage0(gr)"><v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-fountain-pen-tip</v-icon>签名</v-btn>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled required auto-grow label="角色" v-model="gr.grlb"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled required auto-grow label="全称" v-model="gr.grqch"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled required auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled required auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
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
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('铜陵')!=-1&&config.hdczqllb.indexOf('所有权')!=-1&&config.hdbgdnr.indexOf('转移')!=-1">
									<template v-if="config.hdwzh == '首活动' && editAble">
										<bit-input required auto-grow label="住房套次" v-model="gr.jtzfts" :rules="formRules.NOEmpty"></bit-input>
									</template>
									<template v-else>
										<bit-input required disabled auto-grow label="住房套次" v-model="gr.jtzfts" :rules="formRules.NOEmpty"></bit-input>
									</template>
								</v-col>
								<!-- 家庭信息 -->
								<my-home :data="gr" v-if="(gr.grlb === '出让方' || gr.grlb === '受让方') && jtinfo !== 0 && isshow && config.llywmc.indexOf('存量房转移') !== -1" :ydgr="grData" :editAble="config.hdwzh=='首活动'&&editAble"></my-home>
								<!-- 承诺书 -->
								<!-- <my-cn :data="gr" v-if="(gr.grlb === '出让方' || gr.grlb === '受让方') && jtinfo !== 0 && isshow && config.llywmc.indexOf('存量房转移') !== -1" :editAble="config.hdwzh=='首活动'&&editAble"></my-cn> -->
							</v-row>
						</v-card-text>
					</v-card>
				</template>
				<!-- 其他 将登人-->
				<template v-else>
					<v-card class="pt-6" outlined v-if="gr.qllb == config.qllb">
						<v-btn v-if="config.hdwzh=='首活动'&&editAble&&canAddQlr" title="读取身份证" class="search-btn mb-2 ml-2" large color="primary" @click="dqspz(index)"><v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-smart-card-reader-outline</v-icon>读取身份证</v-btn>
						<v-btn v-if="ywbh&&config.hdwzh=='首活动'&&editAble&&canAddQlr" title="签名" class="search-btn mb-2 ml-2" large color="primary" @click="goSignPage0(gr)"><v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-fountain-pen-tip</v-icon>签名</v-btn>
						<v-btn v-if="config.hdwzh=='首活动'&&editAble&&canAddQlr" title="移除" class="del-btn" depressed text color="error"  @click="delGrFn(gr)">
							<v-icon size="36">mdi-minus-circle</v-icon>
						</v-btn>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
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
										<bit-input required auto-grow label="全称" v-model="gr.grqch" :rules="formRules.NOEmpty"></bit-input>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="全称" v-model="gr.grqch"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-select required auto-grow label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
									</template>
									<template v-else>
										<bit-input disabled required auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="config.hdwzh=='首活动'&&editAble">
										<bit-input required auto-grow label="证件号码" v-model="gr.zjhm" :rules="formRules.NOEmpty"></bit-input>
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
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('铜陵')!=-1&&config.hdczqllb.indexOf('所有权')!=-1&&config.hdbgdnr.indexOf('转移')!=-1">
									<template v-if="config.hdwzh == '首活动' && editAble">
										<bit-input required auto-grow label="住房套次" v-model="gr.jtzfts" :rules="formRules.NOEmpty"></bit-input>
									</template>
									<template v-else>
										<bit-input required disabled auto-grow label="住房套次" v-model="gr.jtzfts" :rules="formRules.NOEmpty"></bit-input>
									</template>
								</v-col>
								<!-- 家庭信息 -->
								<my-home :data="gr" v-if="(gr.grlb === '出让方' || gr.grlb === '受让方') && jtinfo !== 0 && isshow && config.llywmc.indexOf('存量房转移') !== -1" :ydgr="grData" :editAble="config.hdwzh=='首活动'&&editAble"></my-home>
								<!-- 承诺书 -->
								<!-- <my-cn :data="gr" v-if="(gr.grlb === '出让方' || gr.grlb === '受让方') && jtinfo !== 0 && isshow && config.llywmc.indexOf('存量房转移') !== -1" :editAble="config.hdwzh=='首活动'&&editAble"></my-cn> -->
							</v-row>
						</v-card-text>
					</v-card>
				</template>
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
		<v-dialog
		v-model="dialogSign0"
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
				@click="goSignPage"
			>
				确定
			</v-btn>
			<v-btn
				color="green darken-1"
				text
				@click="dialogSign0 = false"
			>
				取消
			</v-btn>
			</v-card-actions>
		</v-card>
		</v-dialog>
		<v-dialog
		v-model="dialogSign"
		persistent
		width="600"
		>
		<v-card>
			<v-card-title class="headline">
			</v-card-title>
			<v-card-text>
			<v-row>
				<v-col cols="12">
					<!-- <v-btn color="primary"
						class="ml-2"
						@click="goIndexPage">返回主页
					</v-btn> -->
					<v-btn color="primary"
						class="ml-2"
						@click="readSignImg">读取签字图片
					</v-btn>
					<v-btn color="primary"
						class="ml-2"
						@click="clearSignImg">清空
					</v-btn>
				</v-col>
			</v-row>
			<v-row class="mx-6"
				v-if="pageInfo === 'sign'">
				<v-col cols="6">
					<v-img :src="signImg"></v-img>
				</v-col>
			</v-row>
			</v-card-text>
			<v-card-actions>
			<v-spacer></v-spacer>
			<v-btn
				color="green darken-1"
				text
				@click="signOk"
			>
				确定
			</v-btn>
			<v-btn
				color="green darken-1"
				text
				@click="dialogSign = false"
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
import {updateContractContent} from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'jd-gr',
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
		ywbh: {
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
		// myCn:()=>import('../components/cn')
	},
	data() {
		return {
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			versionType:window.baseConfig.versionType,
			formRules,
			grData: [],
			grlbOpts: [],
			isshow: true,
			editable:true,
			dialogSign0:false,
			dialogSign:false,
			grInfo:{},
			singBase64:'',
			signImg: '',


			dialogDuQu:false,
			dialog1:false,
            machineCode: '',
            ip: '',
			http: null,
			pageInfo: 'index',
			index:0,
			ywq:false
		};
	},
	async created() {
		//判断是否是现房
		console.log(77755522,this.config)
		if(this.config.llywmc.indexOf('商品现房转移')!=-1&&this.config.type=='hascontract'){
			this.ywq = true;
		}else{
			this.ywq = false;
		}
		this.grData = this.data;
		await this.getGrlbDicFn(this.config);
		if(this.config.hdwzh!='首活动'){
			this.editable = false;
		}
		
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
		data:{
		    handler(nVal, oVal) {
			this.grData = nVal;
		    },
		    deep:true
		},
        machineCode(val) {
			if(val){
				this.ip = MachineCodeUtil(val)
				if (this.ip) {
						window.localStorage.setItem('ext-device-code', val)
				}
			}  
        }
	},
	methods: {
        //清空签字版
        clearSignImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/clearSign')).then(respData => {
					this.signImg = "";
                    this.$message.success("已清空")
                    this.pageInfo = 'sign'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
		signOk(){
			//将签名图片传给后台
			this.$http.post(
					'/file/upload',
					{
						zjxh: 15,
						ywbh: this.ywbh,
						zjmc: '电子签名',
						ywmcxh: -1,
						czzt: this.grInfo.grqch,
						czztdm: this.grInfo.zjhm,
						imgdata: this.singBase64,
						suffix: 'png'
					},
					{
						bitload: false
					}
				)
				.then(res => {
					this.$message.success("签名成功！")
					this.dialogSign = false;
					updateContractContent(this.ywbh);//更新合同
				});
		},
		goSignPage0(gr){//输入链接码窗口
			this.signImg = "";
			this.grInfo = gr;
			// this.dialogSign0 = true;
			this.goSignPage();
		},
		//发送请求进入签字版页面
		goSignPage(){
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/index')).then(respData => {//先进入主界面
                    this.pageInfo = 'index'
					this.http.get(this.getServerUrl('/device2/sign2')).then(respData => {
						this.pageInfo = 'sign'
						this.$message.info("调用成功请签名")
						this.dialogSign0 = false;
						this.dialogSign = true;
					})
                }).catch(err => {
					this.$message.error('连接失败，请重新连接！')
					this.dialogSign0 = true;
                })
            } else {
				this.$message.error('请输入正确的连接码！')
				this.dialogSign0 = true;
            }
		},
        //读取签名图片，回显
        readSignImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/signImg')).then(respData => {
					console.log('signImage', respData)
					this.singBase64 = respData.img;
					this.signImg = this.base64ToUrl(respData.img)
                    this.pageInfo = 'sign'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
		},
        //将base64字符串转换位url
        base64ToUrl(base64, type = 'image/jpeg') {
            let imgBytes = window.atob(base64)
            let ab = new ArrayBuffer(imgBytes.length);
            // 生成视图（直接针对内存）：8位无符号整数，长度1个字节
            let ia = new Uint8Array(ab);

            for (let i = 0; i < imgBytes.length; i++) {
                ia[i] = imgBytes.charCodeAt(i);
            }

            return URL.createObjectURL(new Blob([ab], {
                type,
            }))
		},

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
                    this.pageInfo = 'index'
					this.http.get(this.getServerUrl('/device2/IDCard')).then(respData => {
						this.$message.info("读取成功点击识别")
						this.pageInfo = 'IDCard'
						this.dialog1 = false;
						this.dialogDuQu = true;
					})
                }).catch(err => {
					this.$message.error('连接失败，请重新连接！')
					this.dialog1 = true;
                })
            } else {
				this.$message.error('请输入正确的连接码！')
				this.dialog1 = true;
            }
		},
		dqspz(index){
			this.index = index;
			// this.dialog1 = true;
			this.srOk();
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
				grlb: this.grlbOpts[0].dicKey,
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
				jtcy:[],
				sfyx: '1'
			};
			this.grData.unshift(rObj);
			await this.$loading.hide();
		},
		//获取getGrlbDic
		async getGrlbDicFn(data) {
			data.sfyd = '将登';
			await this.$api.getGrlbDic(data).then(res => {
				if(this.ywq){
					this.grlbOpts = res.filter(item => {
						if (item.dicKey != '受让方' && item.dicKey != '抵押权人' && item.dicKey != '承租方' && item.dicKey != '限制方') {
							return item;
						}
					});
					console.log(this.grlbOpts)
				}else{
					this.grlbOpts = res;
				}
			});
		},
		//添加人
		async addGrFn() {
			await this.$loading.show();
			let rObj = {
				qllb: this.config.qllb,
				grlb: this.grlbOpts[0].dicKey,
				grqch: '',
				zjlb: '居民身份证',
				zjhm: '',
				lxdh: '',
				hj: '',
				wxno: '',
				dz: '',
				mz: '',
				gj: '',
				sshy: '',
				fzjg: '',
				jtcy:[],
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
	position: relative;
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
