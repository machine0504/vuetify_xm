<template>
    <v-app>
    <v-container fluid>
        <!--     连接设备   -->
        <v-row>
            <v-col cols="6">
                <v-text-field prefix="联机编号："
                              v-model="machineCode"></v-text-field>
            </v-col>
            <v-col>
                <v-btn color="primary"
                       @click="testServer">连接设备
                </v-btn>
            </v-col>
            {{ip}}
        </v-row>

        <v-row>
            <v-col cols="12">
                <v-btn color="primary"
                       @click="goIndexPage">返回主页
                </v-btn>
            </v-col>
        </v-row>

        <!--    读取身份证信息   -->
        <v-card style="margin-top:20px;">
            <v-row>
                <v-col cols="12">
                    <v-btn color="primary"
                           @click="goIDCardPage">调用读取身份证
                    </v-btn>
                    <v-btn color="primary"
                           class="ml-2"
                           @click="readIDCardInfo">获取身份证信息
                    </v-btn>
                </v-col>
            </v-row>
            <v-row class="mx-6"
                   v-if="pageInfo === 'IDCard'">
                <v-col cols="6">
                    <v-img :src="idCardAvatar"
                           width="100"
                           height="150"></v-img>
                </v-col>
                <v-col cols="6">
                    <v-text-field prefix="姓名："
                                  v-model="idCardName"></v-text-field>
                </v-col>
                <v-col cols="4">
                    <v-text-field prefix="性别："
                                  v-model="idCardSex"></v-text-field>
                </v-col>
                <v-col cols="4">
                    <v-text-field prefix="民族："
                                  v-model="idCardNation"></v-text-field>
                </v-col>
                <v-col cols="4">
                    <v-text-field prefix="出生日期："
                                  v-model="idCardBirth"></v-text-field>
                </v-col>
                <v-col cols="12">
                    <v-text-field prefix="住址："
                                  v-model="idCardAddress"></v-text-field>
                </v-col>
                <v-col cols="12">
                    <v-text-field prefix="身份证号："
                                  v-model="idCardID"></v-text-field>
                </v-col>
                <v-col cols="12">
                    <v-text-field prefix="签发机关："
                                  v-model="idCardDepart"></v-text-field>
                </v-col>
                <v-col cols="12">
                    <v-text-field prefix="有效日期："
                                  v-model="idCardValidTime"></v-text-field>
                </v-col>
            </v-row>
        </v-card>



        <!--    读取签名图片   -->
        <v-card style="margin-top:20px;">
            <v-row>
                <v-col cols="12">
                    <v-btn color="primary"
                           @click="goSignPage">调用签字版
                    </v-btn>
                    <v-btn color="primary"
                           class="ml-2"
                           @click="readSignImg">获取签字图片
                    </v-btn>
                </v-col>
            </v-row>
            <v-row class="mx-6"
                   v-if="pageInfo === 'sign'">
                <v-col cols="6">
                    <v-img :src="signImg"></v-img>
                </v-col>
            </v-row>
        </v-card>



        <!--    高拍仪   -->
        <v-card style="margin-top:20px;">
            <v-row>
                <v-col cols="12">
                    <v-btn color="primary"
                           @click="goCameraPage">调用高拍仪
                    </v-btn>
                    <v-btn color="primary"
                           class="ml-2"
                           @click="readCameraImg">获取图片
                    </v-btn>
                    <v-btn color="primary"
                           class="ml-2"
                           @click="rotateCameraImg">旋转图像
                    </v-btn>
                    <v-btn color="primary"
                           class="ml-2"
                           @click="getCameraDeviceList">获取摄像头列表
                    </v-btn>
                    <v-btn color="primary"
                           class="ml-2"
                           @click="getCameraPreviewSizeList">获取分辨率列表
                    </v-btn>
                </v-col>
            </v-row>
            <v-row class="mx-6"
                   v-if="pageInfo === 'camera'">
                <v-list >
                    摄像头列表：
                    <v-list-item v-for="(item,index) in cameraDeviceList"
                                 :key="index">
                        {{ item }}
                        <v-btn color="primary"
                               x-small
                               @click="useOneCameraDevice(item)">使用
                        </v-btn>
                    </v-list-item>
                </v-list>
                <v-list >
                    分辨率列表：
                    <v-list-item v-for="(item,index) in cameraPreviewSizeList"
                                 :key="index">
                        {{ item }}
                        <v-btn color="primary"
                               x-small
                               @click="useOneCameraPreviewSize(item)">使用
                        </v-btn>
                    </v-list-item>
                </v-list>
                <v-col cols="6">
                    <v-img :src="cameraImg"></v-img>
                </v-col>
            </v-row>
        </v-card>

        <!--    人脸对比    -->
        <v-card style="margin-top:20px;">
            <v-row>
                <v-col cols="12">
                    <v-btn color="primary"
                           @click="goFaceComparePage">调用人脸对比
                    </v-btn>
                    <v-btn color="primary"
                           class="ml-2"
                           @click="readCompareInfo">人脸对比
                    </v-btn>
                </v-col>
            </v-row>
            <v-row class="mx-6"
                   v-if="pageInfo === 'faceCompare'">
                <v-col cols="6">
                    <v-img :src="cameraImg"></v-img>
                </v-col>
            </v-row>
        </v-card>

    </v-container>
    </v-app>
