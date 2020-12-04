<template>
    <v-container >
        <v-btn
            @click="saveHt"
            fixed
            fab
            top
            bottom
            right
            dark
            style="margin-top:100px;margin-right:-50px;"
            class="btn_fab_r_3"
            color="primary"
            v-if="canedit=='true'"
        >
          保存
        </v-btn>

        <v-btn
            @click="printHt"
            fixed
            fab
            top
            bottom
            right
            dark
            style="margin-top:100px;margin-right:-50px;"
            class="btn_fab_r_2"
            color="green"
        >
            预览
        </v-btn>

        <v-row  class="ht-step">
          <v-col cols="12">
            <HtContent_lygclf v-if="collb=='lygclf'" v-model="htnr"   />
          </v-col>
        </v-row>
    </v-container>
</template>

<script>

    import { htnr_lygclf } from './htcolCfg'
    import HtContent_lygclf from './HtContent_lygclf'
    import {
      queryContractColByYwbh,
      saveContractColData,
      SAVE_SUCCESS_MSG, getWdListByWdlbforYw
    } from '../../../../apis/ctt-ht'
    import {http_no_response} from '@/common/http'
    import {
      CHECKBOX_CLICK_HANDLER_NAME,
      INPUT_CLICK_HANDLER_NAME,
      SWITCH_CLICK_HANDLER_NAME
    } from "@/pages/ctt/ht/edit-template/cfg";


    export default {
        name: "editContractCol",
        props:{
          isComponent:{
            type:Boolean,
            default:false
          },
          urlStr:{
            type:String,
            default:''
          }
        },
        components: {
            HtContent_lygclf
        },
        data() {
            return {
                //业务Json数据
                htnr: {},
                ywbh:'',
                wdlb:'',
                collb:'',
                canbasedata:'false',
                canedit:'false',
            }
        },
        computed: {},
        methods: {
            saveHt() {
                let data = {}
                data.ywbh = this.ywbh
                data.wdlb = this.wdlb
                data.htnr = {...this.htnr,}
                //发送请求
                saveContractColData(data).then((res) => {
                      //保存成功后操作
                      this.$message.success(SAVE_SUCCESS_MSG)
                })
            },
            printHt(){
              if(this.canedit=="true"){
                let data = {}
                data.ywbh = this.ywbh
                data.wdlb = this.wdlb
                data.htnr = {...this.htnr,}
                //发送请求
                saveContractColData(data).then((res) => {
                  let pdfUrl = `/ctt/ht/editContract?wdlb=${this.wdlb}&ywbh=${this.ywbh}&canedit=false&canbasedata=${this.canbasedata}`;
                  this.$bit.router.push(pdfUrl);
                })
              }else{
                let pdfUrl = `/ctt/ht/editContract?wdlb=${this.wdlb}&ywbh=${this.ywbh}&canedit=false&canbasedata=${this.canbasedata}`;
                this.$bit.router.push(pdfUrl);
              }
            }
        },
        watch:{

        },
        created() {
          //以组件形式调用
          if(this.isComponent){
            let urlObj = this.$bit.transformUrlToObj(this.urlStr)
            this.ywbh = urlObj.ywbh;
            this.wdlb = urlObj.wdlb;
            this.collb = urlObj.collb;
            this.canbasedata=urlObj.canbasedata;
            this.canedit=urlObj.canedit
          }else{
            //路由获取参数信息
            this.ywbh = this.$route.query.ywbh
            this.wdlb = this.$route.query.wdlb
            this.collb = this.$route.query.collb;
            this.canbasedata=this.$route.query.canbasedata;
            this.canedit=this.$route.query.canedit
          }
          if(this.ywbh ) {
            if(this.wdlb) {
              if(this.collb) {
                  if(this.collb=="lygclf"){
                     this.htnr=htnr_lygclf
                  }else{
                     this.$message.error('collb参数错误')
                  }

                  let data = {
                    ywbh: this.ywbh,
                    wdlb: this.wdlb
                  }
                  queryContractColByYwbh(data).then((res) => {
                    if(res.htnr){
                      this.htnr = res.htnr
                    }else{
                      if(this.canedit=="true") {
                        let data = {}
                        data.ywbh = this.ywbh
                        data.wdlb = this.wdlb
                        data.htnr = {...this.htnr,}
                        //发送请求
                        saveContractColData(data).then((res) => {
                          //保存成功后操作
                        })
                      }
                    }
                  })
              }else{
                this.$message.error('未获取到 collb的值')
              }
            }else{
              this.$message.error('未获取到 wdlb的值')
            }
          }else{
            this.$message.error('未获取到 ywbh的值')
          }
        }
    }
</script>

<style>

</style>
