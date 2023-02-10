<template>
  <div class="page-detail pa-3">
    <!-- 业务基本信息 -->
    <bit-hd :data="yw_obj"></bit-hd>
    <div>
      <v-form ref="form" v-model="valid">
        <v-expansion-panels :value="0" focusable>
          <v-expansion-panel v-for="(h,index) in hs" :key="index" active-class="" class="mb-5 blue lighten-5">
            <v-expansion-panel-header>
              <v-row dense float class="float-right">
                <span>{{h.oldh[0].zl}}</span>
                <span class="hspan">{{h.oldh[0].jzmj+"㎡"}}</span>
                <span class="hspan">{{h.oldh[0].ghyt}}</span>
              </v-row>
            </v-expansion-panel-header>
            <v-expansion-panel-content :key="'content_' + index">
              <template>
                <div class="bit-title">
                  <bit-title title="变更前"></bit-title>
                </div>
                <v-card class="mb-6">
                  <v-card-text>
                    <bit-res-h :key="'oldH_'+index" :h="h.oldh[0]" :zxhItems="zh1Items"></bit-res-h>
                  </v-card-text>
                </v-card>
              </template>
              <!-- 变更后 -->
              <template>
                <div class="bit-title">
                  <bit-title title="变更后"></bit-title>
                </div>

                <v-card class="mb-5 blue lighten-5">
                  <v-card-text>
                    <bit-res-h :key="'newH_' + index" :h="h.h[0]" :ifEdit="is_show_btn" :isPlxg="true" :allData='hs' :zxhItems="zh1Items"></bit-res-h>
                  </v-card-text>
                </v-card>
              </template>
            </v-expansion-panel-content>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-form>
    </div>
    <!-- 按钮区 -->
    <v-col class="d-flex justify-space-around" cols="12">
      <v-btn v-if="is_show_btn" color="primary" @click="change()">保存</v-btn>
      <!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
    </v-col>
  </div>
</template>

<script>
import { zy_queryywdetail, zyChange, zy_querybycjrdwmc_all } from '@/apis/ctt-yw/zy.js'
export default {
  data: () => ({
    is_show_btn: false,
    oldItems: [], //变更前
    newItems: [], //变更后
    valid: true, //form表单校验结果
    zh1Items: [],
    hs: [],
    ywxh: null,//步骤序号
    ywdl: null,
    paramObj: {},
    yw_obj: {},
    ywdy: ''
  }),
  created() {
    this.$getTop()
    this.paramObj = this.$bit.router.get(this)
    console.log('列表至详细的参数', this.paramObj)
    this.ywxh = this.paramObj.ywxh
    this.ywdl = this.paramObj.ywdl
    this.ywdy = this.paramObj.ywdy
    //初始化幢数据
    zy_querybycjrdwmc_all('zh1').then(res => {
      if (res && res.rows && res.rows.length > 0) {
        for (let i in res.rows) {
          res.rows[i].zxh += ''
        }
        this.zh1Items = res.rows
      }
    })

    //资源列表过来的  或者业务列表的详细过来
    if (this.paramObj.item) {
      this.hs = this.paramObj.item
      this.hs.forEach(item => {
        this.oldItems.push(item.oldh)
        this.newItems.push(item.h)
      })
      this.checkIfEdit()
    } else {
      this.getZdAndYw()
    }
  },
  methods: {
    //查询数据
    getZdAndYw() {
      let postData = {}
      if (this.paramObj.ywbh) {
        postData.ywbh = this.paramObj.ywbh
      } else {
        this.$message.error("业务编号为空,不能进行查询")
        return false
      }
      zy_queryywdetail('h', postData).then(resp => {
        console.log('页面初始业务数据:', resp)
        //获取数据并校验数据
        this.yw_obj = resp
        if (resp && resp.hs && resp.hs.length > 0) {
          this.hs = resp.hs
          this.hs.forEach(item => {
            this.oldItems.push(item.oldh)
            this.newItems.push(item.h)
          })
        } else {
          // this.$message.error("查询成功,但是返回幢数据为空")
        }
        this.checkIfEdit()
      })
    },
    //校验是否编辑
    checkIfEdit() {
      if ('bg_tx' == this.ywdy) {
        this.is_show_btn = true
      }
    },
    /**
     * 变更
     */
    change() {
      //校验
      this.$refs.form.validate()
      if (this.valid) {
        for (let i = 0; i < this.newItems.length; i++) {
          let obj = this.newItems[i]
          if (parseFloat(obj.jzmj).toFixed(2) != (parseFloat(parseFloat(obj.tnjzmj) + parseFloat(obj.ftjzmj)).toFixed(2))) {
            this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
            return false
          }
          let _zrqsc = parseInt(obj.qsc)
          let _zrzzc = parseInt(obj.zhzhc)
          // let current_dscs = 0
          // let current_dxcs = 0
          // for(let i in this.zh1Items){
          // 	let zh=this.zh1Items[i]
          // 	if(obj.zxh==zh.zxh){
          // 		current_dscs=zh.dscs
          // 		current_dxcs=zh.dxcs
          // 		break
          // 	}
          // }

          if (_zrqsc > _zrzzc) {
            this.$message.error('变更后序号' + (i + 1) + '的户起始层(' + _zrqsc + ')不能大于终止层(' + _zrzzc + ')，请确认!')
            return false
          }
          // else if(_zrzzc>current_dscs){
          // 	this.$message.error('变更后序号'+(i+1)+'的户终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
          // 	return false
          // }else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
          // 	this.$message.error('变更后序号'+(i+1)+'的户起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
          // 	return false
          // }
          if (obj.zl == this.oldItems[i].zl && obj.fh != this.oldItems[i].fh) {
            obj.zl = this.oldItems[i].zl.replace(this.oldItems[i].fh, this.newItems[i].fh)
          }
        }

        let pData = {
          ywxh: this.ywdl,
          ywbh: this.yw_obj.ywbh,
          "hs": this.hs
        }
        zyChange('h', pData).then(resp => {
          if (resp && resp.hs && resp.hs.length > 0) {
            this.yw_obj = resp
            this.hs = resp.hs
          }
          // this.$router.back();
          this.$message.success("操作成功");
        }).catch((err) => {
          // this.$message.error(err);
        });

      } else {
        this.$message.error("输入校验不合格!");
      }
    }
  }
}
</script>
<style>
</style>
