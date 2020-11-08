<template>
  <div v-if="faceSuccess2 == 'yes'">
      <!--    人脸对比    -->
		<v-dialog
		v-model="dialogFace"
		persistent
		width="600"
		>
		<v-card>
			<v-card-title class="headline">
			拍摄身份证后点击人脸对比
			</v-card-title>
			<v-card-text>
				<v-row>
					<v-col cols="12">
                        <!-- <v-btn color="primary"
                                @click="goSignPage0">进入人脸对比页面
                        </v-btn> -->
                        <v-btn color="primary"
                                class="ml-2"
                                @click="takePicOnFaceCompare">拍摄身份证
                        </v-btn>
                        <v-btn color="primary"
                                class="ml-2"
                                @click="readCompareInfo">人脸对比
                        </v-btn>
					</v-col>
				</v-row>	
			</v-card-text>
			<v-card-actions>
			<v-spacer></v-spacer>
			<v-btn
				color="green darken-1"
				text
				@click="dialogFace = false"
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
				@click="goFaceComparePage"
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
  export default {
    name: 'face',
    data () {
      return {
        dialogFace:false,
        dialogSign:false,
        pageInfo: 'index',
        machineCode: '',
        faceSuccess2:'no',
      }
    },
    props:{
		faceSuccess: {
			type: String,
			default: 'no'
		},
    },
    watch: {
      machineCode(val) {
        if(val){
          this.ip = MachineCodeUtil(val)
          if (this.ip) {
              window.localStorage.setItem('ext-device-code', val)
          }
        }  
      }
    },
    created(){
        this.faceSuccess2 = this.faceSuccess;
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
        this.goSignPage0();
    },
    methods: {
        goSignPage0(){//输入链接码窗口
        //   this.dialogSign = true;
            this.goFaceComparePage();
        },
        //发送请求进入人脸对比页面
        goFaceComparePage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/index')).then(respData => {//先进入主界面
                    this.pageInfo = 'index'
                    this.http.get(this.getServerUrl('/device2/FaceCompare')).then(data => {//进入人脸对比页面
                        this.$message.info("调用成功")
                        this.pageInfo = 'faceCompare'
                        this.dialogSign = false;
                        this.dialogFace = true;
                    })
                }).catch(err => {
                    this.$message.error('连接失败，请重新连接！')
                    this.dialogSign = true;
                })
            } else {
                this.$message.error('请输入正确的连接码！')
                this.dialogSign = true;
            }
        },
        //人脸对比，获取摄像头图片（拍摄身份证）
        takePicOnFaceCompare() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/faceCompare/photo')).then(respData => {
                    this.$message.success('获取成功')
                    this.pageInfo = 'faceCompare'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //人脸对比，获取图片对比结果
        readCompareInfo() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/faceCompare/result')).then(respData => {
                    this.pageInfo = 'faceCompare'
                    if(respData.result > 30){
                        this.$message.success('成功！')
                        // this.faceSuccess2 = "yes";
                        this.dialogFace = false;
                    }else{
                        this.$message.info('对比失败！')
                    }
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //拼接URL
        getServerUrl(url) {
            return `http://${this.ip}:8795${url}`
		    },
    },
  }
</script>