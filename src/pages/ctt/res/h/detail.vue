<template>
  <div class="page-detail pa-3">
    <template>
      <div v-if="is_btn_add">
        <v-alert color="blue" border="left" elevation="2" colored-border dense icon="mdi-message-text">
          <strong>提示：保存第一个房屋后，可批量生成房屋。修改或删除房屋信息，需要点击保存，将改动信息保存到系统。</strong>
        </v-alert>
      </div>
    </template>
    <!-- 业务基本信息 -->
    <div v-if="!paramObj.hxh">
      <bit-hd :data="yw_obj"></bit-hd>
    </div>
    <!-- 户信息 -->
    <template>
      <div class="bit-title">
        <bit-title title="户信息"></bit-title>
      </div>
      <div v-if="ziyuanLoadSt != 'success' && !isFristSave && ywdy == 'xj_tx' && ywdy == 'xj_sh'">
        <v-card min-height="250px">
          <v-skeleton-loader class="mb-6" type="article, actions"></v-skeleton-loader>
        </v-card>
      </div>
      <div v-if="ziyuanLoadSt == 'success' || isFristSave || !(ywdy == 'xj_tx' && ywdy == 'xj_sh')" class="seller-content">
        <div class="seller-div mb-3">
          <v-form ref="form" v-model="valid">
            <div v-if="$CT.HU_SHOW_CARD">
              <v-card class="mb-5 blue lighten-5" v-for="(hItem,i) in bussinfoItems" :key="i">
                <v-card-title>
                  <v-row dense float class="float-right">
                    <v-col cols="12" class="">
                      <div v-if="bussinfoItems.length > 1" class="d-inline-flex align-center" style="height: 28px;">{{'序号' + (i+1)}}</div>
                      <!-- 户新建时，户序号存在的显示批量生成按钮 -->
                      <v-btn v-if="is_btn_add && hItem.hxh" top float small right max-width="50" class="mr-2 blue lighten-1 float-right" rounded dark @click.stop="openQuick(hItem)">批量</v-btn>
                      <!-- 户新建时，至少保留一个户 -->
                      <v-btn v-if="is_btn_add && bussinfoItems.length > 1" float small right max-width="50" class="mr-2 red lighten-1 float-right" rounded dark @click.stop="delItem(i)">删除</v-btn>
                    </v-col>
                    <span>{{hItem.zl}}</span>
                    <span class="hspan">{{bussinfo.jzmj+"㎡"}}</span>
                    <span class="hspan">{{bussinfo.ghyt}}</span>
                  </v-row>
                </v-card-title>
                <v-card-text>
                  <bit-res-h :h="hItem" class_in="pa-0 px-2" :ywbh="yw_obj.ywbh" :ifEdit="is_btn_add" :isFristSave="isFristSave" :zxhItems="zh1"></bit-res-h>
                </v-card-text>
              </v-card>
            </div>
            <div v-if="!$CT.HU_SHOW_CARD">
              <v-expansion-panels :value="0" focusable>
                <v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="" class="mb-5 blue lighten-5">
                  <v-expansion-panel-header>
                    <v-row dense float class="float-right">
                      <v-col cols="12" class="">
                        <div class="d-inline-flex align-center" style="height: 28px;">{{'序号' + (i+1)}}</div>
                        <!-- 复制户 -->
                        <v-btn v-if="is_btn_add" float small right max-width="50" class="mr-2 blue lighten-1 float-right" rounded dark @click.stop="copyHu(bussinfo)">新增</v-btn>
                        <!-- 户新建时，户序号存在的显示批量生成按钮 -->
                        <v-btn v-if="is_btn_add && bussinfo.hxh" top float small right max-width="50" class="mr-2 blue lighten-1 float-right" rounded dark @click.stop="openQuick(bussinfo)">批量</v-btn>
                        <!-- 户新建时，至少保留一个户 -->
                        <v-btn v-if="is_btn_add && bussinfoItems.length > 1" float small right max-width="50" class="mr-2 red lighten-1 float-right" rounded dark @click.stop="delItem(i)">删除</v-btn>
                      </v-col>
                      <span>{{bussinfo.zl}}</span>
                      <span class="hspan">{{bussinfo.jzmj+"㎡"}}</span>
                      <span class="hspan">{{bussinfo.ghyt}}</span>
                    </v-row>
                  </v-expansion-panel-header>
                  <v-expansion-panel-content>
                    <bit-res-h :h="bussinfo" class_in="pa-0 px-2" :ifEdit="is_btn_add" :isFristSave="isFristSave" :zxhItems="zh1"></bit-res-h>
                  </v-expansion-panel-content>
                </v-expansion-panel>
              </v-expansion-panels>
            </div>
          </v-form>
          <template>
            <v-row justify="center">
              <v-dialog v-model="dialog" max-width="600px">
                <v-card>
                  <v-form ref="form_piliang" v-model="valid_piliang">
                    <v-card-title class="pb-0">
                      <span class="headline">批量生成户（以当前点击的房屋为模板）</span>
                    </v-card-title>
                    <v-card-text class="pb-0">
                      <v-row>
                        <v-col cols="12" sm="6" class="py-0">
                          <bit-select required label="房号连接符" v-model="plobj.fhljf" :items="['0', '-']" :rules="validateRules.NOEmpty"></bit-select>
                        </v-col>
                        <v-col cols="12" sm="6" class="py-0">
                          <bit-input required auto-grow label="单元" v-model="plobj.dy" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable></bit-input>
                        </v-col>
                        <v-col cols="12" sm="6" class="py-0">
                          <bit-input required auto-grow label="起始层-开始" v-model="plobj.qsc_begin" :rules="validateRules.floorRules" clearable></bit-input>
                        </v-col>
                        <v-col cols="12" sm="6" class="py-0">
                          <bit-input required auto-grow label="起始层-结束" v-model="plobj.qsc_end" :rules="validateRules.floorRules" clearable></bit-input>
                        </v-col>
                        <v-col cols="12" sm="6" class="py-0">
                          <bit-input required auto-grow label="户号-开始" v-model="plobj.hh_begin" :rules="validateRules.intMaxLength(3)" maxlength="3" :counter="3" clearable></bit-input>
                        </v-col>
                        <v-col cols="12" sm="6" class="py-0">
                          <bit-input required auto-grow label="户号-结束" v-model="plobj.hh_end" :rules="validateRules.intMaxLength(3)" maxlength="3" :counter="3" clearable></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                    <v-card-actions>
                      <v-col class="pt-0 d-flex justify-space-around" cols="12">
                        <v-btn color="primary" @click="quickCreate()">批量生成</v-btn>
                      </v-col>
                    </v-card-actions>
                  </v-form>
                </v-card>
              </v-dialog>
            </v-row>
          </template>
        </div>
      </div>
    </template>
    <!-- 按钮区 -->
    <v-col class="d-flex justify-space-around" cols="12">
      <v-btn v-if="is_btn_add" color="primary" @click="save()">
        保存
      </v-btn>
      <v-btn v-if="is_btn_zx" color="primary" @click="cancel()">
        注销
      </v-btn>
      <!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
    </v-col>
  </div>
