<template>
  <div class="page-detail pa-3">
    <!-- 业务基本信息 -->
    <bit-hd :data="yw_obj"></bit-hd>
    <template>
      <div class="bit-title">
        <bit-title title="文档信息"></bit-title>
      </div>
      <v-form ref="form" v-model="valid">
        <v-card class="mb-5 blue lighten-5">
          <v-card-text>
            <bit-res-word :obj="wordObj" :fthis="this" :ifEdit="isAdd" :isAdd="isChange" :iskfqy="grInfo.dwinfo.dwlb.indexOf('开发企业')!==-1"
              :canEditLh="canEditLh"></bit-res-word>
          </v-card-text>
        </v-card>
      </v-form>
    </template>
    <!-- 按钮区 -->
    <v-col class="d-flex justify-space-around" cols="12">
      <v-btn v-if="isAdd||canEditLh" color="primary" @click="save()">
        保存
      </v-btn>
      <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn>
    </v-col>
  </div>
</template>
<script>
import Vue from 'vue'
export default {
  data() {
    return {
      canEditLh:false,
      isChange: false,
      isAdd: false, //是否新建
      //form表单校验结果
      valid: false,
      ywxh: null,
      paramObj: null,
      yw_obj: {},
      wordObj: {},
      savewordObj: {},
      grInfo:{},
    }
  },
  created() {

    let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
    this.grInfo = grInfo;

    this.$getTop();
    this.paramObj = this.$bit.router.get(this)
    console.log('列表至详细的参数', this.paramObj)
    this.ywdl = this.paramObj.ywdl
    this.ywxh = this.paramObj.ywxh
    this.ywdy = this.paramObj.ywdy;
    this.oldxh = this.paramObj.oldxh;
    this.setTitle();
    if ('xj_tx' == this.ywdy||'bg_tx' == this.ywdy) {
      this.isAdd = true;
    }
    if(this.paramObj.copy_keyvalue){//拷贝过来，将实际文档值赋予组件对象
      this.wordObj.keyvalue = this.paramObj.copy_keyvalue;
    }
    if(this.paramObj.wdmc){//文档名称
      this.wordObj.wdmc = this.paramObj.wdmc;
    }

    if(this.wordObj&&this.wordObj.wdmc&&this.wordObj.wdmc.lastIndexOf("【")!==-1){
      this.wordObj.wdqz=this.wordObj.wdmc.substr(0,this.wordObj.wdmc.lastIndexOf("【"))
      this.wordObj.wdhz=this.wordObj.wdmc.substr(this.wordObj.wdmc.lastIndexOf("【"))
    }else{
      this.wordObj.wdqz=this.wordObj.wdmc
    }

    if('zx_tx' != this.ywdy&&'zx_sh' != this.ywdy&&'xj_sh' != this.ywdy&&'bg_sh' != this.ywdy){
      if(this.grInfo.dwinfo.dwlb.indexOf('开发企业')!==-1&&this.wordObj.wdhz&&this.wordObj.wdhz!==''){
        this.canEditLh=true
      }
    }

    if(this.paramObj.wdlb){//文档类别
      this.wordObj.wdlb = this.paramObj.wdlb;
      this.isChange = true;
    }
    this.ywbh = this.paramObj.ywbh
    Vue.prototype.if_entered_detail = true;
    //存在文档编码时，通过文档编码查询数据
    if(('zx_tx' == this.ywdy||'zx_sh' == this.ywdy)&&this.paramObj.zt==0){
      if (this.paramObj.wdbm) {
        this.$http.post('/wd/queryWdkeyandvalueByWdbmZx', {
          wdbm: this.paramObj.wdbm,
          "isone":"isone",
          query: {
            ywxh: this.ywxh,
            zt:0,
          },
        }).then(res => {
          this.yw_obj = res[0];
          this.isAdd = false;
          this.isChange = true;
          this.wordObj = res[0]; //业务信息+文档对象实体信息
          if(this.wordObj&&this.wordObj.wdmc&&this.wordObj.wdmc.lastIndexOf("【")!==-1){
            this.wordObj.wdqz=this.wordObj.wdmc.substr(0,this.wordObj.wdmc.lastIndexOf("【"))
            this.wordObj.wdhz=this.wordObj.wdmc.substr(this.wordObj.wdmc.lastIndexOf("【"))
          }else{
            this.wordObj.wdqz=this.wordObj.wdmc
          }
        })
      }
    }else{
      if (this.paramObj.wdbm) {
        this.$http.post('/wd/queryWdkeyandvalueByWdbm', {
          wdbm: this.paramObj.wdbm,
        }).then(res => {
          this.yw_obj = res;
          this.isChange = true;
          if(this.yw_obj.zt == 1){//若是完成状态的，则不能编辑
            this.isAdd = false;
          }
          this.wordObj = res; //业务信息+文档对象实体信息
          if(this.wordObj&&this.wordObj.wdmc&&this.wordObj.wdmc.lastIndexOf("【")!==-1){
            this.wordObj.wdqz=this.wordObj.wdmc.substr(0,this.wordObj.wdmc.lastIndexOf("【"))
            this.wordObj.wdhz=this.wordObj.wdmc.substr(this.wordObj.wdmc.lastIndexOf("【"))
          }else{
            this.wordObj.wdqz=this.wordObj.wdmc
          }
        })
      }
    }
    if(this.ywbh=='0'||this.paramObj.isredonly){
      this.isAdd = false;
    }
  },
  methods: {
    setTitle(){
      if ('xj_tx' == this.ywdy||'xj_sh' == this.ywdy) {
        this.$setAppBar("文档新建详情")
      } else if('zx_tx' == this.ywdy||'zx_sh' == this.ywdy){
        this.$setAppBar("文档注销详情")
      }else if('bg_tx' == this.ywdy||'bg_sh' == this.ywdy){
        this.$setAppBar("文档变更详情")
      } else {
        this.$setAppBar("文档详情")
      }
    },
    save() {
      this.$refs.form.validate()
      if (this.valid) {
        let Base64 = require('js-base64').Base64
        this.savewordObj=this.wordObj
        //console.log('savewordObj.keyvalue:', this.savewordObj.keyvalue)
        for(let index in this.savewordObj.keyvalue){
          if(this.savewordObj.keyvalue[index].value&&this.savewordObj.keyvalue[index].keybm=="ht-content"){
            this.savewordObj.keyvalue[index].value=Base64.encode(this.savewordObj.keyvalue[index].value)
          }
          //console.log(index+":"+this.savewordObj.keyvalue[index].value)
        }

        if('bg_tx' == this.ywdy){
          this.$http.post('/wd/changeWd', {
            type: 'justmc',
            ywbh: this.ywbh ? this.ywbh : '',
            ywxh: this.ywxh,
            oldxh: this.oldxh,
            "wdlb": this.wdlb,
            "wdmc": this.wdmc,
            "wdbm": this.wdbm,
            ...this.savewordObj,
          }).then(res => {
            this.yw_obj = res;
            this.isChange = true;
            this.wordObj = res;
            if(this.wordObj&&this.wordObj.wdmc&&this.wordObj.wdmc.lastIndexOf("【")!==-1){
              this.wordObj.wdqz=this.wordObj.wdmc.substr(0,this.wordObj.wdmc.lastIndexOf("【"))
              this.wordObj.wdhz=this.wordObj.wdmc.substr(this.wordObj.wdmc.lastIndexOf("【"))
            }else{
              this.wordObj.wdqz=this.wordObj.wdmc
            }
            if (!this.paramObj.wdbm) { //首次新建时，需要进行替换
              //重替换当前界面，加入业务编号参数入参
              this.$bit.router.replace('/ctt/word/detail', {
                ywdy: this.ywdy,
                ywdl: this.ywdl,
                ywxh: this.ywxh,
                wdbm: res.wdbm
              }, true)
            }
            this.$message.success("操作成功");
          })
        }else{
          this.$http.post('/wd/addWd', {
            type: 'justmc',
            ywbh: this.ywbh ? this.ywbh : '',
            ywxh: this.ywxh,
            ...this.savewordObj,
          }).then(res => {
            this.yw_obj = res;
            this.isChange = true;
            this.wordObj = res;
            if(this.wordObj&&this.wordObj.wdmc&&this.wordObj.wdmc.lastIndexOf("【")!==-1){
              this.wordObj.wdqz=this.wordObj.wdmc.substr(0,this.wordObj.wdmc.lastIndexOf("【"))
              this.wordObj.wdhz=this.wordObj.wdmc.substr(this.wordObj.wdmc.lastIndexOf("【"))
            }else{
              this.wordObj.wdqz=this.wordObj.wdmc
            }
            if (!this.paramObj.wdbm) { //首次新建，保存成功后，需要进行路由替换，加入wdbm参数
              this.$bit.router.replace('/ctt/word/detail', {
                ywdy: this.ywdy,
                ywdl: this.ywdl,
                ywxh: this.ywxh,
                wdbm: res.wdbm
              }, true)
            }
            this.$message.success("操作成功");
          })
        }
      } else {
        this.$message.error('输入校验不合格!')
      }
    }
  }
};
</script>
<style>

</style>
