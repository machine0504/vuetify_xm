<template>
    <v-container>
        <v-btn fab dark style="position:fixed;z-index:999;top:100px;right:20px;" color="#fa9d32" @click="openList">
            <v-icon dark>mdi-laptop-mac</v-icon>
        </v-btn>
        <v-dialog v-model="dialogDevice" max-width="80%">
            <v-card class="pa-4">
                <!--     连接设备   -->
                <v-row align="center" justify="center">
                    <v-col cols="6">
                        <v-text-field prefix="联机编号："
                                    v-model="machineCode"></v-text-field>
                    </v-col>
                    <v-col>
                        <v-btn color="primary"
                            @click="testServer">连接设备
                        </v-btn>
                        <v-btn color="primary"
                            class="ml-2"
                            @click="goIndexPage">返回主页
                        </v-btn>
                    </v-col>
                </v-row>


                <!-- <v-btn style="" color="primary"
                    @click="test">test
                </v-btn> -->

                <!--    高拍仪   -->
                <v-card style="margin-top:20px;" class="pa-2">
                    <v-row align="center" justify="center">
                        <v-col cols="12" style="color:#fa9d32;">
                            高拍仪
                            <v-btn color="#fa9d32"
                                style="float:right;color:#fff;"
                                @click="goCameraPage">调用高拍仪
                            </v-btn>
                        </v-col>
                        <v-col cols="6">
                            <bit-select v-model="zjWjxh" label="证件列表" :items="zjlistData" itemValue="wjxh" itemText="wjmc"/>
                        </v-col>
                        <v-col cols="6">
                            <v-btn color="primary"
                                style="float:right;"
                                @click="readCameraFirstImg">拍照
                            </v-btn>
                            <v-btn color="primary"
                                style="float:right;margin-right:10px;"
                                @click="getCameraDeviceList">获取摄像头列表
                            </v-btn>
                        </v-col>
                    </v-row>
                    <v-row class="mx-6" v-if="pageInfo === 'camera'">
                        <v-btn 
                            style="margin-right:10px;"
                            v-for="(item,index) in cameraDeviceList"
                            :key="index"
                            color="primary"
                            x-small
                            @click="useOneCameraDevice(item)"><span>摄像头{{index+1}}</span>
                        </v-btn>
                        <v-col cols="12">
                            <v-col style="display:inline-block;" cols="3" lg="2" xl="1" v-for="(item1, index1) in zjItem.uploadList" :key="index1">
                                <v-img
                                :src="item1.zjlj"
                                @click="previewImg(zjItem.uploadList,index1)"
                                v-if="item1.zjlj"
                                width="120"
                                height="120"
                                class=""
                                >
                                </v-img>
                                <v-row justify="center">
                                <v-col>
                                    <v-img
                                    style="cursor: pointer;"
                                    src="./deleteerr.png"
                                    width="25"
                                    height="25"
                                    @click="deleteImg($event, item1)"
                                    ></v-img>
                                </v-col>
                                </v-row>
                            </v-col>
                        </v-col>
                    </v-row>
                </v-card>


                <!--    合同预览    -->
                <v-card style="margin-top:20px;" class="pa-2">
                    <v-row>
                        <v-col cols="12" style="color:#fa9d32;">
                            合同预览
                            <!-- <v-btn color="#fa9d32"
                                style="float:right;color:#fff;"
                                @click="goAlivePage">调用活体识别
                            </v-btn> -->
                        </v-col>
                        <v-col cols="12">
                            <v-btn color="primary"
                                class="ml-2"
                                v-for="(ht,index2) in htwh"
                                :key="index2"
                                @click="lookHt(ht)">{{ht.mc}}
                            </v-btn>
                        </v-col>
                    </v-row>
                </v-card>

                <!--    读取签名图片   -->
                <v-card style="margin-top:20px;" class="pa-2">
                    <v-row>
                        <v-col cols="12" style="color:#fa9d32;">
                            签名
                            <v-btn color="#fa9d32"
                                style="float:right;color:#fff;"
                                @click="goSignPage">调用签字版
                            </v-btn>
                        </v-col>
                        <v-col cols="6">
                            <bit-select v-model="signZjhm" label="人员列表" :items="userData" itemValue="zjhm" itemText="grqch"/>
                        </v-col>
                        <v-col cols="6">
                            <v-btn color="primary"
                                class="ml-2"
                                style="float:right;"
                                @click="signOk">确定
                            </v-btn>
                            <v-btn color="primary"
                                class="ml-2"
                                style="float:right;"
                                @click="clearSignImg">清空
                            </v-btn>
                            <v-btn color="primary"
                                class="ml-2"
                                style="float:right;"
                                @click="readSignImg">获取签字图片
                            </v-btn>
                        </v-col>
                    </v-row>
                    <v-row class="mx-6"
                        v-if="pageInfo === 'sign'">
                        <v-col cols="6">
                            <v-img :src="signImg" height="240"></v-img>
                        </v-col>
                    </v-row>
                </v-card>

                <!--    读取身份证信息   -->
                <v-card style="margin-top:20px;" class="pa-2">
                    <v-row>
                        <v-col cols="12" style="color:#fa9d32;">
                            读取身份证
                            <v-btn color="#fa9d32"
                                style="float:right;color:#fff;"
                                @click="goIDCardPage">调用读取身份证
                            </v-btn>
                        </v-col>
                        <v-col cols="12">
                            <v-btn color="primary"
                                @click="readIDCardInfo">获取身份证信息
                            </v-btn>
                        </v-col>
                    </v-row>
                    <v-row class="mx-6" v-if="pageInfo === 'IDCard'">
                        <v-col cols="12">
                            <v-img :src="idCardAvatar"
                                width="100"
                                height="100"></v-img>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="姓名" v-model="idCardName"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="性别" v-model="idCardSex"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="民族" v-model="idCardNation"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="出生日期" v-model="idCardBirth"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="住址" v-model="idCardAddress"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="身份证号" v-model="idCardID"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="签发机关" v-model="idCardDepart"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="有效日期" v-model="idCardValidTime"></bit-input>
                        </v-col>
                    </v-row>
                </v-card>


                <!--    活体识别    -->
                <v-card style="margin-top:20px;" class="pa-2">
                    <v-row>
                        <v-col cols="12" style="color:#fa9d32;">
                            活体识别
                            <v-btn color="#fa9d32"
                                style="float:right;color:#fff;"
                                @click="goAlivePage">调用活体识别
                            </v-btn>
                        </v-col>
                        <v-col cols="12">
                            <v-btn color="primary"
                                class="ml-2"
                                @click="readAliveDetectInfo">检测
                            </v-btn>
                        </v-col>
                    </v-row>
                </v-card>
                
                <!--    人脸对比    -->
                <v-card style="margin-top:20px;" class="pa-2">
                    <v-row>
                        <v-col cols="12" style="color:#fa9d32;">
                            人脸对比
                            <v-btn color="#fa9d32"
                                style="float:right;color:#fff;"
                                @click="goFaceComparePage">调用人脸对比
                            </v-btn>
                        </v-col>
                        <v-col cols="12">
                            <v-btn color="primary"
                                @click="takePicOnFaceCompare">拍摄身份证
                            </v-btn>
                            <v-btn color="primary"
                                class="ml-2"
                                @click="readCompareInfo">人脸对比
                            </v-btn>
                            <v-btn color="primary"
                                class="ml-2"
                                @click="getCameraDeviceListOnFaceCompare">获取摄像头列表
                            </v-btn>
                            <v-btn color="primary"
                                class="ml-2"
                                @click="getCameraPreviewSizeListOnFaceCompare">获取分辨率列表
                            </v-btn>
                        </v-col>
                    </v-row>
                    <v-row class="mx-6"
                        v-if="pageInfo === 'faceCompare'">
                        <v-list >
                            摄像头列表：
                            <v-list-item v-for="(item,index) in faceCompareCameraDeviceList"
                                        :key="index">
                                {{ item }}
                                <v-btn color="primary"
                                    x-small
                                    @click="useOneCameraDeviceOnFaceCompare(item)">使用
                                </v-btn>
                            </v-list-item>
                        </v-list>
                        <v-list >
                            分辨率列表：
                            <v-list-item v-for="(item,index) in faceCompareCameraPreviewSizeList"
                                        :key="index">
                                {{ item }}
                                <v-btn color="primary"
                                    x-small
                                    @click="useOneCameraPreviewSizeOnFaceCompare(item)">使用
                                </v-btn>
                            </v-list-item>
                        </v-list>
                    </v-row>
                </v-card>
            </v-card>

        </v-dialog>
    </v-container>
