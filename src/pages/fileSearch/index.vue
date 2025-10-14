<template>
    <div class="page-zjjg" ref="pageZjjg" v-if="!isLoad">
        <v-tabs v-model="tab" class="bit-tabs" :class="{ vertical: $bit.deviceType == 'PC' }" dark center-active
            :centered="false" :vertical="$bit.deviceType == 'PC' ? true : false"
            :grow="$bit.deviceType == 'PC' ? false : true" :prev-icon="undefined" :next-icon="undefined">
            <!-- 业务 -->
            <template>
                <v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
                    <span>业务</span>
                    <span class="bit-hidden">{{ initTabFn(`tab_hd_1`) }}</span>
                </v-tab>
                <v-tab-item value="tab_hd_1" key="index_hd_1">
                    <div class="modules-div">
                        <v-form ref="form_hd_1" lazy-validation>
                            <div class="modules-content">
                                <v-card outlined>
                                    <v-card-text class="pa-2 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                                                v-if="versionType.indexOf('延安') != -1">
                                                <bit-select noDefault label="查档类别" v-model="classification"
                                                    :items="classificationArr" :disabled="disabled1 || disabled"
                                                    itemValue="dicvalue" itemText="dickey"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                                                @click="dia.text = !dia.text" v-if="versionType.indexOf('延安') != -1">
                                                <bit-select noDefault label="查档范围" readonly v-model="range"
                                                    :disabled="disabled1 || disabled" :items="$CT.xzqhItem"
                                                    item-text="dickey" item-value="dicvalue"></bit-select>
                                            </v-col>
                                            <template v-if="versionType.indexOf('铜陵') != -1">
                                                <template v-if="ywdyxh == '85002' || ywdyxh == '85004'">
                                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                        <bit-input label="坐落" v-model="lihaiRen.zl" dense
                                                            :disabled="disabled1 || disabled"></bit-input>
                                                    </v-col>
                                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                        <bit-input label="不动产权利人" v-model="lihaiRen.qlrmc" dense
                                                            :disabled="disabled1 || disabled"></bit-input>
                                                    </v-col>
                                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                        <bit-select label="证件类别" v-model="lihaiRen.zjlb"
                                                            :items="zjitems" item-text="dickey" item-value="dicvalue"
                                                            dense :disabled="disabled1 || disabled"></bit-select>
                                                    </v-col>
                                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                        <bit-input label="证件号" v-model="lihaiRen.zjhm" dense
                                                            :disabled="disabled1 || disabled"></bit-input>
                                                    </v-col>
                                                </template>
                                                <template>
                                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                        <bit-input
                                                            :label="(ywdyxh == '85002' || ywdyxh == '85004') ? '利害关系人' : '权利人名称'"
                                                            :value="txr.grqch ? txr.grqch : grInfo.grqch" dense
                                                            disabled></bit-input>
                                                    </v-col>
                                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                        <bit-input label="证件类型"
                                                            :value="txr.zjlb ? txr.zjlb : grInfo.zjlb" dense
                                                            disabled></bit-input>
                                                    </v-col>
                                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                        <bit-input label="证件号"
                                                            :value="txr.zjhm ? txr.zjhm : grInfo.zjhm" dense
                                                            disabled></bit-input>
                                                    </v-col>
                                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                        <bit-input label="联系电话" :value="txr.lxdh ? txr.lxdh : grInfo.lxdh"  dense></bit-input>
                                                    </v-col>
                                                </template>
                                            </template>
                                            <v-col lass="pa-0 px-2" cols="12"
                                                v-if="ywdyxh == '85002' || ywdyxh == '85004'">
                                                <v-textarea solo label="请填写查询原因" v-model="cxyy" rows="5" auto-grow
                                                    :disabled="disabled1 || disabled"></v-textarea>
                                            </v-col>
                                            <v-col lass="pa-0 px-2" cols="12">
                                                <v-textarea solo label="请填写查询内容" v-model="content" rows="5" auto-grow
                                                    :disabled="disabled1 || disabled"></v-textarea>
                                            </v-col>
                                            <v-col lass="pa-0 px-2" cols="12" v-if="type == 1 || type == 3">
                                                <p>说明(选填)</p>
                                                <v-textarea solo label="请填写文字说明" v-model="jd" rows="5" auto-grow
                                                    :disabled="disabled"></v-textarea>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                                                v-if="versionType.indexOf('延安') != -1">
                                                <bit-input label="权利人名称" v-model="qlrmc" disabled></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                                                v-if="versionType.indexOf('延安') != -1">
                                                <bit-input label="证件号" v-model="zjhm" disabled></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                                                v-if="versionType.indexOf('延安') != -1">
                                                <bit-input label="联系方式" v-model="lxdh" disabled></bit-input>
                                            </v-col>

                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                                                v-if="classification != '无房证明' && versionType.indexOf('延安') != -1">
                                                <bit-input label="产权证号" v-model="cqzh"
                                                    :disabled="disabled1 || disabled"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                                                v-if="versionType.indexOf('延安') != -1">
                                                <familyMembers v-if="gr" :data="gr" :canEdit="!(disabled1 || disabled)">
                                                </familyMembers>
                                            </v-col>
                                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <span>上传资料</span>
                                                <span @click="xiazai1" v-if="grInfo.dwinfo.dwlb.indexOf('资规') != -1"
                                                    style="color:#1976D2;font-size:12px;cursor:pointer;">下载</span>
                                            </v-col>
                                            <template v-if="zjlbData.length > 0">
                                                <up-load class="ml" notitle :ywbh="ywbh" :zjlbData="zjlbData"
                                                    :ywxlxh="ywdyxh"
                                                    :uploadAble="!(disabled1 || disabled) && (grInfo.dwinfo.dwlb.indexOf('资规') == -1)"
                                                    :sfzupload="false"></up-load>
                                            </template>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                                                v-if="type == 1 || type == 3">
                                                <span>{{ versionType.indexOf('盐城') != -1 ? '查询结果' : '查档结果' }}</span>
                                                <span @click="xiazai2" v-if="grInfo.dwinfo.dwlb.indexOf('资规') == -1"
                                                    style="color:#1976D2;font-size:12px;cursor:pointer;">下载</span>
                                            </v-col> -->
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                        </v-form>
                    </div>
                </v-tab-item>
            </template>


            <!-- 附件 -->
            <template>
                <v-tab href="#tab_fj_1" key="tab_fj_1" title="附件">
                    <span>附件</span>
                    <span class="bit-hidden">{{ initTabFn(`tab_fj_1`) }}</span>
                </v-tab>
                <v-tab-item value="tab_fj_1" key="tab_fj_1">
                    <!-- <template v-if="sczlData.length > 0 && (type == 1 || type == 3)">
                        <up-load class="ml" notitle :ywbh="ywbh" :zjlbData="sczlData" :ywxlxh="ywdyxh"
                            :uploadAble="!disabled"></up-load>
                    </template> -->
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <span>上传资料</span>
                        <span @click="xiazai1" v-if="grInfo.dwinfo.dwlb.indexOf('资规') != -1"
                            style="color:#1976D2;font-size:12px;cursor:pointer;">下载</span>
                    </v-col>
                    <template v-if="zjlbData.length > 0">
                        <up-load class="ml" notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywdyxh"
                            :uploadAble="!(disabled1 || disabled) && (grInfo.dwinfo.dwlb.indexOf('资规') == -1)"
                            :sfzupload="false"></up-load>
                    </template>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="type == 1 || type == 3">
                        <span>{{ versionType.indexOf('盐城') != -1 ? '查询结果' : '查档结果' }}</span>
                        <span @click="xiazai2" v-if="grInfo.dwinfo.dwlb.indexOf('资规') == -1"
                            style="color:#1976D2;font-size:12px;cursor:pointer;">下载</span>
                    </v-col>
                    <template v-if="sczlData.length > 0 && (type == 1 || type == 3)">
                        <up-load class="ml" notitle :ywbh="ywbh" :zjlbData="sczlData" :ywxlxh="ywdyxh"
                            :uploadAble="!disabled"></up-load>
                    </template>

                </v-tab-item>
            </template>
            <!-- 合同预览 -->
            <template v-if="ywdyxh == '85002' || ywdyxh == '85004'">
                <template>
                    <template v-for="(ht, index) in htyl">
                        <v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
                            <span>申请书</span>
                            <span class="bit-hidden">{{ initTabFn(`tab_htyl_${index}`) }}</span>
                        </v-tab>
                        <v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
                            <template>
                                <htyl :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htyl>
                            </template>
                        </v-tab-item>
                    </template>
                </template>
            </template>
        </v-tabs>

        <!-- 按钮和其他内容 -->
        <!-- <div class="page-content" v-if="type == 1 || type == 3">
            <v-row class="pa-0 ma-0">
                <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
                    <p>说明(选填)</p>
                    <v-textarea solo label="请填写文字说明" v-model="jd" rows="10" auto-grow :disabled="disabled"></v-textarea>
                </v-col>
            </v-row>
        </div> -->

        <div class="page-actions">
            <v-row class="pa-0 ma-0">
                <v-col class="d-flex justify-space-around" cols="12">
                    <v-btn color="primary" @click="submit" v-if="!disabled && (!type || type == 2)">
                        保存
                    </v-btn>
                    <v-btn color="primary" @click="answer" v-if="!disabled && type == 3">
                        保存
                    </v-btn>
                    <v-btn color="primary" @click="dahui" v-if="!disabled && type == 3">
                        打回
                    </v-btn>
                    <v-btn color="primary" @click="back">
                        返回
                    </v-btn>
                </v-col>
            </v-row>
        </div>
        <bit-res-xzqh :ifEdit="!disabled" @getXzqh="getXzqhM" :dialog="dia"></bit-res-xzqh>
    </div>