</template>

<script>
import axios from 'axios';
import MachineCodeUtil from './MachineCodeUtil'

export default {
    name: "ext-device-demo",
    data() {
        return {
            machineCode: '',
            ip: '',
            http: null,
            //当前页面
            pageInfo: 'index',
            //身份证信息
            idCardAvatar: '',
            idCardName: null,
            idCardSex: null,
            idCardNation: null,
            idCardBirth: null,
            idCardAddress: null,
            idCardID: null,
            idCardDepart: null,
            idCardValidTime: null,
            //高拍仪信息
            cameraImg: '',
            cameraDeviceList: [],
            cameraPreviewSizeList: [],
            //签字版信息
            signImg: '',
        }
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
    methods: {
        //发送请求进入人脸对比页面
        goFaceComparePage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/FaceCompare')).then(data => {
                    this.$message.info(data)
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
                this.http.get(this.getServerUrl('/faceCompare')).then(respData => {
                    this.$message.success(respData)
                    this.pageInfo = 'faceCompare'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },




        //发送请求进入高拍仪页面
        goCameraPage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/UVCCamera')).then(data => {
                    this.$message.info(data)
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //读取高拍仪第一张图片，回显
        readCameraImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/camera/getImg')).then(respData => {
                    this.cameraImg = this.base64ToUrl(respData.img)
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },



        //高拍仪旋转预览图像
        rotateCameraImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/rotateCamera')).then(respData => {
                    this.$message.success("已旋转")
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },

        //高拍仪 获取摄像头列表
        getCameraDeviceList() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/cameraList')).then(respData => {
                    this.$message.success("列表获取成功")
                    this.cameraDeviceList = respData.list;
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },

        //高拍仪 设置使用的摄像头
        useOneCameraDevice(deviceName) {
            if (this.ip && this.machineCode) {
                //将deviceName中的 去除特殊字符
                deviceName = deviceName.replace(/\//g,'')
                this.http.get(this.getServerUrl('/useCamera/' + deviceName)).then(respData => {
                    this.$message.success("摄像头已切换")
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },



        //高拍仪 获取摄像分辨率列表
        getCameraPreviewSizeList() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/cameraPreviewSizeList')).then(respData => {
                    this.$message.success("列表获取成功")
                    this.cameraPreviewSizeList = respData.list;
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },

        //高拍仪 设置使用的摄像头分辨率
        useOneCameraPreviewSize(previewSize) {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/useCameraPreviewSize/' + previewSize)).then(respData => {
                    this.$message.success("摄像头分辨率已切换")
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },


        //发送请求进入签字版页面
        goSignPage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/sign')).then(respData => {
                    this.$message.info(respData)
                    this.pageInfo = 'sign'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //读取签名图片，回显
        readSignImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/signImg')).then(respData => {
                    console.log('signImage', respData)
                    this.signImg = this.base64ToUrl(respData.img)
                    this.pageInfo = 'sign'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },


        //发送请求进入身份证读取页面
        goIDCardPage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/IDCard')).then(respData => {
                    this.$message.info(respData)
                    this.pageInfo = 'IDCard'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },
        //读取身份信息，回显
        readIDCardInfo() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/IDCardInfo')).then(respData => {
                    let idCardInfo = respData
                    this.idCardName = idCardInfo.name
                    this.idCardSex = idCardInfo.sex
                    this.idCardNation = idCardInfo.nation
                    this.idCardBirth = idCardInfo.birth
                    this.idCardAddress = idCardInfo.address
                    this.idCardID = idCardInfo.id
                    this.idCardDepart = idCardInfo.depart
                    this.idCardValidTime = idCardInfo.validityTime
                    this.idCardAvatar = this.base64ToUrl(idCardInfo.avatar)
                    this.pageInfo = 'IDCard'
                }).catch(err => {
                    this.$message.error(err)
                })


            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },

        //发送请求进主页
        goIndexPage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/index')).then(respData => {
                    this.$message.info(respData)
                    this.pageInfo = 'index'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },

        //验证app的可访问性
        testServer() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/deviceInfo')).then(respData => {
                    this.$message.info(respData)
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
        }

    },
    created() {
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
    }
}
</script>

<style scoped>

</style>