</template>

<script>
import axios from 'axios';
import MachineCodeUtil from '@/pages/ext-device/MachineCodeUtil'
import {updateContractContent} from '@/pages/ctt/ht/edit-contract/update-contract-behind';
export default {
    name: "ext-device-demo",
    data() {
        return {
            dialogDevice:false,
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
            cameraBase64:'',
            cameraDeviceList: [],
            cameraPreviewSizeList: [],
            //人脸对比
            faceCompareCameraDeviceList: [],
            faceCompareCameraPreviewSizeList: [],
            //签字版信息
            signImg: '',
            // 证件列表
            zjlistData:[],
            zjWjxh:null,
            zjItem:{},
            userData:[],
            signZjhm:'',
            singBase64:'',
            cameraOk:false,//高拍仪调用是否成功
        }
    },
    props:{
        htwh:{
            type:Array,
        },
		config: {
			type: Object,
			default: () => {
				return {};
			}
		},
        jdGrData:{
            type:Array,
			default: () => {
				return [];
			}
        },
        ydGrData:{
            type:Array,
			default: () => {
				return [];
			}
        },
        zjlbDataYtj:{
            type:Array
        },
        ywbh:{
            type:[String,Number],
            default: null,
        },
    },
    watch: {
        zjlbDataYtj:{
            handler(val){
                this.zjlistData = this.zjlbDataYtj;
                for(let i = 0;this.zjlistData.length>i;i++){
                    if(this.zjlistData[i].wjxh == this.zjWjxh){
                        this.zjItem = JSON.parse(JSON.stringify(this.zjlistData[i]));
                    }
                }
            },
            //递归监听zjlbDataYtj的变化
            deep:true
        },
        jdGrData:{
            handler(val){
                this.userData = [];
                for(let i = 0;this.jdGrData.length > i; i++){
                    if(this.jdGrData[i].qllb == this.config.qllb){
                        this.userData.push(this.jdGrData[i]);
                    }
                }
                for(let i = 0;this.ydGrData.length > i; i++){
                    if(this.ydGrData[i].qllb == this.config.qllb){
                        this.userData.push(this.ydGrData[i]);
                    }
                }
            },
            //递归监听zjlbDataYtj的变化
            deep:true
        },
        ydGrData:{
            handler(val){
                this.userData = [];
                for(let i = 0;this.jdGrData.length > i; i++){
                    if(this.jdGrData[i].qllb == this.config.qllb){
                        this.userData.push(this.jdGrData[i]);
                    }
                }
                for(let i = 0;this.ydGrData.length > i; i++){
                    if(this.ydGrData[i].qllb == this.config.qllb){
                        this.userData.push(this.ydGrData[i]);
                    }
                }
            },
            //递归监听zjlbDataYtj的变化
            deep:true
        },
        zjWjxh(val){
            for(let i = 0;this.zjlistData.length>i;i++){
                if(this.zjlistData[i].wjxh == val){
                    this.zjItem = JSON.parse(JSON.stringify(this.zjlistData[i]));
                }
            }
        },
        signZjhm(val){
            this.signImg = '';
            this.singBase64 = '';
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
        test(){
            console.log("jdGrData===");
            console.log(this.jdGrData);
            console.log("ydGrData===");
            console.log(this.ydGrData);
            console.log("userData===");
            console.log(this.userData);
        },
        //查看合同
        lookHt(ht){
            let hrefA = window.location.href.split("#")[0] + "#/";
						let htlx = ht.lj.split('wdlb=')[1];
						if(htlx.indexOf('&')!=-1){
							htlx=htlx.split('&')[0];
						}
						
            let hrefB = encodeURIComponent(hrefA+"previewImg?tlxx_previewImg="+htlx+"_"+this.ywbh);
            this.http.get(this.getServerUrl('/device2/index')).then(respData => {
                this.http.get(this.getServerUrl('/device2/sign?ht='+hrefB)).then(respData => {
                    this.$message.success("调用成功！")
                    this.pageInfo = 'sign'
                })
            }).catch(err => {
                this.$message.error('连接失败，请重新连接。015HZJ')
            })
        },
        openList(){
            this.dialogDevice = true;
        },
        //发送请求进入人脸对比页面
        goFaceComparePage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/index')).then(respData => {
                    this.http.get(this.getServerUrl('/device2/FaceCompare')).then(data => {
                        this.$message.success("调用成功！")
                        this.pageInfo = 'faceCompare'
                    })
                }).catch(err => {
                    this.$message.error('连接失败，请重新连接。015HZJ')
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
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
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },

        //人脸对比，获取图片对比结果
        readCompareInfo() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/faceCompare/result')).then(respData => {
                    this.pageInfo = 'faceCompare'
                    if(respData.result > 30){
                        this.$message.success('识别成功！')
                    }else{
                        this.$message.info('对比失败。015HZJ')
                    }
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },

        //人脸对比 获取摄像头列表
        getCameraDeviceListOnFaceCompare() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/cameraList')).then(respData => {
                    this.$message.success("列表获取成功")
                    this.faceCompareCameraDeviceList = respData.list;
                    this.pageInfo = 'faceCompare'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },

        //人脸对比 设置使用的摄像头
        useOneCameraDeviceOnFaceCompare(deviceName) {
            if (this.ip && this.machineCode) {
                //将deviceName中的 去除特殊字符
                deviceName = deviceName.replace(/\//g,'')
                this.http.get(this.getServerUrl('/useCamera/' + deviceName)).then(respData => {
                    this.$message.success("摄像头已切换")
                    this.pageInfo = 'faceCompare'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码！')
            }
        },


        //人脸对比 获取摄像分辨率列表
        getCameraPreviewSizeListOnFaceCompare() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/cameraPreviewSizeList')).then(respData => {
                    this.$message.success("列表获取成功")
                    this.faceCompareCameraPreviewSizeList = respData.list;
                    this.pageInfo = 'faceCompare'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },

        //人脸对此 设置使用的摄像头分辨率
        useOneCameraPreviewSizeOnFaceCompare(previewSize) {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/useCameraPreviewSize/' + previewSize)).then(respData => {
                    this.$message.success("摄像头分辨率已切换")
                    this.pageInfo = 'faceCompare'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },


        //发送请求进入活体检测页面
        goAlivePage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/index')).then(respData => {
                    this.http.get(this.getServerUrl('/device2/alive')).then(data => {
                        this.$message.success("调用成功！")
                        this.pageInfo = 'alive'
                    })
                }).catch(err => {
                    this.$message.error('连接失败，请重新连接。015HZJ')
                })


            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },


        //读取 活体检测结果
        readAliveDetectInfo() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/alive')).then(respData => {
                    this.$message.success('检测到活体')
                    this.pageInfo = 'alive'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },
        //发送请求进入高拍仪页面
        async goCameraPage() {
            if(this.zjlistData.length == 0){
                this.$message.info('请先获取证件列表。015HZJ')
                return;
            }
            if (this.ip && this.machineCode) {
                await this.http.get(this.getServerUrl('/device2/index')).then(async respData => {
                    await this.http.get(this.getServerUrl('/device2/UVCCamera')).then(data => {
                        this.$message.success("调用成功！")
                        this.pageInfo = 'camera';
                        this.cameraOk = true;
                    })
                }).catch(err => {
                    this.$message.error('连接失败，请重新连接。015HZJ')
                    this.cameraOk = false;
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },
        deleteImg(e, item) {
            let index = null;
            //阻止冒泡
            e.stopPropagation();
            this.$http.get(`/file/delete?id=${item.wjxh}`).then((res) => {
                // this.getUploadListByYwxh();
                for(let i = 0;this.zjlistData.length>i;i++){
                    if(this.zjlistData[i].wjxh == this.zjWjxh){
                        index = i;
                    }
                }
                this.zjlistData[index].uploadList.splice(
                this.zjlistData[index].uploadList.findIndex((val) => val.wjxh && val.wjxh === item.wjxh),
                1
                );
            });
        },
        //预览图片
        previewImg(uploadList,index) {
            let newarray = [];
            newarray = uploadList.map((v) => {
                return this.$bit.returnImgUrl(v);
            });
            this.$imagePreview({
                images: newarray,
                index: index,
            });
        },
        //高拍仪拍照完成后上传图片
        uploadImg(){
            let zjItem = {};
            let index = null;
            for(let i = 0;this.zjlistData.length>i;i++){
                if(this.zjlistData[i].wjxh == this.zjWjxh){
                    zjItem = this.zjlistData[i];
                    index = i;
                }
            }
            this.$http
                .post("/file/upload", {
                    zjxh: zjItem.wjxh,
                    ywbh: this.ywbh,
                    zjmc: zjItem.wjmc,
                    imgdata: this.cameraBase64,
                })
                .then((res) => {
                    this.zjlistData[index].uploadList.push(res);
                    this.$message.success('上传成功！');
                });
        },
        //读取高拍仪第一张图片，回显
        readCameraFirstImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/camera/fistImg')).then(respData => {
                    this.cameraBase64 = respData.img;
                    this.cameraImg = this.base64ToUrl(respData.img)
                    this.pageInfo = 'camera'
                    this.uploadImg();
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },
        //读取高拍仪第二张图片，回显
        readCameraSecondImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/camera/secondImg')).then(respData => {
                    this.cameraBase64 = respData.img;
                    this.cameraImg = this.base64ToUrl(respData.img)
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },
        //读取高拍仪合并后图片，回显
        readCameraMergeImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/camera/mergeImg')).then(respData => {
                    this.cameraBase64 = respData.img;
                    this.cameraImg = this.base64ToUrl(respData.img)
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },
        //读取高拍仪寻边后图片，回显
        readCameraBorderImg() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/camera/borderImg')).then(respData => {
                    this.cameraBase64 = respData.img;
                    this.cameraImg = this.base64ToUrl(respData.img)
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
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
                this.$message.error('请输入正确的连接码。015HZJ')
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
                this.$message.error('请输入正确的连接码。015HZJ')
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
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },

        //高拍仪 左右镜像
        cameraLeftRightMirror() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/camera/leftRightMirror' )).then(respData => {
                    this.$message.success("镜像已切换")
                    this.pageInfo = 'camera'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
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
                this.$message.error('请输入正确的连接码。015HZJ')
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
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },


        //发送请求进入签字版页面
        goSignPage() {
            if(!this.ywbh){
                this.$message.error("请先点击'下一步'再进行签名。015HZJ")
                return;
            }
            if(!this.signZjhm){
                this.$message.error('所选之人证件号码不能为空。015HZJ')
                return;
            }
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/index')).then(respData => {
                    this.http.get(this.getServerUrl('/device2/sign2')).then(respData => {
                        this.$message.success("调用成功！")
                        this.pageInfo = 'sign'
                    })
                }).catch(err => {
                    this.$message.error('连接失败，请重新连接。015HZJ')
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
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
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },
		signOk(){
            if(!this.singBase64){
                this.$message.error('请先获取签字。015HZJ')
                return;
            }
            let grInfo = {};
            for(let i = 0;this.userData.length > i; i++){
                if(this.userData[i].zjhm == this.signZjhm){
                    grInfo = this.userData[i];
                }
            }
			//将签名图片传给后台
			this.$http.post(
					'/file/upload',
					{
						zjxh: 15,
						ywbh: this.ywbh,
						zjmc: '电子签名',
						ywmcxh: -1,
						czzt: grInfo.grqch,
						czztdm: grInfo.zjhm,
						imgdata: this.singBase64,
						suffix: 'png'
					},
					{
						bitload: false
					}
				)
				.then(res => {
                    this.$message.success("签名成功！")
                    updateContractContent(this.ywbh);//更新合同
				});
		},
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
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },


        //发送请求进入身份证读取页面
        goIDCardPage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/index')).then(respData => {
                    this.http.get(this.getServerUrl('/device2/IDCard')).then(respData => {
                        this.$message.success("调用成功！")
                        this.pageInfo = 'IDCard'
                    })
                }).catch(err => {
                    this.$message.error('连接失败，请重新连接。015HZJ')
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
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
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },

        //发送请求进入身份证读取页面
        goIndexPage() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/index')).then(respData => {
                    this.$message.success("返回主页成功！")
                    this.pageInfo = 'index'
                }).catch(err => {
                    this.$message.error(err)
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
            }
        },

        //验证app的可访问性
        testServer() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/deviceInfo')).then(respData => {
                    this.$message.success("连接成功！")
                }).catch(err => {
                    this.$message.error('连接失败，请重新连接。015HZJ')
                })
            } else {
                this.$message.error('请输入正确的连接码。015HZJ')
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
        this.userData = [];
        for(let i = 0;this.jdGrData.length > i; i++){
            if(this.jdGrData[i].qllb == this.config.qllb){
                this.userData.push(this.jdGrData[i]);
            }
        }
        for(let i = 0;this.ydGrData.length > i; i++){
            if(this.ydGrData[i].qllb == this.config.qllb){
                this.userData.push(this.ydGrData[i]);
            }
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
    }
}
</script>

<style scoped>
    .classClick{
        background-color: #e1f7f7;
    }
</style>