</template>

<script>
import upLoad from '@/components/uploads/zjdata';
import axios from "axios";
import { gobackApi } from "@/apis/halfDayNews";
import familyMembers from '@/components/modules/familyMembers_cdzm.vue';
import htyl from '@/pages/pdfView/pdfView.vue';
import { http_no_response } from '@/common/http'
export default {
    inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
    components: {
        upLoad,
        familyMembers,
        htyl
    },
    data() {
        return {
            tab: '',
            tabArr: [],
            htyl: [],
            isLoad: false,
            disabled: false,
            disabled1: false,
            grInfo: JSON.parse(localStorage.getItem('_userinfo')),
            versionType: window.baseConfig.versionType,
            classification: '',
            classificationArr: JSON.parse(this.$bit.storage.getItem('tempSelectList')).wyd_cdzm,
            gr: '',
            dia: {
                text: false
            },
            content: '',
            cxyy: '',
            zjitems: JSON.parse(window.localStorage.getItem("tempSelectList")).zjzl_ty,
            range: '',
            // rangeArr: [],
            cqzh: '',
            qlrmc: '',
            zjhm: '',
            lxdh: '',
            ywbh: '',
            zjlbAllData: [],
            zjlbData: [],
            currentDate: '',
            type: '',
            xh: '',
            sczlData: [],
            jd: '',
            ywdyxh: '',
            txr: {
                grqch: '',
                zjlb: '',
                zjhm: '',
                lxdh:''
            },
            lihaiRen: {
                zl: '',
                qlrmc: '',
                zjlb: '',
                zjhm: ''
            }
        };
    },
    watch: {
        classification(val) {
            if (val == '不动产查档') {
                this.zjlbData = this.zjlbAllData
            } else {
                this.zjlbData = this.zjlbAllData.filter(item => item.wjmc != '产权证图片')
            }
        },
    },
    created() {
        if (!this.$route.query.ywbh) {
            this.gr = JSON.parse(localStorage.getItem('_userinfo'))
            this.qlrmc = this.gr.grqch
            this.zjhm = this.gr.zjhm
            this.lxdh = this.gr.lxdh
        }
        if (this.$route.query.ywdyxh) {
            this.ywdyxh = this.$route.query.ywdyxh
        }
        let paramId = this.$route.query.paramId;
        let paramData = JSON.parse(this.$bit.session.getItem(`${paramId}`))
        this.lihaiRen.qlrmc = paramData.grqch
        this.lihaiRen.zjhm = paramData.zjhm
        this.lihaiRen.zl = paramData.houseArr[0].zl
        console.log(3333, paramData)
    },
    async mounted() {
        await this.getCurrentDate()
        console.log(this.$route.query.ywbh)
        if (this.$route.query.ywbh) {
            this.ywbh = this.$route.query.ywbh
            this.type = this.$route.query.type
            await this.ywPdfPushTrigger()
            await this.$api.queryhtpage({ ywbh: this.ywbh })
            if (this.$route.query.type == 1) {
                this.disabled = true
                await this.getZjlbFn()
                await this.getDetail()
            } else if (this.$route.query.type == 2) {
                await this.getZjlbFn()
                await this.getDetail()
            } else if (this.$route.query.type == 3) {
                this.disabled1 = true
                await this.getZjlbFn()
                await this.getDetail()
            }
        } else {
            await this.getYwbh()
            await this.getZjlbFn()
        }
    },
    methods: {
        //初始化tab
        initTabFn(refTab) {
            if (this.tabArr.indexOf(refTab) == -1) {
                this.tabArr.push(refTab);
            }
            return '';
        },

        //验证
        formValidateFn(validate) {
            if (!this.$refs.form_hd_1.validate()) {
                this.tab = 'tab_hd_1';
            }
            if (!this.$refs.form_xm_1.validate()) {
                this.tab = 'tab_xm_1';
            }
            if (!this.$refs.tab_gr_1.validate()) {
                this.tab = 'tab_gr_1';
            }
            return this.$refs.form_hd_1.validate() && this.$refs.form_xm_1.validate() && this.$refs.tab_gr_1.validate();
        },
        ywPdfPushTrigger() {
            let pdfUrl = `/export/file/download?isup=1&wjxh=66&id=96&ywbh=${this.ywbh}&mustupload=true&blackSheepWall=AS`
            this.htyl.push({ lj: pdfUrl })
            // const yedata = http_no_response.post(pdfUrl)
            // console.log(yedata)
        },
        //获取业务编号
        async getYwbh() {
            this.isLoad = true
            await this.$loading.show();
            if (this.ywdyxh == '85002') {
                await this.$http.post('/wyd/saveLhrcx', {}).then(async res => {
                    console.log(res)
                    this.ywbh = res.ywbh
                    await this.ywPdfPushTrigger()
                    this.isLoad = false
                    this.$loading.hide()
                })
            } else {
                await this.$http.post('/wyd/saveCdzm', {}).then(async res => {
                    console.log(res)
                    this.ywbh = res.ywbh
                    this.isLoad = false
                    this.$loading.hide()
                })
            }
        },
        //获取资料上传列表
        async getZjlbFn(callback) {
            this.zjlbData = [];
            await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
                if (this.grInfo.dqdwlb.indexOf('企业') != -1 || this.grInfo.dqdwlb.indexOf('银行') != -1) {
                    this.zjlbAllData = res.total.filter(item => item.wjmc != '查档结果')
                } else {
                    this.zjlbAllData = res.total.filter(item => item.wjmc != '查档结果' && item.wjmc != '授权委托书')
                }
                this.zjlbData = this.zjlbAllData.filter(item => item.wjmc != '产权证图片')
                this.sczlData = res.total.filter(item => item.wjmc == '查档结果')
                if (callback) {
                    callback();
                } else {
                    await this.$loading.hide();
                }
            }).catch(async err => {
                await this.$loading.hide();
            });
        },
        getXzqhM(xzqh) {
            console.log(xzqh)
            this.range = xzqh.lxqx;
            this.$forceUpdate();
        },
        async getCurrentDate() {
            this.now_year = new Date().getFullYear();
            this.now_month = new Date().getMonth() + 1;
            this.now_day = new Date().getDate();
            //now_time 当前日期
            let now_time = "";
            now_time += this.now_year;

            if (this.now_month < 10) {
                now_time += '-0' + this.now_month;
                if (this.now_day < 10) {
                    now_time += '-0' + this.now_day;
                } else {
                    now_time += '-' + this.now_day;
                }
            } else {
                now_time += '-' + this.now_month;
                if (this.now_day < 10) {
                    now_time += '-0' + this.now_day;
                } else {
                    now_time += '-' + this.now_day;
                }
            }
            this.currentDate = now_time
        },
        async submit() {
            if (this.versionType.indexOf('延安') != -1) {
                if (!this.classification) {
                    this.$message.error("请选择查档类别!")
                    return
                }
                if (!this.range) {
                    this.$message.error("请选择查档范围!")
                    return
                }
                if (this.classification != '无房证明') {
                    if (!this.cqzh) {
                        this.$message.error("请输入产权证号!")
                        return
                    }
                }
            }
            if (!this.content) {
                this.$message.error("请填写查询内容!")
                return
            }
            if (!this.cxyy && this.ywdyxh == '85002') {
                this.$message.error("请填写查询原因!")
                return
            }
            let isUploaded = true
            this.zjlbData.forEach((item, index) => {
                if (index != 0) {
                    if (item.uploadList.length < 1) {
                        this.$message.error(`请上传${item.wjmc}!`)
                        isUploaded = false
                    }
                }
            })
            if (!isUploaded) {
                return
            }
            if (this.ywdyxh == '85002') {
                this.lihaiRen.cxmd = this.content
                this.lihaiRen.cxyy = this.cxyy
                await this.$http.post('/wyd/saveLhrcx', {
                    "ywbh": this.ywbh,
                    "txsj": this.currentDate,
                    "xzqhxh": this.range,
                    "cqzh": this.cqzh,
                    "wtfl": this.classification,
                    "xh": this.xh,
                    "wt": {
                        wt: this.lihaiRen,
                    },
                }).then(async res => {
                    this.$message.success(`保存成功`);
                    this.$router.push('/fileSearchList?ywxh=85002')
                })
            } else {
                await this.$http.post('/wyd/saveCdzm', {
                    "ywbh": this.ywbh,
                    "txsj": this.currentDate,
                    "xzqhxh": this.range,
                    "cqzh": this.cqzh,
                    "wtfl": this.classification,
                    "xh": this.xh,
                    "wt": this.content,
                }).then(async res => {
                    this.$message.success(`保存成功`);
                    this.back()
                })
            }
        },
        //获取详情
        async getDetail() {
            await this.$http.post(`/wyd/getCdzmByYwBh`, {
                ywbh: this.ywbh
            }).then(async res => {
                if (res) {
                    if (res.txr) {
                        this.txr.grqch = res.txr.grqch
                        this.txr.zjlb = res.txr.zjlb
                        this.txr.zjhm = res.txr.zjhm
                        this.txr.lxdh = res.txr.lxdh
                    }
                    if (this.ywdyxh == '85002' || this.ywdyxh == '85004') {
                        console.log(res)
                        this.classification = res.wtfl
                        this.range = res.xzqhxh
                        this.cqzh = res.cqzh
                        this.gr = res.txr
                        this.qlrmc = this.gr.grqch
                        this.zjhm = this.gr.zjhm
                        this.lxdh = this.gr.lxdh
                        this.xh = res.xh
                        this.jd = res.jd
                        let obj = JSON.parse(res.wt)
                        this.content = obj.wt.cxmd
                        this.cxyy = obj.wt.cxyy
                        this.lihaiRen.zl = obj.wt.zl
                        this.lihaiRen.qlrmc = obj.wt.qlrmc
                        this.lihaiRen.zjlb = obj.wt.zjlb
                        this.lihaiRen.zjhm = obj.wt.zjhm
                        this.$forceUpdate()
                    } else {
                        console.log(res)
                        this.classification = res.wtfl
                        this.range = res.xzqhxh
                        this.cqzh = res.cqzh
                        this.gr = res.txr
                        this.qlrmc = this.gr.grqch
                        this.zjhm = this.gr.zjhm
                        this.lxdh = this.gr.lxdh
                        this.xh = res.xh
                        this.jd = res.jd
                        this.content = res.wt
                        this.$forceUpdate()
                    }
                }
            })
        },
        async xiazai1() {
            this.zjlbData.forEach(item1 => {
                if (item1.wjmc != '电子签名') {
                    item1.uploadList.forEach((item, index) => {
                        var strFilter = ".jpeg|.gif|.jpg|.png|.bmp|.pic|.svg|"
                        let filanme = item.zjlj.substring(item.zjlj.length - 7, item.zjlj.length)
                        filanme = filanme.split('.')[1]
                        if (strFilter.indexOf(filanme) >= 0) {
                            let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                            this.$loading.show()
                            axios.get(url, {
                                responseType: 'arraybuffer'
                            }).then(res => {
                                this.$loading.hide()
                                let blob = new Blob([res.data], { type: `application/${filanme};charset=UTF-8` })
                                let fileNamet = item.wjmc + (index + 1) + '.' + filanme
                                var link = document.createElement('a');
                                link.href = window.URL.createObjectURL(blob);
                                link.download = fileNamet;
                                link.click();
                                window.URL.revokeObjectURL(link.href) //释放内存
                            })
                        } else if (filanme == 'pdf' || filanme == 'PDF') {
                            let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                            this.$loading.show()
                            axios.get(url, {
                                responseType: 'arraybuffer'
                            }).then(res => {
                                this.$loading.hide()
                                let blob = new Blob([res.data], { type: 'application/pdf;charset=UTF-8' })
                                let fileNamet = item.wjmc + (index + 1) + '.pdf'
                                var link = document.createElement('a');
                                link.href = window.URL.createObjectURL(blob);
                                link.download = fileNamet;
                                link.click();
                                window.URL.revokeObjectURL(link.href) //释放内存
                            })
                        }
                        else {
                            window.open(item.zjlj)
                        }
                    })
                }
            })
        },
        async xiazai2() {
            this.sczlData.forEach(item1 => {
                if (item1.wjmc != '电子签名') {
                    item1.uploadList.forEach((item, index) => {
                        var strFilter = ".jpeg|.gif|.jpg|.png|.bmp|.pic|.svg|"
                        let filanme = item.zjlj.substring(item.zjlj.length - 7, item.zjlj.length)
                        filanme = filanme.split('.')[1]
                        if (strFilter.indexOf(filanme) >= 0) {
                            let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                            this.$loading.show()
                            axios.get(url, {
                                responseType: 'arraybuffer'
                            }).then(res => {
                                this.$loading.hide()
                                let blob = new Blob([res.data], { type: `application/${filanme};charset=UTF-8` })
                                let fileNamet = item.wjmc + (index + 1) + '.' + filanme
                                var link = document.createElement('a');
                                link.href = window.URL.createObjectURL(blob);
                                link.download = fileNamet;
                                link.click();
                                window.URL.revokeObjectURL(link.href) //释放内存
                            })
                        } else if (filanme == 'pdf' || filanme == 'PDF') {
                            let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
                            this.$loading.show()
                            axios.get(url, {
                                responseType: 'arraybuffer'
                            }).then(res => {
                                this.$loading.hide()
                                let blob = new Blob([res.data], { type: 'application/pdf;charset=UTF-8' })
                                let fileNamet = item.wjmc + (index + 1) + '.pdf'
                                var link = document.createElement('a');
                                link.href = window.URL.createObjectURL(blob);
                                link.download = fileNamet;
                                link.click();
                                window.URL.revokeObjectURL(link.href) //释放内存
                            })
                        }
                        else {
                            window.open(item.zjlj)
                        }
                    })
                }
            })
        },
        answer() {
            this.$loading.hide()
            this.$http.post('/wyd/saveCdzmJg', {
                xh: this.xh,
                jd: this.jd
            }).then(async res => {
                this.$api.submitData({ hdxh: this.ywdyxh, ywbh: this.ywbh, yijian: "同意" }).then(res => {
                    this.$message.success(`保存成功`);
                    this.$loading.hide()
                    this.back()
                })
            })
        },
        dahui() {
            this.$confirm("是否确认打回，不予办理?", [{
                text: "取消",
                onPress: () => {
                }
            },
            {
                text: "确认",
                onPress: () => {
                    this.$loading.show();
                    gobackApi({ hdxh: this.ywdyxh, ywbh: this.ywbh, yijian: "打回，不予办理" }).then(res => {
                        this.$http.post('/wyd/thbyjdCdzm', {
                            xh: this.xh,
                            sm: "打回，不予办理",
                            jd: this.jd
                        }).then(async res => {
                            this.$message.success('打回成功')
                            this.$loading.hide()
                            this.back()
                        })
                    })
                }
            }
            ]);
        },
        back() {
            this.$router.back()
        }
    }
};
</script>
<style lang="scss" scoped>
@media screen and (min-width: 1264px) {
    .hanzhong {
        width: calc(100% - 256px) !important;
        position: fixed !important;
        left: 256px !important;
        top: 0px !important;
    }
}

