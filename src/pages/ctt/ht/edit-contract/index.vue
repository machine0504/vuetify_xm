<template>
    <v-sheet>
        <v-sheet color="editor">
            <div v-if="isshowload">
                <span style="font-size: 20px;padding:5px;">  加载中...</span>
            </div>
            <!--内容编辑区域-->
            <div ref="pageContent" :id="pageContentId"
                 class="page-content">
            </div>
        </v-sheet>

        <!--输入框提示信息-->
        <v-dialog v-model="editInputValueDialog"
                  persistent
                  max-width="1000">
            <v-card>
                <v-card-title>输入内容</v-card-title>
                <v-card-text class="pa-0">
                    <v-divider></v-divider>
                    <show-input v-model="tmpInputValue"
                                v-if="editInputValueDialog"
                                :use-history="tmpIsUseHistory"
                                :dw-history="tmpDwInputHistory"
                                :gr-history="tmpInputHistory"></show-input>
                    <v-divider></v-divider>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="editInputValueDialog = false">取消
                    </v-btn>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="editInputValueDialogSave">确认
                    </v-btn>
                </v-card-actions>
            </v-card>

        </v-dialog>

        <!--模版选择dialog-->
        <v-dialog v-model="isShowTemplateSelectDialog"
                  persistent
                  max-width="500">
            <v-card>
                <v-card-title>选择模版</v-card-title>
                <v-card-text class="pa-0">
                    <v-divider></v-divider>
                    <v-radio-group v-if="!errorMsg"
                                   v-model="radioSelected"
                                   class="pa-0 ma-0"
                                   style="max-height: 250px;overflow: auto">
                        <v-radio
                            v-for="(item ,index ) in htTemplateList"
                            :key="index"
                            :label="item.wdmc"
                            :value="index"
                            class="px-8 pt-4"
                        ></v-radio>
                    </v-radio-group>
                    <div class="py-4 px-8"
                         v-else>
                        {{ errorMsg }}
                    </div>
                    <v-divider></v-divider>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="primary"
                           class="mr-4"
                           @click="$router.back()">
                        返回
                    </v-btn>
                    <v-btn color="primary"
                           class="mr-4"
                           :disabled="errorMsg !== ''"
                           @click="OkBtnClick">
                        确认
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>

        <!--打印预览-->
        <v-btn v-if="isdyable" @click="printBtnClick"
               fixed
               fab
               top
               right
               dark
               style="margin-top:100px;margin-right:-50px;"
               :class="isEditable ? 'btn_fab_r_4' : 'btn_fab_r_4' "
               color="indigo">
            打印
        </v-btn>
        <!--pdf预览-->
        <v-btn @click="pdfBtnClick"
               v-show="isPdfable"
               fixed
               fab
               top
               right
               dark
               style="margin-top:100px;margin-right:-50px;"
               :class="isEditable ? 'btn_fab_r_3' : 'btn_fab_r_3'"
               color="green">
            预览
        </v-btn>
        <!--保存按钮-->
        <v-btn @click="saveBtnClick"
               v-show="isEditable"
               fixed
               fab
               top
               right
               dark
               style="margin-top:100px;margin-right:-50px;"
               class="btn_fab_r_2 "
               color="primary">
            保存
        </v-btn>
        <!--        <v-btn @click="routerBack"-->
        <!--               fixed-->
        <!--               fab-->
        <!--               bottom-->
        <!--               right-->
        <!--               dark-->
        <!--               color="red">-->
        <!--            返回-->
        <!--        </v-btn>-->
    </v-sheet>
</template>

<script>
import '../edit-template/icon/iconfont.css'
import {
    INPUT_TYPE_FREE_INPUT,
    INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
    INPUT_TYPE_USE_YW_INFO,
    INPUT_CLICK_HANDLER_NAME,
    PICTURE_CLICK_HANDLER_NAME,
    PICTURE_CHANGE_HANDLER_NAME,
    PICTURE_DELETE_HANDLER_NAME,
    WD_KEY_MC_CONTENT,
    WD_KEY_LB_CONTENT,
    WD_KEY_LB_INPUT,
	WD_VALUE_LY_YWINFO,
    keyValue2InputConfig,
    keyValue2CheckboxConfig,
    keyValue2SwitchConfig,
    WD_KEY_LB_CHECKBOX,
    WD_KEY_LB_SWITCH,
    CHECKBOX_CLICK_HANDLER_NAME,
    SWITCH_CLICK_HANDLER_NAME,
    defaultCheckboxConfig,
    defaultSwitchConfig
} from '@/pages/ctt/ht/edit-template/cfg'
import {
    htisEditableList,
    inputCfgInfoList,
    checkboxCfgInfoList,
    switchCfgInfoList,
    historyList,
    defaultInputConfig,
    pagePrint
} from '@/pages/ctt/ht/edit-template/cfg'
import printCss from '@/pages/ctt/ht/edit-template/printCss'
import {
    getWdListByWdlbforYw,
    newQueryContractHistoryData,
    newSaveContractHistoryData,
    queryContractBaseData,
    queryContractDataByYwbh,
    queryWdkeyandvalueByWdbm,
    saveContractData,
} from '@/apis/ctt-ht'
import {ywInfoTranslate} from '@/pages/ctt/ht/edit-template/ywinfoCfg'
import ShowInput from '@/pages/ctt/ht/edit-contract/components/ShowInput'
import moment from 'moment'
import {http_no_response} from '@/common/http'
import {SAVE_SUCCESS_MSG} from "../../../../apis/ctt-ht";

