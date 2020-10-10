<template>
    <v-container fluid>
        <v-row>
            <v-col cols="6">
                <v-text-field prefix="机器码："
                              v-model="machineCode"></v-text-field>
            </v-col>
            <v-col>
                <v-btn color="primary"
                       @click="testServer">测试连接设备
                </v-btn>
            </v-col>
        </v-row>
        <v-row>
            <v-col cols="12">
                <v-btn color="primary"
                       @click="goIDCardPage">进入读取身份证页面
                </v-btn>
                <v-btn color="primary" class="ml-2"
                       @click="readIDCardInfo">读取身份证
                </v-btn>
            </v-col>
        </v-row>
        <v-row class="mx-6" v-if="pageInfo === 'IDCard'">
            <v-col cols="6">
                <v-img :src="idCardAvatar" width="100" height="150"></v-img>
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
    </v-container>
</template>

<script>
import axios from 'axios';
import MachineCodeUtil from '@/pages/ext-device/MachineCodeUtil'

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
        }
    },
    watch: {
        machineCode(val) {
            this.ip = MachineCodeUtil(val)
            if (this.ip) {
                window.localStorage.setItem('ext-device-code', val)
            }
        }
    },
    methods: {
        goIDCardPage(){
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/device2/IDCard')).then(resp => {
                    console.log(resp.data)
                    this.$message.info(resp.data)
                    this.pageInfo = 'IDCard'
                }).catch(err => {
                    this.$message.error("请打开设备的服务！")
                })
            } else {
                this.$message.error('请输入机器码！')
            }
        },
        readIDCardInfo() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/IDCardInfo')).then(resp => {
                    console.log(resp.data)
                    let idCardInfo = resp.data.data
                    this.idCardName = idCardInfo.name
                    this.idCardSex = idCardInfo.sex
                    this.idCardNation = idCardInfo.nation
                    this.idCardBirth = idCardInfo.birth
                    this.idCardAddress = idCardInfo.address
                    this.idCardID = idCardInfo.id
                    this.idCardDepart = idCardInfo.depart
                    this.idCardValidTime = idCardInfo.validityTime
                    let imgBytes = window.atob(idCardInfo.avatar)
                    let ab = new ArrayBuffer(imgBytes.length);
                    // 生成视图（直接针对内存）：8位无符号整数，长度1个字节
                    let ia = new Uint8Array(ab);

                    for (let i = 0; i < imgBytes.length; i++) {
                        ia[i] = imgBytes.charCodeAt(i);
                    }

                    this.idCardAvatar = URL.createObjectURL( new Blob([ab], {
                        type: 'image/jpeg'
                    }))
                    this.pageInfo = 'IDCard'
                }).catch(err => {
                    this.$message.error("请打开设备的服务！")
                })


            } else {
                this.$message.error('请输入机器码！')
            }
        },
        testServer() {
            if (this.ip && this.machineCode) {
                this.http.get(this.getServerUrl('/deviceInfo')).then(resp => {
                    console.log(resp.data)
                    this.$message.info(resp.data)
                }).catch(err => {
                    this.$message.error("请打开设备的服务！")
                })
            } else {
                this.$message.error('请输入机器码！')
            }
        },
        getServerUrl(url) {
            return `http://${this.ip}:8795${url}`
        }
    },
    created() {
        this.http = axios.create()
        this.machineCode = window.localStorage.getItem('ext-device-code')
    }
}
</script>

<style scoped>

</style>