.page-zjjg {
    box-sizing: border-box;
    width: 100%;
    min-height: 100vh;
    padding-bottom: 80px;
    /* 为底部按钮留出空间 */
}

.modules-content {
    width: 100%;
    margin-top: 4px;
    margin-bottom: 8px;
    position: relative;
}

.del-btn {
    position: relative;
    right: 9px;
    top: 2px;
    z-index: 1;
    min-width: initial !important;
    padding: 0 !important;
}

.lpb-show-span {
    cursor: pointer;
    line-height: 33px;
    color: #f0ad4e;
    display: flex;
    justify-content: center;
    align-items: center;
}

.autocomplete::v-deep .v-list-item__action {
    display: none !important;
}

.autocomplete::v-deep .v-label {
    transform: none !important;
    margin-top: 3px;
    color: #777778 !important;
    font-size: 16px;
    margin-left: 4px;

}

.autocomplete::v-deep .v-select__selections {
    margin-left: 105px;
}

.autocomplete::v-deep .v-messages__message {
    text-align: left !important;
    font-size: 12px;
}

.autocomplete::v-deep .v-chip {
    background: none !important;
}

.page-actions {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: transparent;
    padding: 16px;
    z-index: 1000;
}

@media screen and (min-width: 1264px) {
    .page-actions {
        left: 256px;
        /* 适配侧边栏 */
    }
}
</style>