export default {
    name: "editContract",
		props:{
			isComponent:{
				type:Boolean,
				default:false
			},
			urlStr:{
				type:String,
				default:''
			},
			wd_mc:{
				type:String,
				default:''
			}
		},
    components: {ShowInput},
    data() {
        const baseUrl = window.location.href.split('#')[0]
        return {
            baseUrl,
            INPUT_TYPE_FREE_INPUT_WITH_HISTORY,
            INPUT_TYPE_FREE_INPUT,
            INPUT_TYPE_USE_YW_INFO,
            //控制合同是否可编辑，是否是可签名，是否使用业务数据替换
            isdyable: false,
            isEditable: true,
            isPdfable:true,
            isReplaceByApplyInfo: true,
            //模版ID
            templateId: '',
            //合同类型
            htlx: '',
            //业务编号
            ywbh: '',
            //文档类别
            wdlb: '',
            //文档名称
            wdmc: '',
            //控制每个记录的历史数据最大数量
            historyMaxLength: 10,
            //无值时占位符
            placeholder: '/',
            //模版中输入框计数ID,自增防止重复
            inputId: 0,
            inputIdPrefix: 'ht-input-',
            //存储个输入框的配置信息
            inputCfgInfo: {},
            checkboxCfgInfo: {},
            switchCfgInfo: {},
            //存储当前操作的输入框的配置信息（dialog使用）
            tmpInputConfig: {},
            //控制dialog显示(输入框预存信息)
            editInputValueDialog: false,
            //非编辑模式下使用dialog输入数据时的临时数
            tmpInputValue: '',
            tmpDwInputHistory: [],
            tmpInputHistory: [],
            tmpIsUseHistory: false,
            //缓存原有的输入框信息，用于保存时比对是否有更改
            originInputCfgInfo: {},
            originCheckboxCfgInfo:{},
            //缓存原有的html
            originHtml: '',
            //填写合同时字段
            ywInfo: {},
            history: {},
            //模版名称
            isShowTemplateSelectDialog: false,
            radioSelected: '',
            htTemplateList: [],
            errorMsg: '',
            isshowload: true,
            jcqf: '',
            llywmc:'',
            htbh: '',
            htzt: '',
            htbb: '',
            grInfo:{},
            pageContentId:'',
			versionType: window.baseConfig.versionType
        }
    },
		async mounted(){
            let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
            this.grInfo = grInfo;

			await this.init();
		},
    methods: {
			//初始化
			async init(){
				console.log(11119999)
				let outtime=0;
				//以组件形式调用
				if(this.isComponent){
					console.log('传值合同路径=======',this.urlStr)
				    let urlObj = this.$bit.transformUrlToObj(this.urlStr)
				    this.htlx = urlObj.wdbm;
				    this.ywbh = urlObj.ywbh;
				    this.templateId = urlObj.wdbm;
				    this.wdlb = urlObj.wdlb;
				    if (urlObj.canbasedata === 'false') {
				        this.isReplaceByApplyInfo = false
				        this.isEditable = false
				    } else if (urlObj.canedit === 'true') {
				        this.isEditable = true
				    } else if (urlObj.canedit === 'false') {
				        this.isEditable = false
				        if (urlObj.canbasedata === 'false') {
				            this.isReplaceByApplyInfo = false
				        }
				    }
				    if(this.wdlb.indexOf("HTMB-MMHT-XFQF")!=-1||this.wdlb.indexOf("HTMB-MMHT-QFQF")!=-1){
				        this.isshowload=true
				        this.jcqf = urlObj.jcqf
				    }
				
				
				    if (urlObj.canyl === 'false') {
				        this.isPdfable=false
				    }
				
				    if(this.isEditable){
				        this.isPdfable=false
				    }

                    if(this.grInfo.dwinfo.dwlb.indexOf('资规')!==-1||this.grInfo.dwinfo.dwlb.indexOf('住建')!==-1 
					 || (this.versionType.indexOf("北海")!==-1&&this.wdlb.indexOf("HTMB-MMHT-QFFW")!=-1)){
                        this.isPdfable=true
                    }
				
				    if(this.wdlb.indexOf("BBSC-XWBL-QBMM-JD")!=-1||
				        this.wdlb.indexOf("BBSC-XWBL-QBDY-JD")!=-1){
				        outtime=1500;
				    }
				
				    if(this.wdlb.indexOf("BBSC-XWBL-QBMM-YD")!=-1||
				        this.wdlb.indexOf("BBSC-XWBL-QBDY-YD")!=-1){
				        outtime=3000;
				    }
					console.log('传值文档类别1=======',this.wdlb)
				}else{
					//路由获取参数信息
					this.htlx = this.$route.query.wdbm
					this.ywbh = this.$route.query.ywbh
					this.templateId = this.$route.query.wdbm
					this.wdlb = this.$route.query.wdlb
					if (this.$route.query.canbasedata === 'false') {
					    this.isReplaceByApplyInfo = false
					    this.isEditable = false
					} else if (this.$route.query.canedit === 'true') {
					    this.isEditable = true
					} else if (this.$route.query.canedit === 'false') {
					    this.isEditable = false
					    if (this.$route.query.canbasedata === 'false') {
					        this.isReplaceByApplyInfo = false
					    }
					}
				
				            if(this.wdlb.indexOf("HTMB-MMHT-QFQF")!=-1){
				                this.isshowload=true
				                this.jcqf = this.$route.query.jcqf
				                this.htbh = this.$route.query.htbh
				                this.htzt = this.$route.query.htzt
				                this.htbb = this.$route.query.htbb
				                if((!this.ywbh)&&this.htbh){
				                    this.ywbh=this.htbh
				                }
				                if(this.htzt==="yd"){
				                    this.ywbh= this.ywbh+"_yd"
				                }else  if(this.htzt==="cq"){
				                    this.ywbh= this.ywbh+"_cq"
				                }
				            }
				
				}

                this.pageContentId=this.wdlb
				
				setTimeout(() => {
				   if (!this.templateId && this.ywbh && this.wdlb) {
				        //查询合同模版列表
						console.log('进入getWdListByWdlbforYw方法前传值=======',this.wdlb)
						if(this.wdlb=='询问笔录(已登)'){
							this.wdlb='BBSC-XWBL-QBMM-YD';
						}
						if(this.wdlb=='询问笔录(将登)'){
							this.wdlb='BBSC-XWBL-QBMM-JD';
						}
				        getWdListByWdlbforYw(this.wdlb, this.ywbh,this.jcqf,this.htbh).then(data => {
				            console.log('返回的合同模板222',data)
				
				            if (!(data instanceof Array) || data.length === 0) {
				                this.errorMsg = '没有可用的合同模版'+" 006ZX"
				                this.isShowTemplateSelectDialog = true
				            } else {
				                this.htTemplateList = data
								//张健彬20220429-002,买卖合同模板只能选择本开发企业建立的
								if((this.versionType.indexOf("邢台")!=-1 || this.versionType.indexOf("府谷")!=-1)  && this.grInfo.dwinfo.dwlb=='开发企业' && (this.wdlb.indexOf("-MMHT-QFFW-")!=-1 ||this.wdlb.indexOf("-MMHT-XFFW-")!=-1 )){
								//if(this.versionType.indexOf("邢台")!=-1 && this.grInfo.dwinfo.dwlb=='开发企业' && this.wdlb.indexOf("HTMB-MMHT-QFFW-ZX")!=-1){
									this.htTemplateList=[];
									if(data.length> 0){
										if (data.length === 1) {
											this.htTemplateList.push(data[0]);
										}else{
											for(let i = 0; data.length > i; i++) {
												if(data[i].bzmc=='审核' && data[i].cjrdwxh==this.grInfo.dwinfo.dwxh){
													this.htTemplateList.push(data[i]);
												}else{
													this.htTemplateList.push(data[data.length-1]);
												}
											}
										}
										if(this.htTemplateList.length=== 1){
											this.templateId = this.htTemplateList[0].wdbm
											this.htlx = this.templateId
											this.wdmc = this.htTemplateList[0].wdmc
											this.isShowTemplateSelectDialog = false
															
											//原有合同初始化
											this.contractInitOnMounted()
										}else if (this.htTemplateList.length > 1){
											this.isShowTemplateSelectDialog = true
										}else{
											this.errorMsg = '没有可用的合同模版,请先新建模板'+" 006ZX"
										}
									}
								}else{
									if (data.length > 0&&this.wdlb.indexOf("HTMB-MMHT-XFQF")!=-1){
									    if(this.htTemplateList[0].wdbm.indexOf("XFFW")!=-1){
									        this.wdlb=this.wdlb.replace('XFQF','XFFW');
									    }
									}
									if (data.length === 1) {
									    this.templateId = this.htTemplateList[0].wdbm
									    this.htlx = this.templateId
									    this.wdmc = this.htTemplateList[0].wdmc
									    this.isShowTemplateSelectDialog = false
													
									    //原有合同初始化
									    this.contractInitOnMounted()
									} else {
									    this.isShowTemplateSelectDialog = true
									}
								}
				            }
				        }).catch(() => {
				            this.errorMsg = '没有可用的合同模版'+" 006ZX"
				            this.isShowTemplateSelectDialog = true
				        })
				
				    } else if (this.templateId && this.ywbh) {
				         // this.contractInitOnMounted()
				    } else {
				        this.$message.error('参数错误'+" 006ZX")
				    }
				
				}, outtime);
				
				//绑定click事件
				window[INPUT_CLICK_HANDLER_NAME] = this.inputClickEventHandler
				window[CHECKBOX_CLICK_HANDLER_NAME] = this.checkboxClickEventHandler
				window[SWITCH_CLICK_HANDLER_NAME] = this.switchClickEventHandler
				window[PICTURE_CLICK_HANDLER_NAME] = this.pictureClickEventHandler
				window[PICTURE_CHANGE_HANDLER_NAME] = this.onFileChangeEventHandler
				window[PICTURE_DELETE_HANDLER_NAME] = this.fileDeleteEventHandler
			},
			//预览不验证
			validate() {
				return true;
			},
        /**
         *  模版选择dialog确定按钮
         */
        OkBtnClick() {
            this.templateId = this.htTemplateList[this.radioSelected].wdbm
            this.htlx = this.templateId
            this.wdmc = this.htTemplateList[this.radioSelected].wdmc
            this.isShowTemplateSelectDialog = false
            //原有合同初始化
            this.contractInitOnMounted()
        },
        /**
         * 单击输入框后显示 编辑变量 对话框 或者输入选择对话框
         * @param event
         */
        inputClickEventHandler(event) {
            let inputId = event
            if (event instanceof Event) {
                inputId = event.target['id']
            }
            console.log('单击输入框后显示',inputId);

            let editable=this.isEditable
            if(htisEditableList&&htisEditableList[inputId]!=null){
                editable=htisEditableList[inputId]
            }
            console.log(editable)
            if (!editable) {
                return
            }

            let inputConfig = this.inputCfgInfo[inputId]

            if (!inputConfig) {
                inputConfig = inputCfgInfoList[inputId]
                if(inputConfig){
                    this.inputCfgInfo[inputId] = inputConfig
                }
            }

            if (!inputConfig) {
                inputConfig = this.getDefaultInputConfigObj(inputId)
                this.inputCfgInfo[inputId] = inputConfig
            }

            if (this.isSignInput(inputConfig)) {
                //去掉合同内的签名签名，只显示已有签名
                // return

                //签名后直接上传后台
                // const userInfo = JSON.parse(localStorage.getItem('_userinfo'))
                // this.$signature().then(base64 => {
                //     this.$http.post("/file/upload", {
                //         zjxh: 15,
                //         ywbh: this.ywbh,
                //         zjmc: '电子签名',
                //         ywmcxh: -1,
                //         czzt: userInfo.grqch,
                //         czztdm: userInfo.zjhm,
                //         imgdata: base64.split(',')[1],
                //         suffix: 'png'
                //     }).then(res => {
                //         //查询后台数据接口，更新签名区域图片
                //
                //         queryContractBaseData(this.htlx, this.ywbh).then(applyInfo => {
                //             console.log('baseData', applyInfo)
                //             this.wdlb = this.ywInfo.wdlb
                //             applyInfo = ywInfoTranslate(this.htlx, applyInfo)
                //             console.log(applyInfo)
                //
                //             //查找所有签名输入框，全部更新
                //             for (let inputId in this.inputCfgInfo) {
                //                 let oneCfg = this.inputCfgInfo[inputId]
                //                 if (this.isSignInput(oneCfg)) {
                //                     //重置变量
                //                     let inputConfig = oneCfg
                //
                //                     let keys = inputConfig.valueKey.key.split("#")
                //                     let targetValue = applyInfo
                //                     let isFindValue = true
                //                     for (let oneKey of keys) {
                //                         targetValue = targetValue[oneKey]
                //                         if (!targetValue) {
                //                             isFindValue = false
                //                             break
                //                         }
                //                     }
                //                     let inputDom = document.getElementById(inputId)
                //                     inputConfig.value = targetValue || inputConfig.value
                //                     if (inputConfig.value) {
                //                         if (inputConfig.value instanceof Array) {
                //                             if (inputConfig.value.length > 0) {
                //                                 let html = ''
                //                                 for (let base64 of inputConfig.value) {
                //                                     html += `<img class="sign-img" src="${base64}"/>`
                //                                 }
                //                                 inputDom.innerHTML = html
                //                             } else {
                //                                 // inputDom.innerHTML = `<!--<span class="sign-tip" ></span>-->`
                //                                 inputDom.innerHTML = `<img class="sign-img print-display-none" src="${this.baseUrl + '/img/signArea-holder.png'}"/>`
                //                             }
                //                         } else {
                //                             inputDom.innerHTML = `<img class="sign-img" src="${inputConfig.value}" />`
                //                         }
                //                     } else {
                //                         //签名都从后台操作
                //                         // inputDom.innerHTML = `<span class="sign-tip" ></span>`
                //
                //                         inputDom.innerHTML = `<img class="sign-img print-display-none" src="${this.baseUrl + '/img/signArea-holder.png'}"/>`
                //                     }
                //
                //                 }
                //             }
                //         })
                //     })
                //
                // }).catch(err => {
                //     console.log(err)
                //     this.$message.error('签名失败')
                // })

            } else if (inputConfig.inputType !== INPUT_TYPE_USE_YW_INFO) {
                this.tmpInputConfig = inputConfig
                this.tmpInputValue = this.tmpInputConfig.value||''
                this.tmpInputValue=this.tmpInputValue.replace(/<br>/g, '\n').replace(/&#12288;/g, '&nbsp;&nbsp;&nbsp;').replace(/&nbsp;/g, ' ')
                //this.tmpInputValue=this.tmpInputValue.replace(/<br>/g, '\n').replace(/&#160;/g, ' ')
                this.tmpDwInputHistory = this.history.publicData[inputId] || []
                if(!this.tmpDwInputHistory||this.tmpDwInputHistory.length==0){
                    this.tmpDwInputHistory = historyList.publicData[inputId] || []
                }
                if(!this.tmpDwInputHistory||this.tmpDwInputHistory.length==0) {
                    this.tmpInputHistory = this.history.privateData[inputId] || []
                    if (!this.tmpInputHistory || this.tmpInputHistory.length == 0) {
                        this.tmpInputHistory = historyList.privateData[inputId] || []
                    }
                }
				
                this.tmpIsUseHistory = inputConfig.inputType === INPUT_TYPE_FREE_INPUT_WITH_HISTORY;

                this.tmpInputConfig = inputConfig
				
				/* if(window.baseConfig.versionType.indexOf('北海') != -1 && this.htlx.indexOf("HTMB-MMHT-CLFW-ZX")!=-1) {
					if(inputId=='ht-input-254'){
						console.log('ht-input-254',this.tmpInputValue)
						console.log('ht-input-255',this.tmpInputValue['ht-input-255'])
					}
				} */
				//张健彬20220512-004，邢台环境期房买卖合同输入框为读取历史数据的不允许再次编辑
				if(window.baseConfig.versionType.indexOf('邢台') != -1 && (this.htlx.indexOf("MMHT-QFFW")!=-1 || this.htlx.indexOf("MMHT-XFFW")!=-1)) {
					if(this.tmpIsUseHistory){
						this.editInputValueDialog = false
					}else{
						this.editInputValueDialog = true
				    }
				}else{
					this.editInputValueDialog = true
				}
				
                //this.editInputValueDialog = true
            }
        },
        /**
         * 判断是签名输入框
         */
        isSignInput(inputConfig) {
            return inputConfig && inputConfig && inputConfig.inputType === INPUT_TYPE_USE_YW_INFO &&
                (inputConfig.valueKey.key === 'jdr#qm'
                    || inputConfig.valueKey.key === 'ydr#qm'
                    || inputConfig.valueKey.key === 'jdr#dlrqm'
                    || inputConfig.valueKey.key === 'ydr#dlrqm'
                    || inputConfig.valueKey.key.indexOf("#qm")!=-1
                    || inputConfig.valueKey.key.indexOf("#dlrqm")!=-1
					|| inputConfig.valueKey.key === 'jdr#fddlrqm');
        },
        /**
         * 判断是签名输入框
         */
        isQRCodeInput(inputConfig) {
            return inputConfig && inputConfig && inputConfig.inputType === INPUT_TYPE_USE_YW_INFO &&
                (inputConfig.valueKey.key === 'hd#mmhtewm'
                    ||inputConfig.valueKey.key === 'hd#mmhtewm_yc'
                    || inputConfig.valueKey.key === 'hd#dyhtewm'
                    || inputConfig.valueKey.key === 'hd#jkhtewm'
                    || inputConfig.valueKey.key === 'hd#zlhtewm'
                    || inputConfig.valueKey.key === 'hd#dbhtewm'
                    || inputConfig.valueKey.key === 'hd#tghtewm')
        },
        /**
         * 判断是附件图片
         */
        isFjInput(inputConfig) {
            return inputConfig && inputConfig && inputConfig.inputType === INPUT_TYPE_USE_YW_INFO &&
                inputConfig.valueKey.key.indexOf("fj-") !== -1;
        },
        /**
         * 单击复选框后处理事件
         * @param event
         */
        checkboxClickEventHandler(event) {
			console.log(event)
            let checkboxId = event
            if (event instanceof Event) {
                checkboxId = event.target['id']
            }

            let editable=this.isEditable
            if(htisEditableList&&htisEditableList[checkboxId]!=null){
                editable=htisEditableList[checkboxId]
            }
            console.log(editable)
            if (!editable) {
                return
            }

            let dom = document.getElementById(checkboxId)
            let checkboxConfig = this.checkboxCfgInfo[checkboxId]
            if (!checkboxConfig) {
                checkboxConfig = checkboxCfgInfoList[checkboxId]
                if (checkboxConfig) {
                    this.checkboxCfgInfo[checkboxId] = checkboxConfig
                }
            }

            if (checkboxConfig && checkboxConfig.value) {
                dom.classList.remove('icon-checkbox-fill')
                dom.classList.add('icon-checkbox')
                this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: false}
                checkboxCfgInfoList[checkboxId] = {id: checkboxId, value: false}
            } else {
                dom.classList.remove('icon-checkbox')
                dom.classList.add('icon-checkbox-fill')
                this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: true}
                checkboxCfgInfoList[checkboxId] = {id: checkboxId, value: true}
            }
        },

        /**
         * 单击switch后处理事件
         * @param event
         */
        switchClickEventHandler(event) {
         
            let switchId = event
            if (event instanceof Event) {
                switchId = event.target['id']
            }

            let editable=this.isEditable
            if(htisEditableList&&htisEditableList[switchId]!=null){
                editable=htisEditableList[switchId]
            }
            console.log(editable)
            if (!editable) {
                return
            }

            let dom = document.getElementById(switchId).getElementsByTagName('span')
            if (dom[0] && dom[1]) {
                let switchConfig = this.switchCfgInfo[switchId]
                if(!switchConfig){
                    switchConfig = switchCfgInfoList[switchId]
                    if (switchConfig) {
                        this.switchCfgInfo[switchId] = switchConfig
                    }
                }
                if (switchConfig && switchConfig.value) {
                    dom[0].classList.remove('icon-switch-on')
                    dom[0].classList.add('icon-switch-off')
                    dom[1].innerHTML = '否'
                    this.switchCfgInfo[switchId] = {id: switchId, value: false}
                    switchCfgInfoList[switchId] = {id: switchId, value: false}
                } else {
                    dom[0].classList.remove('icon-switch-off')
                    dom[0].classList.add('icon-switch-on')
                    dom[1].innerHTML = '是'
                    this.switchCfgInfo[switchId] = {id: switchId, value: true}
                    switchCfgInfoList[switchId] = {id: switchId, value: true}
                }
            }
        },

        /**
         *  输入框内容编辑的对话框确定后的回调
         * */
        editInputValueDialogSave() {
			console.log('输入框内容编辑的对话框确定后的回调');
            //dom赋值并更新到配置信息中
            let inputDom = document.getElementById(this.tmpInputConfig.id)
			
			/* console.log('回调1',this.tmpInputConfig);
			console.log('回调2',this.tmpInputValue);
			console.log('回调3',inputDom); */
            if (inputDom) {
                let repTmpInputValue=this.tmpInputValue||''
                repTmpInputValue=repTmpInputValue.replace(/\n/g, '<br>').replace(/ /g, '&nbsp;').replace(/&nbsp;&nbsp;&nbsp;/g, '&#12288;')
                //repTmpInputValue=repTmpInputValue.replace(/\n/g, '<br>').replace(/ /g, '&#160;').replace(/&nbsp;/g, '&#160;')
                inputCfgInfoList[this.tmpInputConfig.id]= {
                    ...inputCfgInfoList[this.tmpInputConfig.id],
                    value: repTmpInputValue
                }
                this.inputCfgInfo[this.tmpInputConfig.id] = {
                    ...this.inputCfgInfo[this.tmpInputConfig.id],
                    value: repTmpInputValue
                }


                this.setInputDomInnerText(inputDom, repTmpInputValue)
            }
            //还原状态
            this.tmpInputValue = ''
            this.tmpInputHistory = []
            this.tmpDwInputHistory = []
            this.tmpIsUseHistory = false
            this.tmpInputConfig = {}
            this.editInputValueDialog = false
        },
        /**
         *  设置输入框显示文本
         */
        setInputDomInnerText(dom, text) {
            if (text && text!=='') {
                dom.innerHTML = `&nbsp;${text}&nbsp;`
            } else {
                dom.innerHTML = `&nbsp;&nbsp;${this.placeholder}&nbsp;&nbsp;`
            }
        },
        /**
         * 用inputCfg初始化html,用于保存时更新html
         */
        updateHtmlBeforeSave() {
            //在填写合同内容时，查询业务信息初始化各个输入框,带入数据
            this.getEditDom().innerHTML = this.originHtml
            let htInputIds = []
            let htnrHtml = this.originHtml
            if (htnrHtml) {
                htInputIds = htnrHtml.match(/ht-input-\d+/g);
                htInputIds = new Set(htInputIds)
            }
            console.log(htInputIds)

            //循环所有输入框
            for (let inputId of htInputIds) {
                let inputDomCfg = this.inputCfgInfo[inputId]
                if (!inputDomCfg) {
                    inputDomCfg = this.getDefaultInputConfigObj(inputId)
                }

                if (inputDomCfg.value) {
                    let inputDom = document.getElementById(inputId)
                    if (inputDom) {
                        this.setInputDomInnerText(inputDom, inputDomCfg.value)
                    }
                }
            }
            let htCheckboxIds = []
            if (htnrHtml) {
                htCheckboxIds = htnrHtml.match(/ht-checkbox-\d+/g);
                htCheckboxIds = new Set(htCheckboxIds)
            }
            console.log(htCheckboxIds)
            //循环所有checkbox
            for (let checkboxId of htCheckboxIds) {
                let inputDomCfg = this.checkboxCfgInfo[checkboxId]
                if (!inputDomCfg) {
                    inputDomCfg = this.getDefaultCheckboxConfigObj(checkboxId)
                }

                let inputDom = document.getElementById(checkboxId)
                if (inputDom) {
                    if (inputDomCfg.value) {
                        inputDom.classList.remove('icon-checkbox')
                        inputDom.classList.add('icon-checkbox-fill')
                    } else {
                        inputDom.classList.remove('icon-checkbox-fill')
                        inputDom.classList.add('icon-checkbox')

                    }
                }
            }

            let htSwitchIds = []
            if (htnrHtml) {
                htSwitchIds = htnrHtml.match(/ht-checkbox-\d+/g);
                htSwitchIds = new Set(htSwitchIds)
            }
            console.log(htSwitchIds)
            //循环所有 switch
            for (let switchId of htSwitchIds) {
                let inputDomCfg = this.switchCfgInfo[switchId]
                if (!inputDomCfg) {
                    inputDomCfg = this.getDefaultSwitchConfigObj(switchId)
                }

                let inputDom = document.getElementById(switchId)
                if (inputDom) {
                    if (inputDomCfg.value) {
                        inputDom.classList.remove('icon-switch-off')
                        inputDom.classList.add('icon-switch-on')
                    } else {
                        inputDom.classList.remove('icon-switch-on')
                        inputDom.classList.add('icon-switch-off')
                    }
                }
            }
        },
        /**
         * 单击输入框后显示 编辑变量 对话框 或者输入选择对话框
         * @param event
         */
        pictureClickEventHandler(event) {
            if (!this.isEditable) {
                return
            }
            let inputId = event
            if (event instanceof Event) {
                inputId = event.target['id']
            } else {
                let dom = document.getElementById(inputId)
                let classList = dom.classList
                console.log('classList', classList)
            }
            let filedom = document.getElementById(inputId+"_file")
            filedom.click()
            console.log('filedom', filedom)
            console.log('filedomid', filedom.id)
        },
        /**
         * 选中图片时的处理
         * @param {*} fileObj input file元素
         * @param {*} el //选中后用于显示图片的元素ID
         * @param {*} btnel //未选中图片时显示的按钮区域ID
         */
        onFileChangeEventHandler(event){
            console.log('onFileChangeEventHandler')
            if (!this.isEditable) {
                return
            }
            let inputId = event
            if (event instanceof Event) {
                inputId = event.target['id']
            }
            let windowURL = window.URL || window.webkitURL
            let dataURL
            let fileId=inputId+"_file"
            let fileObj=document.getElementById(fileId)
            if (fileObj && fileObj.files && fileObj.files[0]) {
                //console.log('fileObj',fileObj.files)
                dataURL = windowURL.createObjectURL(fileObj.files[0])

                // 生成一个文件读取的对象
                const reader = new FileReader();
                reader.onload = ( (ev) => {
                    // base64码
                    let imgbase64 =ev.target.result;//或e.target都是一样的

                    let strLength = imgbase64.length;
                    let fileLength = parseInt(strLength - (strLength / 8) * 2);
                    // 由字节转换为KB
                    let size  = (fileLength/ 1024).toFixed(2);
                    console.log('imgsize',size)
                    if(size>2048){
                        this.$message.warning('图片不能超过2M'+" 006ZX")
                        return
                    }
                    let idx = new Date().getTime();
                    let imgIdPrefix = inputId+"_img_"+idx
                    let imgDeleteIdPrefix = inputId+"_imgdelete_"+idx
                    let imgHtml=`<div id='${imgDeleteIdPrefix}'><span  onclick="${PICTURE_DELETE_HANDLER_NAME}('${imgDeleteIdPrefix}')" class="fj-img-delete">删除</span>
                               <img id='${imgIdPrefix}' class="fj-img" src="${imgbase64}"  /><br><br></div>`
                    let imagesId=inputId+"_images"
                    let imagesDom = document.getElementById(imagesId)
                    imagesDom.innerHTML = imagesDom.innerHTML+imgHtml

                })
                //发起异步读取文件请求，读取结果为data:url的字符串形式，
                reader.readAsDataURL(fileObj.files[0]);
            }
        },
        /**
         * 图片压缩
         */
        compressImg(img, width, height) {
            let strLength = img.src.length;
            console.log('strLength',strLength)
            let fileLength = parseInt(strLength - (strLength / 8) * 2);
            // 由字节转换为KB
            let size  = (fileLength/ 1024).toFixed(2);
            console.log('imgsize',size)
            if(img.src.length <204800) { //小于200K的压缩
                return img.src;
            }
            //用于压缩图片的canvas
            console.log(width + "," + height)
            let canvas = document.createElement("canvas");
            let ctx = canvas.getContext('2d');

            let initSize = img.src.length;


            canvas.width = width
            console.log(width)
            canvas.height = height ;
            //铺底色
            ctx.fillStyle = "#fff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.drawImage(img, 0, 0, width, height );

            //进行最小压缩
            let dataURL = canvas.toDataURL('image/jpeg', 1);

            console.log('压缩前：' + initSize);
            console.log('压缩后：' + dataURL.length);
            console.log('压缩率：' + ~~(100 * (initSize - dataURL.length) / initSize) + "%");
            console.log(dataURL)
            return dataURL;
        },
        fileDeleteEventHandler(event){
            console.log('onFileChangeEventHandler')
            if (!this.isEditable) {
                return
            }
            let imgDeleteIdPrefix = event
            if (event instanceof Event) {
                imgDeleteIdPrefix = event.target['id']
            }
            let imgDelete=document.getElementById(imgDeleteIdPrefix)
            imgDelete.remove()
        },
	
		
        /**
         *  初始化合同内容中的数据数据（合同第一次填写时使用）
         */
        async initHtContentInputText(htnrHtml, ywInfo, onlyYwInfo = false,isFirstInit = false) {
            this.isshowload=false

            if (!this.isReplaceByApplyInfo) {
                return
            }
            if (!this.isEditable && !isFirstInit) {
                onlyYwInfo = true
            }


            let htCheckIds = []
            if (htnrHtml) {
                htCheckIds = htnrHtml.match(/ht-checkbox-\d+/g);
                htCheckIds = new Set(htCheckIds)
            }
            console.log('htCheckIds',htCheckIds)
            for (let checkboxId of htCheckIds) {
                if(this.isComponent){
                    htisEditableList[checkboxId]=this.isEditable
                }
                let checkbokDom = document.getElementById(checkboxId)
                if (!onlyYwInfo) {
                    if (checkbokDom) {
                        if (this.history && this.history.publicData && this.history.publicData[checkboxId]
                            && this.htlx.indexOf("HTMB-MMHT-CLFW")==-1 && this.wdmc.indexOf("【")==-1) {
                            let cktext = this.history.publicData[checkboxId]
                            if (cktext instanceof Array) {
                                //按照时间排序
                                cktext = cktext.sort(this.sortedByDate)
                                cktext = cktext[0] || {}
                                cktext = cktext.value
                            } else {
                                cktext = false
                            }
                            if (cktext) {
                                checkbokDom.classList.remove('icon-checkbox')
                                checkbokDom.classList.add('icon-checkbox-fill')
                                this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: true}
                                checkboxCfgInfoList[checkboxId] = {id: checkboxId, value: true}
                            }else{
                                checkbokDom.classList.remove('icon-checkbox-fill')
                                checkbokDom.classList.add('icon-checkbox')
                                this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: false}
                                checkboxCfgInfoList[checkboxId] = {id: checkboxId, value: false}
                            }
                        }
                    }
                }
				
				//20240624北海租赁合同中抵押情况复选框勾选判断
				if (checkbokDom && window.baseConfig.versionType.indexOf('北海') !== -1) {
					console.log('进入北海合同判断===',this.htlx);
					if(this.htlx.indexOf("-ZLHT-QBFW")==-1 || this.htlx.indexOf("-MMHT-XFFW")==-1 || this.htlx.indexOf("-MMHT-CLFW")==-1){
						let checkbokDom = document.getElementById(checkboxId)
						///抵押情况复选框
						if(ywInfo.zlbaxx.zlqyqk || ywInfo.ydq.fwdyqk ){
							if('ht-checkbox-30'== checkboxId || 'ht-checkbox-1'== checkboxId || 'ht-checkbox-68'== checkboxId){
								if(ywInfo.zlbaxx.zlqyqk=='已设立抵押' || ywInfo.ydq.fwdyqk=='已设立抵押'){
									checkbokDom.classList.remove('icon-checkbox')
									checkbokDom.classList.add('icon-checkbox-fill')
								}else{
									checkbokDom.classList.remove('icon-checkbox-fill')
									checkbokDom.classList.add('icon-checkbox')
								}
								this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: true}
								checkboxCfgInfoList[checkboxId] = {id: checkboxId, value: true}
								htisEditableList[checkboxId]=false
							}else if('ht-checkbox-31'== checkboxId || 'ht-checkbox-2'== checkboxId || 'ht-checkbox-69'== checkboxId){
								if(ywInfo.zlbaxx.zlqyqk=='未设立抵押' || ywInfo.ydq.fwdyqk=='未设立抵押'){
									checkbokDom.classList.remove('icon-checkbox')
									checkbokDom.classList.add('icon-checkbox-fill')
								}else{
									checkbokDom.classList.remove('icon-checkbox-fill')
									checkbokDom.classList.add('icon-checkbox')
								}
								this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: true}
								checkboxCfgInfoList[checkboxId] = {id: checkboxId, value: true}
								htisEditableList[checkboxId]=false
							}
						}
				    }
					if(this.htlx.indexOf("-MMHT-XFFW")==-1 || this.htlx.indexOf("-MMHT-CLFW")==-1){
						let checkbokDom = document.getElementById(checkboxId)
						///租赁情况复选框
						if(ywInfo.ydq.zlbaqk){
							if('ht-checkbox-140'== checkboxId || 'ht-checkbox-73'== checkboxId ){
								if(ywInfo.ydq.zlbaqk=='已出租'){
									checkbokDom.classList.remove('icon-checkbox')
									checkbokDom.classList.add('icon-checkbox-fill')
								}else{
									checkbokDom.classList.remove('icon-checkbox-fill')
									checkbokDom.classList.add('icon-checkbox')
								}
								this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: false}
								checkboxCfgInfoList[checkboxId] = {id: checkboxId, value: false}
								htisEditableList[checkboxId]=false
							}else if('ht-checkbox-141'== checkboxId || 'ht-checkbox-74'== checkboxId){
								if(ywInfo.ydq.zlbaqk=='未出租'){
									checkbokDom.classList.remove('icon-checkbox')
									checkbokDom.classList.add('icon-checkbox-fill')
								}else{
									checkbokDom.classList.remove('icon-checkbox-fill')
									checkbokDom.classList.add('icon-checkbox')
								}
								this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: false}
								checkboxCfgInfoList[checkboxId] = {id: checkboxId, value: false}
								htisEditableList[checkboxId]=false
							}
					    }
					}
				}
				
                if (checkbokDom) {
                    let temcheckbokVlue=false
                    if(checkbokDom.classList.contains('icon-checkbox-fill')){
                        temcheckbokVlue=true
                    }
                    if(!this.checkboxCfgInfo[checkboxId]){
                        this.checkboxCfgInfo[checkboxId] = {id: checkboxId, value: temcheckbokVlue}
                    }
                }
            }

            let htSwitchIds = []
            if (htnrHtml) {
                htSwitchIds = htnrHtml.match(/ht-switch-\d+/g);
                htSwitchIds = new Set(htSwitchIds)
            }
            console.log('htSwitchIds',htSwitchIds)
            for (let switchId of htSwitchIds) {
                if(this.isComponent) {
                    htisEditableList[switchId] = this.isEditable
                }
            }

            //在填写合同内容时，查询业务信息初始化各个输入框,带入数据
            let htInputIds = []
            if (htnrHtml) {
                htInputIds = htnrHtml.match(/ht-input-\d+/g);
				//对于合同中多套房屋第三条到第四条的逻辑特殊处理
				if(this.ywInfo.h && this.ywInfo.h.length>1 && (this.htlx.indexOf('MMHT-QFFW') != -1 || this.htlx.indexOf('MMHT-XFFW') != -1)){
					let baseStr = htnrHtml.substring(htnrHtml.indexOf("商品房基本情况")+7,htnrHtml.indexOf("第四条"));
					let basearr1 = baseStr.match(/\((.+?)\)/g);
					for (let i=0;basearr1.length > i;i++){
						let base_jq=basearr1[i].substring(basearr1[i].indexOf("('")+2,basearr1[i].indexOf("')"));
						htInputIds.push(base_jq);
					}
				}
                htInputIds = new Set(htInputIds)
            }
            console.log('htInputIds',htInputIds)
			console.log('this.ywInfo信息',this.ywInfo)
			

            //循环所有输入框
            for (let inputId of htInputIds) {
                if(this.isComponent){
                    htisEditableList[inputId]=this.isEditable
                }

                let inputDomCfg = this.inputCfgInfo[inputId]
                if (!inputDomCfg) {
                    inputDomCfg = this.getDefaultInputConfigObj(inputId)
                    this.inputCfgInfo[inputId] = inputDomCfg
                }
		
		        //20240814邢台合同第六条计价方式显修改
				if(window.baseConfig.versionType.indexOf('邢台') !== -1 && inputDomCfg.id=='ht-input-86' && this.htlx.indexOf("HTMB-MMHT-QF")!=-1){
					var jjfskey=inputDomCfg.value
					if(jjfskey=='3'){
						ywInfo.ydq.cjjg='/'
						ywInfo.ydq.cjjgdx='/'
					}
				}
				
				
				
                let inputDom = document.getElementById(inputId)
                if (inputDom) {
                    //设置输入框的可编辑状态
                    // inputDom.contentEditable = 'false'
                    //设置输入框颜色
                    // if (inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO) {
                    //     inputDom.classList.remove('color-red')
                    //     inputDom.classList.add('color-blue')
                    //     // inputDom.style.color = colorNonEditable
                    // } else {
                    //     inputDom.classList.remove('color-blue')
                    //     inputDom.classList.add('color-red')
                    //     // inputDom.style.color = colorEditable
                    // }

                    //自动带入业务数据信息
                    if (inputDomCfg.inputType === INPUT_TYPE_USE_YW_INFO) {
                        let qzdwid=""
                        let qzdwidKey=""
                        if(inputDomCfg.valueKey.key.indexOf("#qm")!=-1){//签名
                            qzdwidKey="qzdwid"
                        }
						
                        let keys = inputDomCfg.valueKey.key.split("#")
                        let targetValue = ywInfo
						//已等权成交价格转转大写
						if(targetValue.ydq && targetValue.ydq.cjjgdx && targetValue.ydq.cjjg && targetValue.ydq.cjjg!="" ){
							targetValue.ydq.cjjgdx=this.$bit.digitUppercase(targetValue.ydq.cjjg+'');
						}
						
                        let isFindValue = true
                        for (let oneKey of keys) {
                            targetValue = targetValue[oneKey]
                            if(qzdwidKey&&qzdwidKey!=""&&qzdwid==""){
                                qzdwid=targetValue[qzdwidKey]
                            }
                            if (!targetValue) {
                                isFindValue = false
                                break
                            }
                        }
                        if (this.isSignInput(inputDomCfg)) {
                            console.log('inputDomCfg',inputDomCfg)
                            var classVal = inputDom.getAttribute("class");
                            classVal = classVal.concat(" text-link");
                            inputDom.setAttribute("class",classVal );
                            let qzdwidHtml='<span class="sign-qzdwid"></span>'
                            if(qzdwidKey&&qzdwidKey!=""){
                                console.log('qzdwid',qzdwid)
                                qzdwid="签章-"+(qzdwid?qzdwid:'')
                                qzdwidHtml='<span class="sign-qzdwid">'+qzdwid+'</span><br>'
                            }
                            //签名字段特殊处理
                            inputDomCfg.value = targetValue || inputDomCfg.value
                            if (inputDomCfg.value) {
                                if (inputDomCfg.value instanceof Array) {
                                    if (inputDomCfg.value.length > 0) {
                                        let html = ''
                                        for (let base64 of inputDomCfg.value) {
                                            html += `<img class="sign-img" src="${base64}"/>`
                                        }
                                        inputDom.innerHTML = html
                                    } else {
                                        // inputDom.innerHTML = `<span class="sign-tip" ></span>`
                                        inputDom.innerHTML = `<img class="sign-img print-display-none" src="${this.baseUrl + '/img/signArea-holder.png'}"/>`
                                    }
                                } else if(inputDomCfg.value.indexOf('#') === -1){
                                    inputDom.innerHTML = `<img class="sign-img" src="${inputDomCfg.value}" />`
                                } else {
                                    inputDom.innerHTML = `<img class="sign-img print-display-none" src="${this.baseUrl + '/img/signArea-holder.png'}"/>`
                                }
                            } else {
                                //签名都从后台操作
                                inputDom.innerHTML = `<img class="sign-img print-display-none" src="${this.baseUrl + '/img/signArea-holder.png'}"/>`
                            }
                            inputDom.innerHTML =qzdwidHtml+ inputDom.innerHTML
                        }else if(this.isQRCodeInput(inputDomCfg)){
                            inputDomCfg.value = targetValue || inputDomCfg.value
                            if(inputDomCfg.value && inputDomCfg.value.indexOf('#') === -1){
                                //console.log('inputDomCfg.valueKey.key',inputDomCfg.valueKey.key)
                                if(inputDomCfg.valueKey.key.indexOf('_yc') !== -1){
                                    inputDom.innerHTML =  `<img class="qrcode-img  qrcode-img-none" src="${inputDomCfg.value}" />`
                                }else{
                                    inputDom.innerHTML =  `<img class="qrcode-img" src="${inputDomCfg.value}" />`
                                }
                            }else{
                                inputDom.innerHTML = `<img class="qrcode-img print-display-none" src="${this.baseUrl + '/img/QRCode-holder.png'}"/>`
                            }
                        }else if(this.isFjInput(inputDomCfg)){
                            //console.log('targetValue',targetValue)
                            inputDomCfg.value = targetValue || inputDomCfg.value
                            //console.info(inputDomCfg.value);
                            if (inputDomCfg.value instanceof Array) {
                                if (inputDomCfg.value.length > 0) {
                                    let html = ''
                                    for (let base64 of inputDomCfg.value) {
                                        html += `<img class="fj-img" src="${base64}"/>`
                                    }
                                    inputDom.innerHTML = html
                                } else {
                                    inputDom.innerHTML = `<img class="fj-img print-display-none" src=""/>`
                                }
                            } else if(inputDomCfg.value.indexOf('#') === -1){
                                inputDom.innerHTML = `<img class="fj-img" src="${inputDomCfg.value}" />`
                            } else {
                                inputDom.innerHTML = `<img class="fj-img print-display-none" src=""/>`
                            }
                        } else {
                            var ikey1=inputDomCfg.valueKey.key
                            if(this.llywmc&&this.llywmc.indexOf("更内容")!=-1&&this.htlx.indexOf("HTMB-MMHT-QFQF")!=-1
                                &&(ikey1.indexOf("httk_fj#")!=-1||ikey1.indexOf("httk3_0#")!=-1||ikey1.indexOf("httk3_3#")!=-1
                                    ||ikey1.indexOf("httk3_4#")!=-1 ||ikey1.indexOf("httk3_5#")!=-1 ||ikey1.indexOf("httk4_y#")!=-1
                                    ||ikey1.indexOf("httk4_g#")!=-1 ||ikey1.indexOf("httk5_3#")!=-1 ||ikey1.indexOf("httk6_1#")!=-1
                                    ||ikey1.indexOf("httk8_3#")!=-1 ||ikey1.indexOf("httk10_y#")!=-1 ||ikey1.indexOf("httk2_6#")!=-1
                                )
                            ){
                                    var iclassVal1 = inputDom.getAttribute("class");
                                    iclassVal1 = iclassVal1.replace("color-blue","color-red");
                                    inputDom.setAttribute("class",iclassVal1 );
                                    console.info('inputDomCfg',inputDomCfg)
                                    if (isFindValue) {
                                        inputDomCfg.value = targetValue
                                        this.setInputDomInnerText(inputDom, targetValue)
                                    }
                                    inputDomCfg.inputType=INPUT_TYPE_FREE_INPUT_WITH_HISTORY
                                    this.inputCfgInfo[inputId] = inputDomCfg
                                    inputCfgInfoList[inputId]=inputDomCfg
                                    if(!onlyYwInfo&&this.isEditable){
                                        htisEditableList[inputId]=true
                                    }

                                    this.setInputDomInnerText(inputDom)

                            }else{
                                if (isFindValue) {
                                    inputDomCfg.value = targetValue
                                    this.setInputDomInnerText(inputDom, targetValue)
                                } else {
                                    if(this.htlx.indexOf("HTMB-MMHT-XF")!=-1||this.htlx.indexOf("HTMB-MMHT-QF")!=-1){
                                        var ikey=inputDomCfg.valueKey.key
                                        if(ikey.indexOf("xsxx#")!=-1||ikey.indexOf("ydw#")!=-1||ikey.indexOf("#qlxz")!=-1){
                                            var iclassVal = inputDom.getAttribute("class");
                                            iclassVal = iclassVal.replace("color-blue","color-red");
                                            inputDom.setAttribute("class",iclassVal );
                                            //console.info('inputDomCfg',inputDomCfg)
											inputDomCfg.inputType=INPUT_TYPE_FREE_INPUT_WITH_HISTORY
											if(window.baseConfig.versionType.indexOf('邢台') !== -1){
												inputDomCfg.inputType=INPUT_TYPE_FREE_INPUT
											}
                                            inputDomCfg.value=''
                                            this.inputCfgInfo[inputId] = inputDomCfg
                                            inputCfgInfoList[inputId]=inputDomCfg
                                            if(!onlyYwInfo&&this.isEditable){
                                                htisEditableList[inputId]=true
                                            }
                                        }
										if(window.baseConfig.versionType.indexOf('济源') !== -1 && ikey.indexOf("zjtg#")!=-1){
										    var icl_Val = inputDom.getAttribute("class");
										    icl_Val = icl_Val.replace("color-blue","color-red");
										    inputDom.setAttribute("class",icl_Val );
										    //console.info('inputDomCfg',inputDomCfg)
										    inputDomCfg.inputType=INPUT_TYPE_FREE_INPUT_WITH_HISTORY
										    inputDomCfg.value=''
										    this.inputCfgInfo[inputId] = inputDomCfg
										    inputCfgInfoList[inputId]=inputDomCfg
										    if(!onlyYwInfo&&this.isEditable){
										        htisEditableList[inputId]=true
										    }
										}
                                    }
                                    inputDomCfg.value = inputDomCfg.value || ''
                                    this.setInputDomInnerText(inputDom)
                                }
                            }
                        }
                    } else if (inputDomCfg.inputType === INPUT_TYPE_FREE_INPUT_WITH_HISTORY) {
						if((window.baseConfig.versionType.indexOf('北海') !== -1 && window.baseConfig.versionType.indexOf('合浦') ==0) && (inputDomCfg.id=='ht-input-10058839' || inputDomCfg.id=='ht-input-112') && (this.htlx.indexOf("MMHT-QFFW")!=-1 || this.htlx.indexOf("MMHT-XFFW")!=-1)){
							console.log('北海工抵房',this.ywInfo)
							if(this.ywInfo.ydq.sfgdf && this.ywInfo.ydq.sfgdf=='工抵房'){
								var i_classVal = inputDom.getAttribute("class");
								i_classVal = i_classVal.replace("color-red","color-blue");
								inputDom.setAttribute("class",i_classVal );
								inputDomCfg.inputType=INPUT_TYPE_FREE_INPUT_WITH_HISTORY
								inputDomCfg.value='工抵房'
								this.setInputDomInnerText(inputDom, inputDomCfg.value)
								this.inputCfgInfo[inputId] = inputDomCfg
								inputCfgInfoList[inputId]=inputDomCfg
								htisEditableList[inputId]=false
							}else{
								var icl_Val = inputDom.getAttribute("class");
								icl_Val = icl_Val.replace("color-blue","color-red");
								inputDom.setAttribute("class",icl_Val );
								//console.info('inputDomCfg',inputDomCfg)
								inputDomCfg.inputType=INPUT_TYPE_FREE_INPUT_WITH_HISTORY
								inputDomCfg.value=''
								this.setInputDomInnerText(inputDom, inputDomCfg.value)
								this.inputCfgInfo[inputId] = inputDomCfg
								inputCfgInfoList[inputId]=inputDomCfg
								if(!onlyYwInfo&&this.isEditable){
								    htisEditableList[inputId]=true
								}
							}
						}
                        if (onlyYwInfo) {
                            continue
                        }
                        if (!inputDomCfg.value && this.history && this.history.publicData && this.history.publicData[inputId]
                          && this.htlx.indexOf("HTMB-MMHT-CLFW")==-1 && this.wdmc.indexOf("【")==-1) {
                            let text = this.history.publicData[inputId]
                            if (text instanceof Array) {
                                //按照时间排序
                                text = text.sort(this.sortedByDate)
                                text = text[0] || {}
                                text = text.value
                            } else {
                                text = ''
                            }
                            inputDomCfg.value = text
                            this.setInputDomInnerText(inputDom, text)
                            this.inputCfgInfo[inputId] = inputDomCfg
                            inputCfgInfoList[inputId]=inputDomCfg
							
                        /*}else  if (!inputDomCfg.value && this.history && this.history.privateData && this.history.privateData[inputId]) {
                            let text = this.history.privateData[inputId]
                            if (text instanceof Array) {
                                //按照时间排序
                                text = text.sort(this.sortedByDate)
                                text = text[0] || {}
                                text = text.value
                            } else {
                                text = ''
                            }
                            inputDomCfg.value = text
                            this.setInputDomInnerText(inputDom, text)
                            this.inputCfgInfo[inputId] = inputDomCfg
                            inputCfgInfoList[inputId]=inputDomCfg
                            */
                        }else {
                            let domhtml=inputDom.innerHTML.replace(/【自由输入】/g,'').replace(/【读取历史数据】/g,'').replace(/&nbsp;/g,'')
							if(domhtml&&domhtml!==''&&(!inputDomCfg.value||inputDomCfg.value==='')){
                                inputDomCfg.value=domhtml
                                inputCfgInfoList[inputId]=inputDomCfg
                            }
                            this.setInputDomInnerText(inputDom,inputDomCfg.value)
                        }
                    } else {
                        if (onlyYwInfo) {
                            continue
                        }
						
                        let domhtml=inputDom.innerHTML.replace(/【自由输入】/g,'').replace(/【读取历史数据】/g,'').replace(/&nbsp;/g,'')
						if(domhtml&&domhtml!==''&&(!inputDomCfg.value||inputDomCfg.value==='')){
                            inputDomCfg.value=domhtml
                            inputCfgInfoList[inputId]=inputDomCfg
                        }
                        this.setInputDomInnerText(inputDom,inputDomCfg.value)
                    }
                }
            }

            if(!this.isEditable){
                let picDelDomList = document.getElementsByClassName('fj-img-delete')
                for (let dom of picDelDomList) {
                    dom.style.display ='none'
                }
                let picFileDomList = document.getElementsByClassName('picture_sc')
                for (let dom of picFileDomList) {
                    dom.style.display ='none'
                }
            }else{
                let picDelDomList = document.getElementsByClassName('fj-img-delete')
                for (let dom of picDelDomList) {
                    dom.style.display ='block'
                }
                let picFileDomList = document.getElementsByClassName('picture_sc')
                for (let dom of picFileDomList) {
                    dom.style.display ='block'
                }

            }

            //保存合同信息
            await this.saveContractOnInit()

            //缓存一份原有的配置信息
            for (let inputId in this.inputCfgInfo) {
                this.originInputCfgInfo[inputId]=this.inputCfgInfo[inputId].value
            }

            //缓存一份原有的配置信息
            for (let checkboxId in this.checkboxCfgInfo) {
                this.originCheckboxCfgInfo[checkboxId]=this.checkboxCfgInfo[checkboxId].value
            }
			
			if(ywInfo.ysxx.tddywfl || ywInfo.ysxx.zjgcdywfl){
				htnrHtml.replace("<span class='color-red iconfont icon-checkbox' id='ht-checkbox-1' onclick='__ht_template_checkbox_click_handler('ht-checkbox-1')' contenteditable='false'>",
				"<span class='color-red iconfont icon-checkbox' id='ht-checkbox-1' onclick='__ht_template_checkbox_click_handler('ht-checkbox-1')' contenteditable='true'>")
				this.checkboxClickEventHandler('ht-checkbox-1')
			}
			
			if(window.baseConfig.versionType.indexOf('盐城') !== -1 && ywInfo.ysxx.sfjfjfz && '1' == ywInfo.ysxx.sfjfjfz){
				this.checkboxClickEventHandler('ht-checkbox-19')
			}

        },
        sortedByDate(a, b) {
            let res = a.date.localeCompare(b.date)
            if (res > 0) {
                return -1
            } else if (res < 0) {
                return 1
            } else {
                return b.frequence - a.frequence
            }
        },

        /**
         * 获取默认的输入框配置参数对象
         *
         * */
        getDefaultInputConfigObj(inputId) {
            return {...defaultInputConfig, valueKey: {...defaultInputConfig.valueKey}, id: inputId}
        },
        /**
         * 获取默认的checkbox配置参数对象
         *
         * */
        getDefaultCheckboxConfigObj(checkboxId) {
            return {...defaultCheckboxConfig, id: checkboxId}
        },
        /**
         * 获取默认的switch配置参数对象
         *
         * */
        getDefaultSwitchConfigObj(switchId) {
            return {...defaultSwitchConfig, id: switchId}
        },

        /**
         *  打印按钮
         */
        async pdfBtnClick() {
            //自动保存
            if (this.isEditable) {
                await this.saveBtnClick(false)
            }
            let pdfUrl = `${window.baseConfig.baseUrl}/downloadContractByYwxhAndHtlx?ywbh=${this.ywbh}&htlx=${this.htlx}`
            const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
            console.log(allUrl)
            //资规-住建局展示合同给用户 一体机、ipad
            if(this.$bit.deviceType == 'PC'&&(JSON.parse(this.$bit.storage.getItem("_userinfo")).dqdwlb.indexOf('资规')!=-1||JSON.parse(this.$bit.storage.getItem("_userinfo")).dqdwlb.indexOf('住建')!=-1)&&window.baseConfig.versionType.indexOf('济源')==-1){
                if(this.$root.$children[0].$refs.externalDevices){
                    let externalDevices = this.$root.$children[0].$refs.externalDevices;
                    let data={
                        url:allUrl,
                        uuid:this.$bit.uuid(),
                        name:'ht'
                    }
                    externalDevices.seeHtorSqb(data).then(res=>{
                        console.log(res)
                    })
                }
			}
			if(this.ywInfo.wjxh){
				this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + '/file/downloadpdf?id=' + this.ywInfo.wjxh) });
			} else {
				this.$router.push(allUrl)
			}
        },
        ywPdfPushTrigger() {
            setTimeout(() => {
                let pdfUrl = `${window.baseConfig.baseUrl}/downloadContractByYwxhAndHtlx?ywbh=${this.ywbh}&htlx=${this.htlx}&justupload=1`
                http_no_response.post(pdfUrl)
            },0)
        },
		createHtmlFile(){
			setTimeout(() => {
			    http_no_response.post('/createHtmlFileByYwbhAnaHtlx',{"ywbh":this.ywbh,"htlx":this.htlx,"justupload":1}).then(res=>{
					console.log(res)
				})
			},0)
		},
        /**
         *  打印按钮
         */
        printBtnClick() {
            pagePrint(printCss, this.getEditDom().innerHTML)
        },
		
		/**
		 * 新版页面询问笔录保存无加载
		 */
		async saveXWBLBtnClick(isMsg = true) {
		    if (!this.isEditable) {
		        return
		    }
		
		    for (let inputId in this.inputCfgInfo){
		        if(this.inputCfgInfo[inputId]&&inputCfgInfoList[inputId]){
		            this.inputCfgInfo[inputId].value=inputCfgInfoList[inputId].value
		        }
		    }
		    //使用原始html更新dom，防止用户自行修改html
		    // this.updateHtmlBeforeSave()
		    this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace(/【自由输入】/g,'&nbsp;&nbsp;'+this.placeholder+'&nbsp;&nbsp;').replace(/【读取历史数据】/g,'&nbsp;&nbsp;'+this.placeholder+'&nbsp;&nbsp;')

		    let Base64 = require('js-base64').Base64
		    let tmpYwInfo = {}
		    tmpYwInfo.htnr =Base64.encode( this.getEditDom().innerHTML )
		    tmpYwInfo.inputCfg = this.inputCfgInfo
		    tmpYwInfo.checkboxCfgInfo = this.checkboxCfgInfo
		    tmpYwInfo.switchCfgInfo = this.switchCfgInfo
		    tmpYwInfo.wdlb = this.wdlb
		    tmpYwInfo.ywbh = this.ywbh
		    tmpYwInfo.htlx = this.templateId
		    this.ywInfo = {...this.ywInfo,...tmpYwInfo}
			
			console.log("tmpYwInfo=====",tmpYwInfo);
			let saveContactDataResp = await saveContractData(tmpYwInfo)
			//处理历史数据
			let saveHistoryRes =await this.dealHistoryData(this.getEditDom().innerHTML);

			//调用pdf生成
			if(isMsg){
			    // this.ywPdfPushTrigger()
				//创建Html文件
			    //2022-7-28 连云港不生成合同
			    if(window.baseConfig.versionType.indexOf('连云港')==-1){
			        this.createHtmlFile()
			    }
			}		
		},
		
        /**
         *  保存按钮
         */
        async saveBtnClick(isMsg = true) {
            if (!this.isEditable) {
                return
            }

            for (let inputId in this.inputCfgInfo){
                if(this.inputCfgInfo[inputId]&&inputCfgInfoList[inputId]){
                    this.inputCfgInfo[inputId].value=inputCfgInfoList[inputId].value
                }
            }

            //使用原始html更新dom，防止用户自行修改html
            // this.updateHtmlBeforeSave()

            this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace(/【自由输入】/g,'&nbsp;&nbsp;'+this.placeholder+'&nbsp;&nbsp;').replace(/【读取历史数据】/g,'&nbsp;&nbsp;'+this.placeholder+'&nbsp;&nbsp;')

            if(this.llywmc&&this.llywmc.indexOf("期房")==-1){
                this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('预售许可证号/','')
            }

            if(this.htzt==="yd"){
                this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同（预售版）','商品房买卖议定书（预售版）')
                this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同(预售版)','商品房买卖议定书')
            }else  if(this.htzt==="cq"){
                this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同（预售版）','商品房买卖议定书（预售版）<br>（草签）')
                this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同(预售版)','商品房买卖议定书')
            }

            let Base64 = require('js-base64').Base64
            let tmpYwInfo = {}
            tmpYwInfo.htnr =Base64.encode( this.getEditDom().innerHTML )
            tmpYwInfo.inputCfg = this.inputCfgInfo
            tmpYwInfo.checkboxCfgInfo = this.checkboxCfgInfo
            tmpYwInfo.switchCfgInfo = this.switchCfgInfo
            tmpYwInfo.wdlb = this.wdlb
            tmpYwInfo.ywbh = this.ywbh
            tmpYwInfo.htlx = this.templateId
            this.ywInfo = {...this.ywInfo,...tmpYwInfo}

            if(window.baseConfig.versionType.indexOf('盐城') !== -1){
			    //成品住房合同装修价格和毛坯价格判断
			    if(this.wdmc && tmpYwInfo.htlx.indexOf('HTMB-MMHT-QFFW-ZX') !== -1 && this.wdmc.indexOf("成品住房")!==-1 && this.wdmc.indexOf("非")==-1){
				//if(tmpYwInfo.htlx=='HTMB-MMHT-QFFW-ZX-1630575601555'){//成品住房合同
					console.log("this.wdmc",this.wdmc);
					let checkYwInfo = {}
					//计价方式1按套计算
					//tmpYwInfo.yi_spfzjk = tmpYwInfo.inputCfg['ht-input-10035358'].value;
					checkYwInfo.yi_zxzjk = tmpYwInfo.inputCfg['ht-input-10035362'].value;
					checkYwInfo.yi_mpzjk = tmpYwInfo.inputCfg['ht-input-10035365'].value;
					
					//计价方式2按套内建筑面积计算
					checkYwInfo.er_spfdj = tmpYwInfo.inputCfg['ht-input-10035322'].value;
					//tmpYwInfo.er_spfzj = tmpYwInfo.inputCfg['ht-input-10035368'].value;
					checkYwInfo.er_zxdj = tmpYwInfo.inputCfg['ht-input-10035324'].value;
					checkYwInfo.er_zxzj = tmpYwInfo.inputCfg['ht-input-10035326'].value;  
					checkYwInfo.er_mpdj = tmpYwInfo.inputCfg['ht-input-10035329'].value;  
					checkYwInfo.er_mpzj = tmpYwInfo.inputCfg['ht-input-10035331'].value; 
					
					//计价方式3按建筑面积计算
					checkYwInfo.san_spfdj = tmpYwInfo.inputCfg['ht-input-10035334'].value; 
					//tmpYwInfo.san_spfzj = tmpYwInfo.inputCfg['ht-input-10035371'].value;
					checkYwInfo.san_zxdj = tmpYwInfo.inputCfg['ht-input-10035336'].value; 
					checkYwInfo.san_zxzj = tmpYwInfo.inputCfg['ht-input-10035338'].value; 
					checkYwInfo.san_mpdj = tmpYwInfo.inputCfg['ht-input-10035341'].value; 
					checkYwInfo.san_mpzj = tmpYwInfo.inputCfg['ht-input-10035343'].value; 
					checkYwInfo.ywbh = this.ywbh;
					checkYwInfo.htlx = this.templateId;
					this.jiaoyanHTInfo(checkYwInfo,tmpYwInfo,isMsg);
				}else{
					this.baocunHTData(tmpYwInfo,isMsg);
				}
			}else if(window.baseConfig.versionType.indexOf('北海') !== -1 && this.wdmc && tmpYwInfo.htlx.indexOf('HTMB-MMHT-CLFW-ZX') !== -1 ){
				if(tmpYwInfo.inputCfg['ht-input-257'].value=='3'){
					let checkClfHtInfo = {}
					checkClfHtInfo.clf_fkfs = tmpYwInfo.inputCfg['ht-input-257'].value;
					checkClfHtInfo.clf_sfkje = tmpYwInfo.inputCfg['ht-input-270'].value;
					checkClfHtInfo.clf_ykje = tmpYwInfo.inputCfg['ht-input-275'].value;
					checkClfHtInfo.clf_cjjg = tmpYwInfo.inputCfg['ht-input-251'].value;
					checkClfHtInfo.ywbh = this.ywbh;
					checkClfHtInfo.htlx = this.templateId;
					this.jiaoyanHTInfo(checkClfHtInfo,tmpYwInfo,isMsg);
				}else{
					this.baocunHTData(tmpYwInfo,isMsg);
				}
			}else{
				this.baocunHTData(tmpYwInfo,isMsg);
			}
        },
		
		//校验合同信息
		async jiaoyanHTInfo(ywInfo,tmpYwInfo,isMsg) {
			await this.$http.post("validateContractData", ywInfo).then(async res => {
				console.log("检验合同数据=====res",res);
				this.baocunHTData(tmpYwInfo,isMsg);
			})
		},
		
		//保存合同方法
		async baocunHTData(tmpYwInfo,isMsg) {
			console.log("tmpYwInfo=====",tmpYwInfo);
			let saveContactDataResp = await saveContractData(tmpYwInfo)
			//处理历史数据
			let saveHistoryRes =await this.dealHistoryData(this.getEditDom().innerHTML);
			
			if (saveContactDataResp && isMsg) {
			    this.$message.success('保存成功'+" 006ZX")
			}
			//调用pdf生成
			if(isMsg){
			    // this.ywPdfPushTrigger()
				//创建Html文件
                //2022-7-28 连云港不生成合同
                if(window.baseConfig.versionType.indexOf('连云港')==-1){
                    this.createHtmlFile()
                }
				
			}
		},
		
        /**
         *  自動保存
         */
        async saveHtNolog() {
			console.log(123123999288888888)
            //console.info(this.isEditable)
            //console.info(this.htlx)
            if (!this.isEditable) {
                return
            }
			
			if(this.htlx.indexOf("HTMB-MMHT")!=-1 || this.htlx.indexOf("HTMB-ZLHT")!=-1){
				for (let inputId in this.inputCfgInfo){
				    if(this.inputCfgInfo[inputId]&&inputCfgInfoList[inputId]){
				        this.inputCfgInfo[inputId].value=inputCfgInfoList[inputId].value
				    }
				}
				
				//使用原始html更新dom，防止用户自行修改html
				// this.updateHtmlBeforeSave()
				
				if(!this.getEditDom()||!this.getEditDom().innerHTML||this.getEditDom().innerHTML===''){
				    return
				}
				
				this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace(/【自由输入】/g,'&nbsp;&nbsp;'+this.placeholder+'&nbsp;&nbsp;').replace(/【读取历史数据】/g,'&nbsp;&nbsp;'+this.placeholder+'&nbsp;&nbsp;')
				
				if(this.llywmc.indexOf("期房")==-1){
				    this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('预售许可证号/','')
				}
				
				if(this.htzt==="yd"){
				    this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同（预售版）','商品房买卖议定书（预售版）')
				    this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同(预售版)','商品房买卖议定书')
				}else  if(this.htzt==="cq"){
				    this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同（预售版）','商品房买卖议定书（预售版）<br>（草签）')
				    this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同(预售版)','商品房买卖议定书')
				}
				
				let Base64 = require('js-base64').Base64
				let tmpYwInfo = {}
				tmpYwInfo.htnr =Base64.encode( this.getEditDom().innerHTML )
				tmpYwInfo.inputCfg = this.inputCfgInfo
				tmpYwInfo.checkboxCfgInfo = this.checkboxCfgInfo
				tmpYwInfo.switchCfgInfo = this.switchCfgInfo
				tmpYwInfo.wdlb = this.wdlb
				tmpYwInfo.ywbh = this.ywbh
				tmpYwInfo.htlx = this.templateId
				this.ywInfo = {...this.ywInfo,...tmpYwInfo}
				
				if(window.baseConfig.versionType.indexOf('盐城') !== -1){
					//成品住房合同装修价格和毛坯价格判断
					if(this.wdmc && tmpYwInfo.htlx.indexOf('HTMB-MMHT-QFFW-ZX') !== -1 && this.wdmc.indexOf("成品住房")!==-1 && this.wdmc.indexOf("非")==-1){
					//if(tmpYwInfo.htlx=='HTMB-MMHT-QFFW-ZX-1630575601555'){
						let checkYwInfo = {}
						//计价方式1按套计算
						//tmpYwInfo.yi_spfzjk = tmpYwInfo.inputCfg['ht-input-10035358'].value;
						checkYwInfo.yi_zxzjk = tmpYwInfo.inputCfg['ht-input-10035362'].value;
						checkYwInfo.yi_mpzjk = tmpYwInfo.inputCfg['ht-input-10035365'].value;
						
						//计价方式2按套内建筑面积计算
						checkYwInfo.er_spfdj = tmpYwInfo.inputCfg['ht-input-10035322'].value;
						//tmpYwInfo.er_spfzj = tmpYwInfo.inputCfg['ht-input-10035368'].value;
						checkYwInfo.er_zxdj = tmpYwInfo.inputCfg['ht-input-10035324'].value;
						checkYwInfo.er_zxzj = tmpYwInfo.inputCfg['ht-input-10035326'].value;
						checkYwInfo.er_mpdj = tmpYwInfo.inputCfg['ht-input-10035329'].value;
						checkYwInfo.er_mpzj = tmpYwInfo.inputCfg['ht-input-10035331'].value;
						
						//计价方式3按建筑面积计算
						checkYwInfo.san_spfdj = tmpYwInfo.inputCfg['ht-input-10035334'].value;
						//tmpYwInfo.san_spfzj = tmpYwInfo.inputCfg['ht-input-10035371'].value;
						checkYwInfo.san_zxdj = tmpYwInfo.inputCfg['ht-input-10035336'].value;
						checkYwInfo.san_zxzj = tmpYwInfo.inputCfg['ht-input-10035338'].value;
						checkYwInfo.san_mpdj = tmpYwInfo.inputCfg['ht-input-10035341'].value;
						checkYwInfo.san_mpzj = tmpYwInfo.inputCfg['ht-input-10035343'].value;
						checkYwInfo.ywbh = this.ywbh;
						checkYwInfo.htlx = this.templateId;
						await this.$http.post("validateContractData", checkYwInfo).then(async res => {
							console.log("检验合同数据=====res",res);
							let saveContactDataResp = await saveContractData(tmpYwInfo);
						})
					}else{
						let saveContactDataResp = await saveContractData(tmpYwInfo)
					}
				}else if(window.baseConfig.versionType.indexOf('北海') !== -1 && this.wdmc && tmpYwInfo.htlx.indexOf('HTMB-MMHT-CLFW-ZX') !== -1 ){
					if(tmpYwInfo.inputCfg['ht-input-257'].value=='3'){
						let checkClfHtInfo = {}
						checkClfHtInfo.clf_fkfs = tmpYwInfo.inputCfg['ht-input-257'].value;
						checkClfHtInfo.clf_sfkje = tmpYwInfo.inputCfg['ht-input-270'].value;
						checkClfHtInfo.clf_ykje = tmpYwInfo.inputCfg['ht-input-275'].value;
						checkClfHtInfo.clf_cjjg = tmpYwInfo.inputCfg['ht-input-251'].value;
						checkClfHtInfo.ywbh = this.ywbh;
						checkClfHtInfo.htlx = this.templateId;
						await this.$http.post("validateContractData", checkClfHtInfo).then(async res => {
							console.log("检验合同数据=====res",res);
							let saveContactDataResp = await saveContractData(tmpYwInfo);
						})
					}else{
						let saveContactDataResp = await saveContractData(tmpYwInfo)
					}
				}else{
					let saveContactDataResp = await saveContractData(tmpYwInfo)
				}
				
				//处理历史数据
				//let saveHistoryRes =await this.dealHistoryData(this.getEditDom().innerHTML);
			}

            

        },
        /**
         * 处理历史数据
         */
        async dealHistoryData(tInnerHTML) {
            console.log('dealHistoryData')
            //处理历史信息保存
            let newDwData = {}
            let newGrData = this.history.privateData

            //console.info(this.originCheckboxCfgInfo);
            //勾選框
            let htCheckboxIds = []
            if (tInnerHTML) {
                htCheckboxIds =  tInnerHTML.match(/ht-checkbox-\d+/g);
                htCheckboxIds = new Set(htCheckboxIds)
            }
            //循环所有checkbox
            for (let checkboxId of htCheckboxIds) {
                let inputDom = document.getElementById(checkboxId)
                if (inputDom) {
                    let temcheckbokVlue=false
                    if(inputDom.classList.contains('icon-checkbox-fill')){
                        temcheckbokVlue=true
                    }
                    if (temcheckbokVlue !== this.originCheckboxCfgInfo[checkboxId].value){
                        let newCheckData = {
                            value: temcheckbokVlue,
                            date: moment().format('YYYY-MM-DD HH:mm:ss'),
                            frequence: 1,
                            ywbh:this.ywbh,
                        }
                        newDwData[checkboxId] = newCheckData
                    }
                }
            }

            //查找有变化的数据,转换位单位历史数据和个人数据
            for (let inputId in this.originInputCfgInfo) {
                if(this.inputCfgInfo[inputId]){
                    if(this.inputCfgInfo[inputId].inputType!==INPUT_TYPE_FREE_INPUT_WITH_HISTORY){
                        delete  newDwData[inputId]
                        delete  newGrData[inputId]
                        continue
                    }
                    if(!this.inputCfgInfo[inputId].value){
                        this.inputCfgInfo[inputId].value=""
                    }
                    if (this.inputCfgInfo[inputId].value !== this.originInputCfgInfo[inputId].value
                        &&  this.inputCfgInfo[inputId].inputType===INPUT_TYPE_FREE_INPUT_WITH_HISTORY) {
                        let newData = {
                            value: this.inputCfgInfo[inputId].value,
                            date: moment().format('YYYY-MM-DD HH:mm:ss'),
                            frequence: 1,
                            ywbh:this.ywbh,
                        }
                        //单位数据
                        newDwData[inputId] = newData

                        //个人数据
                        let repeatItemIndex = null
                        newGrData[inputId] = newGrData[inputId] || []
                        for (let index in newGrData[inputId]) {
                            let item = newGrData[inputId][index]
                            if (item.value === newData.value) {
                                newData = {
                                    ...newData,
                                    frequence: item.frequence + 1,
                                    ywbh:this.ywbh
                                }
                                repeatItemIndex = index
                                break
                            }
                        }
                        if (repeatItemIndex) {
                            newGrData[inputId].splice(repeatItemIndex, 1)
                        }
                        newGrData[inputId].unshift(newData)
                    }
                }
            }

            //console.log(newGrData)
            //console.log(newDwData)

            let saveHistoryRes = await newSaveContractHistoryData({
                mbbm: this.htlx,
                ywbh:this.ywbh,
                privateData: newGrData,
                publicData: newDwData
            })
            return saveHistoryRes
        },
        async saveContractOnInit() {
            console.log('保存合同saveContractOnInit')
            if(!this.getEditDom()||!this.getEditDom().innerHTML||this.getEditDom().innerHTML===''){
                return
            }

            this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace(/【自由输入】/g,'&nbsp;&nbsp;'+this.placeholder+'&nbsp;&nbsp;').replace(/【读取历史数据】/g,'&nbsp;&nbsp;'+this.placeholder+'&nbsp;&nbsp;')

            if(this.llywmc&&this.llywmc.indexOf("期房")==-1){
                this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('预售许可证号/','')
            }

            if(this.htzt==="yd"){
                this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同（预售版）','商品房买卖议定书（预售版）')
                this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同(预售版)','商品房买卖议定书')
            }else  if(this.htzt==="cq"){
                this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同（预售版）','商品房买卖议定书（预售版）<br>（草签）')
                this.getEditDom().innerHTML=this.getEditDom().innerHTML.replace('商品房买卖合同(预售版)','商品房买卖议定书')
            }

            let Base64 = require('js-base64').Base64
            let tmpYwInfo = {}
            tmpYwInfo.htnr =Base64.encode( this.getEditDom().innerHTML)
            tmpYwInfo.inputCfg = this.inputCfgInfo
            tmpYwInfo.wdlb = this.wdlb
            tmpYwInfo.ywbh = this.ywbh
            tmpYwInfo.htlx = this.templateId
            this.ywInfo = {...this.ywInfo,...tmpYwInfo}
			
			if(window.baseConfig.versionType.indexOf('北海') !== -1 && this.wdmc && tmpYwInfo.htlx.indexOf('HTMB-MMHT-CLFW-ZX') !== -1 ){
				if(tmpYwInfo.inputCfg['ht-input-257'].value=='3'){
					tmpYwInfo.clf_fkfs = tmpYwInfo.inputCfg['ht-input-257'].value;
					tmpYwInfo.clf_sfkje = tmpYwInfo.inputCfg['ht-input-270'].value;
					tmpYwInfo.clf_ykje = tmpYwInfo.inputCfg['ht-input-275'].value;
					tmpYwInfo.clf_cjjg = tmpYwInfo.inputCfg['ht-input-251'].value;
				}
			}

            let resp = await saveContractData(tmpYwInfo)
            if (resp) {
				console.log('保存成功')	
            }
            //调用pdf生成
            // this.ywPdfPushTrigger()
			//创建Html文件
			//2022-7-28 连云港不生成合同
            if(window.baseConfig.versionType.indexOf('连云港')==-1){
                this.createHtmlFile()
            }
        },
        /**
         *  获取编辑区域的dom
         */
        getEditDom() {
            let content = this.$refs.pageContent
            if (content instanceof Array) {
                content = content[0]
            }
            return content
        },
        /**
         * 合同展示页面初始化
         */
        async contractInitOnMounted() {
            //查业务以保存的信息
            let ywInfo = await queryContractDataByYwbh({
                ywbh: this.ywbh,
                htlx: this.htlx,
            })
            let history = await newQueryContractHistoryData(this.htlx,this.ywbh)
            history.privateData = history.privateData || {}
            history.publicData = history.publicData || {}

            this.ywInfo = ywInfo
            this.history = history

            historyList.privateData = historyList.privateData || {}
            historyList.publicData = historyList.publicData || {}
            var publicData=this.history.publicData
            for (let key in publicData) {
                historyList['publicData'][key]=publicData[key]
            }
            var privateData=this.history.privateData
            for (let key in privateData) {
                historyList['privateData'][key]=privateData[key]
            }

            console.log('ywInfo', ywInfo)
            console.log('history', history)
			

            //如果已经有保存信息，直接加载，否则查询模版信息后初始化
            if (ywInfo.htnr && (ywInfo.inputCfg || ywInfo.checkboxCfgInfo || ywInfo.switchCfgInfo)) {
                console.log('已经保存过，不再初始化')
                this.inputCfgInfo = ywInfo.inputCfg || {}
                this.checkboxCfgInfo = ywInfo.checkboxCfgInfo || {}
                this.switchCfgInfo = ywInfo.switchCfgInfo || {}
                this.getEditDom().innerHTML = ywInfo.htnr
                this.wdlb = this.ywInfo.wdlb

                for (let key in this.inputCfgInfo) {
                    inputCfgInfoList[key]=this.inputCfgInfo[key]
                }
                for (let key in this.checkboxCfgInfo) {
                    checkboxCfgInfoList[key]=this.checkboxCfgInfo[key]
                }
                for (let key in this.switchCfgInfo) {
                    switchCfgInfoList[key]=this.switchCfgInfo[key]
                }


                let applyInfo = await queryContractBaseData(this.htlx, this.ywbh)
				let apply_fwInfo1 = applyInfo;
                console.log('baseData', applyInfo.ysxx)
                this.wdlb = this.ywInfo.wdlb
                applyInfo = ywInfoTranslate(this.htlx, applyInfo)
                console.log(applyInfo)
				
				//多套房屋特殊处理
				if(this.ywInfo.h && this.ywInfo.h.length>1 && (this.htlx.indexOf('-MMHT-QFFW-') != -1 || this.htlx.indexOf('-MMHT-XFFW-') != -1)){
					for (let key in apply_fwInfo1) {
						if(key.indexOf('ydw_') !== -1){
							let ydwResult = apply_fwInfo1[key] || []
							applyInfo[key] = ydwResult[0] || {}
						}
					}
				}
				
                this.ywInfo = {...this.ywInfo, ...applyInfo}

                this.llywmc=this.ywInfo['hd']['llywmc']

                if(this.llywmc&&this.llywmc.indexOf("更内容")!=-1&&this.htlx.indexOf("HTMB-MMHT-QFQF")!=-1){

                    delete this.ywInfo['httk3_0']
                    delete this.ywInfo['httk3_3']
                    delete this.ywInfo['httk3_4']
                    delete this.ywInfo['httk3_5']
                    delete this.ywInfo['httk4_y']
                    delete this.ywInfo['httk4_g']
                    delete this.ywInfo['httk5_3']
                    delete this.ywInfo['httk6_1']
                    delete this.ywInfo['httk8_3']
                    delete this.ywInfo['httk10_y']
                    delete this.ywInfo['httk2_6']
                    delete this.ywInfo['httk_fj']
                }


                //保存后依然带入申请数据
                await this.initHtContentInputText(ywInfo.htnr, this.ywInfo, true)
				
                //缓存一份原始的html,保存时使用
                this.originHtml = ywInfo.htnr
				
            } else {
                console.log('首次初始化')
                let resp = await queryWdkeyandvalueByWdbm(this.templateId)
                console.log(resp)
                if (!resp || !resp.wdbm || !resp.wdlb) {
                    this.$message.error(`未找到${this.templateId}相对应的文档数据`+" 006ZX")
                    return
                }
                resp.keyvalue = resp.keyvalue || []

                let applyInfo = await queryContractBaseData(this.htlx, this.ywbh)
                console.log('合同申请数据baseData', applyInfo)
				
				let apply_fwInfo = applyInfo;
             		
			    //合同中多套房特殊处理
				let baseStr = ''
				let replaceStr =''
				let replacehtnr =''
				let sfMorehome = false
				if(this.ywInfo.h && this.ywInfo.h.length>1 && (this.htlx.indexOf('MMHT-QFFW') != -1 || this.htlx.indexOf('MMHT-XFFW') != -1)){
					sfMorehome = true;
					for (let k=0;resp.keyvalue.length >k;k++){
						if(resp.keyvalue[k].keymc === WD_KEY_MC_CONTENT && resp.keyvalue[k].keylb=== WD_KEY_LB_CONTENT){
							let htnr_str = resp.keyvalue[k].value;
							baseStr = htnr_str.substring(htnr_str.indexOf("商品房基本情况")+7,htnr_str.indexOf("第四条"));
							for(let i = 0; this.ywInfo.h.length > i; i++){
								//replaceStr += baseStr.replace(/ht-input/g,'ht-input-'+this.ywInfo.h[i].hxh).replace(/】/g,'_'+this.ywInfo.h[i].hxh+'】');
								replaceStr += baseStr.replace(/ht-input/g,'ht-input-'+this.ywInfo.h[i].hxh);
							}
							replacehtnr = htnr_str.replace(baseStr,replaceStr);
							resp.keyvalue[k].value = replacehtnr;
						}
						
					}	
					for (let k=0;resp.keyvalue.length >k;k++){
						if(resp.keyvalue[k].keylb === WD_KEY_LB_INPUT){
							let basearr1 = baseStr.match(/\((.+?)\)/g);
							let newarr1 = replaceStr.match(/\((.+?)\)/g);
							for (let i=0;basearr1.length > i;i++){
								let base_jq=basearr1[i].substring(basearr1[i].indexOf("('")+2,basearr1[i].indexOf("')"));
								if(resp.keyvalue[k].keybm==base_jq){
									for (let j=0;newarr1.length > j;j++){
										let new_jq = newarr1[j].substring(newarr1[j].indexOf("('")+2,newarr1[j].indexOf("')"));
										let orgin_str = resp.keyvalue[k].keybm.split("-").slice(2);
										let new_str = new_jq.split("-").slice(3);
										//截取户序号
										let keymc_str = new_jq.substring(0,new_jq.lastIndexOf("-")).replace(/[^\d]/g,"");
										let final_str = resp.keyvalue[k].keymc.replace(/#/g,'_'+keymc_str+'#');
										if(orgin_str.toString()===new_str.toString()){
											console.log('final_str2222',final_str);
											let vote = {};
											vote.keybm = new_jq;
											vote.keylb = resp.keyvalue[k].keylb;
											if(resp.keyvalue[k].valuely === WD_VALUE_LY_YWINFO){//设置申请项
												vote.keymc = final_str;
												vote.value = final_str;
											}else{//'自由输入'和'历史信息'
												vote.keymc = new_jq;
												vote.value = "";
											}
											vote.valuelb = resp.keyvalue[k].valuelb;
											//vote.valuely = resp.keyvalue[k].valuely+'_'+keymc_str;
											vote.valuely = resp.keyvalue[k].valuely;
											vote.xh = [j]+1;
											resp.keyvalue.push(vote);	
										}	
									}
								}
							}
						}
					}
				}
				console.log('合同申请数据resp.keyvalue', resp.keyvalue)
				
				this.wdlb = resp.wdlb
				applyInfo = ywInfoTranslate(this.htlx, applyInfo)
				console.log('转换后==合同申请数据baseData',applyInfo)
				
				if(sfMorehome){//多套房屋特殊处理
					for (let key in apply_fwInfo) {
						if(key.indexOf('ydw_') !== -1){
							let ydwResult = apply_fwInfo[key] || []
							applyInfo[key] = ydwResult[0] || {}
							console.log('applyInfo.key', applyInfo)
						}
					}
				}
				
				console.log('增加ydw节点==合同申请数据baseData',applyInfo)

                this.ywInfo = {...this.ywInfo, ...applyInfo}

                let editContentHtml = ''
                let editInputCfg = {}
                let editCheckboxCfg = {}
                let editSwitchCfg = {}
                for (let keyValueObj of resp.keyvalue) {
                    if (keyValueObj.keymc === WD_KEY_MC_CONTENT && keyValueObj.keylb === WD_KEY_LB_CONTENT) {
                        editContentHtml = keyValueObj.value
                    } else if (keyValueObj.keylb === WD_KEY_LB_INPUT) {
                        editInputCfg[keyValueObj.keybm] = keyValue2InputConfig(keyValueObj)
                        inputCfgInfoList[keyValueObj.keybm]=keyValue2InputConfig(keyValueObj)
                    } else if (keyValueObj.keylb === WD_KEY_LB_CHECKBOX) {
                        editCheckboxCfg[keyValueObj.keybm] = keyValue2CheckboxConfig(keyValueObj)
                        checkboxCfgInfoList[keyValueObj.keybm] = keyValue2CheckboxConfig(keyValueObj)
                    } else if (keyValueObj.keylb === WD_KEY_LB_SWITCH) {
                        editSwitchCfg[keyValueObj.keybm] = keyValue2SwitchConfig(keyValueObj)
                        switchCfgInfoList[keyValueObj.keybm] = keyValue2SwitchConfig(keyValueObj)
                    }
                }

                if (!this.isReplaceByApplyInfo) {
                    this.isPdfable=false
                    this.isshowload=false
                    return
                }
				if(this.ywInfo.ysxx.qllx){
					editContentHtml.replace("<span class='color-red iconfont icon-checkbox' id='ht-checkbox-1' onclick='__ht_template_checkbox_click_handler('ht-checkbox-1')' contenteditable='false'>",
					"<span class='color-red iconfont icon-checkbox' id='ht-checkbox-1' onclick='__ht_template_checkbox_click_handler('ht-checkbox-1')' contenteditable='true'>")
					console.log(1111111111111);
					// this.checkboxClickEventHandler('ht-checkbox-1')
				}
				

                //加载已有的内容
                this.inputCfgInfo = editInputCfg
                this.checkboxCfgInfo = editCheckboxCfg
                this.switchCfgInfo = editSwitchCfg
                this.getEditDom().innerHTML = editContentHtml

                this.llywmc=this.ywInfo['hd']['llywmc']

                await this.initHtContentInputText(editContentHtml, this.ywInfo,false,true)
                //缓存一份原始的html,保存时使用
                this.originHtml = editContentHtml
            }

        }
    },
}
</script>