</template>

<script>
import Vue from 'vue';
import axios from 'axios'

import {
  NOEmpty,
  intMaxLength,
  floorRules
} from '@/common/validate-rules';

import {
  zy_add,
  zy_query,
  zyCancel,
  quickCreateHu,
  zy_queryywdetail,
  zy_querybycjrdwmc_all,
  zy_queryFkxx
} from '@/apis/ctt-yw/zy.js'


export default {

  data: () => ({

    plobj: {
      click_item: {}
    },
    dialog: false,
    isFristSave: false, //首次户新建，还未保存并且没有业务编号
    is_btn_add: false, //是否处于户新建填写阶段（未生成业务编号、已生成业务编号）
    is_btn_zx: false, //是否处于户注销填写阶段
    //form表单校验结果
    valid: true,
    valid_piliang: true,
    bussinfoItems: [],
    zh1: [],
    //校验规则
    validateRules: {
      NOEmpty,
      intMaxLength,
      floorRules
    },
    ywxh: null, //相当于原来的业务大类
    paramObj: null,
    yw_obj: {},
    ziyuanLoadSt: '',
    ywdy: ''
  }),
  created() {
    this.$getTop()
    this.paramObj = this.$bit.router.get(this)
    console.log('列表至详细的参数', this.paramObj)
    this.ywdl = this.paramObj.ywdl
    this.ywxh = this.paramObj.ywxh
    this.ywdy = this.paramObj.ywdy
    this.setTitle()
    //初始化幢数据
    zy_querybycjrdwmc_all('zh1').then(res => {
      if (res && res.rows && res.rows.length > 0) {
        for (let i in res.rows) {
          res.rows[i].zxh += ''
        }
        this.zh1 = res.rows
      }
    })
    //资源列表过来的  或者业务列表的详细过来
    if (this.paramObj.hxh || this.paramObj.ywbh) {
      this.getHAndYw()
    } else {
      this.checkIfEdit()
    }

  },
  computed: {
  },

  methods: {
    setTitle() {
      if ('xj_tx' == this.ywdy || 'xj_sh' == this.ywdy) {
        this.$setAppBar("户新建详情")
      } else if ('zx_tx' == this.ywdy || 'xs_sh' == this.ywdy) {
        this.$setAppBar("户注销详情")
      } else {
        this.$setAppBar("户详情")
      }
    },
    /**
     * 增加户
     */
    copyHu(item) {
      let copyItem = {}
      for (let key in item) {
        copyItem[key] = item[key]
      }
      delete copyItem.hxh
      delete copyItem.hdjdydm
      delete copyItem.fbm
      delete copyItem.zl
      this.bussinfoItems.push(copyItem)
    },
    /**
     * 打开快速新建户
     */
    openQuick(item) {
      this.plobj.click_item = item;
      //将点击的户相关信息带入批量填入信息内
      this.dialog = !this.dialog;
    },
    /**删除
     * @param {Object} i
     */
    delItem(i) {
      this.bussinfoItems.splice(i, 1);
    },
    /**
     * 批量新建户
     */
    quickCreate() {
      this.$refs.form_piliang.validate()
      if (this.valid_piliang) {
        let _zrqsc = parseInt(this.plobj.qsc_begin)
        let _zrzzc = parseInt(this.plobj.qsc_end)
        // let current_dscs = 0
        // let current_dxcs = 0
        // for (let i in this.zh1) {
        // 	let zh = this.zh1[i]
        // 	if (this.bussinfoItems[0].zxh == zh.zxh) {
        // 		current_dscs = zh.dscs
        // 		current_dxcs = zh.dxcs
        // 		break
        // 	}
        // }
        if (_zrqsc > _zrzzc) {
          this.$message.error('起始层-开始不能大于起始层-结束,请确认!010WDW')
          return false
        }
        if (parseInt(this.plobj.hh_begin) > parseInt(this.plobj.hh_end)) {
          this.$message.error('户号-开始不能大于户号-结束,请确认!010WDW')
          return false
        }
        // if (_zrzzc > current_dscs) {
        // 	this.$message.error('批量生成的户终止层(' + _zrzzc + ')不能大于当前幢的地上层数(' + current_dscs + ')，请确认!')
        // 	return false
        // } else if (_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)) {
        // 	this.$message.error('批量生成的户起始层(' + _zrqsc + ')不能在当前幢地下层数(' + current_dxcs + ')之下，请确认!')
        // 	return false
        // }
        const postData = {
          ywxh: this.ywxh,
          ywbh: this.yw_obj.ywbh,
          hxh: this.plobj.click_item.hxh,
          qsc_begin: this.plobj.qsc_begin,
          qsc_end: this.plobj.qsc_end,
          hh_begin: this.plobj.hh_begin,
          hh_end: this.plobj.hh_end,
          fhljf: this.plobj.fhljf,
          dy: this.plobj.dy
        }
        quickCreateHu(postData).then(resp => {
          let lsList = resp
          for (let i = 0; i < lsList.length; i++) {
            let obj = lsList[i]
            this.bussinfoItems.push(obj)
          }
          this.dialog = false
          this.$message.success(this.$CT.OPER_SUCCESS);
        }).catch((err) => {
          // this.$message.error(err);
        });
      } else {
        this.$message.error(this.$CT.ERR_NOT_NULL);
      }

    },
    //查询数据
    getHAndYw() {
      let postData = {}
      if (this.paramObj.hxh) {
        if (this.paramObj.type === 'zyfk') {
          postData.zyxh = this.paramObj.hxh
          zy_queryFkxx("h", this.ywxh, postData).then(resp => {
            if (resp && resp.rows && resp.rows.length > 0) {
              this.bussinfoItems = resp.rows
            }
            this.checkIfEdit()
          })
        } else {
          if (typeof (this.paramObj.hxh) == 'object') {
            axios.all(this.paramObj.hxh.map((item) => {
              return zy_query("h", {
                hxh: item
              })
            }))
              .then(
                axios.spread(async (...a) => {
                  a.map(item => {
                    if (item.rows && item.rows.length > 0)
                      this.bussinfoItems.push(...item.rows)
                  })
                  this.checkIfEdit()
                })
              )
          } else {
            zy_query("h", {
              hxh: this.paramObj.hxh
            }).then(resp => {
              if (resp && resp.rows && resp.rows.length > 0) {
                this.bussinfoItems = resp.rows
              }
              this.checkIfEdit()
            })
          }
        }
      } else if (this.paramObj.ywbh) {
        postData.ywbh = this.paramObj.ywbh
        zy_queryywdetail('h', postData).then(resp => {
          console.log('页面初始化数据', resp)
          //获取数据并校验数据
          this.yw_obj = resp
          if (resp && resp.h && resp.h.length > 0) {
            this.bussinfoItems = resp.h
            this.ziyuanLoadSt = 'success'
          }
          this.checkIfEdit()
        })
      }
    },
    //校验是否编辑
    checkIfEdit() {
      console.log("校验是否编辑");
      Vue.prototype.if_entered_detail = true;
      if (this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc &&
        this.yw_obj.ztmc == '进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh == '首活动') { //业务列表至详细
        if ('xj_tx' == this.ywdy) {
          this.is_btn_add = true
        }
      } else if ('zx_tx' == this.ywdy) { //注销first
        this.is_btn_zx = true
      } else if ('xj_tx' == this.ywdy && !this.paramObj.type) { //新建first
        let obj = {}
        this.bussinfoItems.push(obj)
        this.is_btn_add = true
        this.isFristSave = true
      }
    },
    //保存
    save() {
      //校验
      this.$refs.form.validate()
      if (this.valid) {

        for (let i = 0; i < this.bussinfoItems.length; i++) {
          let obj = this.bussinfoItems[i]
          if (parseFloat(obj.jzmj).toFixed(2) != (parseFloat(parseFloat(obj.tnjzmj) + parseFloat(obj.ftjzmj)).toFixed(2))) {
            this.$message.error('序号' + (i + 1) + '的户建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!010WDW')
            return false
          }
          let _zrqsc = parseInt(obj.qsc)
          let _zrzzc = parseInt(obj.zhzhc)
          // let current_dscs = 0
          // let current_dxcs = 0
          // for (let i in this.zh1) {
          // 	let zh = this.zh1[i]
          // 	if (obj.zxh == zh.zxh) {
          // 		current_dscs = zh.dscs
          // 		current_dxcs = zh.dxcs
          // 		break
          // 	}
          // }
          if (_zrqsc > _zrzzc) {
            this.$message.error('序号' + (i + 1) + '的户起始层(' + _zrqsc + ')不能大于终止层(' + _zrzzc + ')，请确认!010WDW')
            return false
          }
          // else if (_zrzzc > current_dscs) {
          // 	this.$message.error('序号' + (i + 1) + '的户终止层(' + _zrzzc + ')不能大于当前幢的地上层数(' + current_dscs + ')，请确认!')
          // 	return false
          // } else if (_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)) {
          // 	this.$message.error('序号' + (i + 1) + '的户起始层(' + _zrqsc + ')不能在当前幢地下层数(' + current_dxcs + ')之下，请确认!')
          // 	return false
          // }
        }
        const postData = {
          ywxh: this.ywxh,
          ywbh: this.yw_obj.ywbh,
          h: this.bussinfoItems
        }
        zy_add('h', postData).then(resp => {
          console.log('保存返回值:', resp)
          if (resp) {
            this.yw_obj = resp
            if (resp.h && resp.h.length > 0) {
              this.bussinfoItems = resp.h
              this.isFristSave = false;
              // this.$router.back();
              this.ziyuanLoadSt = 'success'
              this.$message.success(this.$CT.OPER_SUCCESS);
            }
          }
        }).catch((err) => {
          // this.$message.error(err)
        })
      } else {
        this.$scrollToError();
        this.$message.error('有必填项未填，请核对！010WDW');
      }
    },
    //注销
    cancel() {
      const postData = {
        ywxh: this.ywxh,
        ywbh: this.paramObj.ywbh,
        h: this.bussinfoItems
      }
      zyCancel('h', postData).then(resp => {
        this.yw_obj = resp;
        this.is_btn_zx = false
        this.$router.back();
        this.$message.success("操作成功")
      }).catch((err) => {
        // this.$message.error(err)
      })
    },
    /* goBack(){
      this.$router.back();
    } */
  }
}
</script>
<style>
.fab2 {
  bottom: calc(72px + 16px) !important;
}
.hspan {
  padding-left: 10px;
}
</style>