<style lang="scss">
.editor {
    .page-content {
        height: 100%;
        padding: 20px;
        margin: 0 0 100px 0;
        outline: none;
        font-size: 12pt;
        font-family: SimSun;
        line-height: 1.5;
        min-height: 300px;

        .text-indent {
            text-indent: 2rem;
        }

        .page-break {
            padding: 0;
            color: #bbbbbb;
            font-size: 10pt;
            text-align: center;
            margin: 30px 0 30px 0;
        }

        .fingerprint {
            width: 100px;
            height: 100px;
        }

        p {
            margin: 0;
            padding: 0;
            font-size: 12pt;
            font-family: SimSun;
            line-height: 1.5;
        }

        h1 {
            margin: 0;
            padding: 0;
            //初号
            font-size: 56px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h2 {
            margin: 0;
            padding: 0;
            //小初
            font-size: 48px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h3 {
            margin: 0;
            padding: 0;
            //一号
            font-size: 34.7px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h4 {
            margin: 0;
            padding: 0;
            //二号
            font-size: 29.3px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h5 {
            margin: 0;
            padding: 0;
            //小二
            font-size: 24px;
            font-family: SimSun;
            line-height: 1.5;
        }

        h6 {
            margin: 0;
            padding: 0;
            //三号
            font-size: 21.3px;
            font-family: SimSun;
            line-height: 1.5;
        }

        .table {
            margin: 10px 0 10px 0;
        }

        .row {
            display: flex;
            padding: 0 20px 0 20px;
        }

        .cell {
            width: 0;
            flex: 1;
            padding: 10px;
            border: black solid 1px;
        }
        .cell.no-border{
            border: black dashed 1px;
        }

        .color-red {
            color: #ff0000;
        }

        .color-blue {
            color: blue;
        }

        .sign-qzdwid {
            color: #ffffff;
            font-size: 2px;
        }

        .text-link {
            text-decoration: blink;
        }

        .underline {
            text-decoration: underline;
        }

        .sign-img {
            display: inline;
            width: calc(100%);
            max-width:300px;
            max-height: 100px;
            vertical-align: top;
        }
        .qrcode-img {
            display: inline;
            width: 150px;
            height: 150px;
            margin: 0 10px 0 10px;
            vertical-align: bottom;
        }
        .qrcode-img-none {
            display: none;
        }
        u {
            word-break: break-word;
        }
        .fj-img{
            display: inline;
            width: 100%;
            vertical-align: top;
        }
        .fj-img-delete{
            margin: 0;
            padding: 0;
            padding-left: calc(100% - 40px);
            font-size: 16px;
            font-family: SimSun;
            line-height: 1.5;
            color: red;
        }
        .color-picsc{
            color: #2ce6a2;
        }
    }
}
</style>
