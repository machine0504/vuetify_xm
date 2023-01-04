<template>
  <div id="app" v-if="!isLoad">
    <v-tabs ref="bitTabs" v-model="tab" class="bit-tabs" dark center-active :centered="false" :grow="false" :prev-icon="undefined" :next-icon="undefined">
      <template>
        <v-tab :href="`#yw`" :key="'index_yw'" style="margin-left:0 !impoetant;">
          <div class="bit-title">
            <bit-title title="业务"></bit-title>
          </div>
        </v-tab>
        <v-tab-item :value="`yw`" :key="'index_yw'">
          <div class="modules-content" :key="'index2_' + index">
            <v-card class="pt-6">
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <template>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="业务编号" v-model="detailData.ywInfo.ywbh"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="过户账号" v-model="detailData.ywInfo.lzh"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="账户余额" v-model="detailData.ywInfo.ye"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="房屋坐落" v-model="detailData.ywInfo.zl"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="不动产单元号" v-model="detailData.ywInfo.bdcdyh"></bit-input>
                    </v-col>
                  </template>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </v-tab-item>
      </template>
      <template>
        <v-tab :href="`#crf`" :key="'index_crf'" style="margin-left:0 !impoetant;">
          <div class="bit-title">
            <bit-title title="出让方"></bit-title>
          </div>
        </v-tab>
        <v-tab-item :value="`crf`" :key="'index_crf'">
          <div class="modules-content" v-for="(gr, index) in detailData.crfList" :key="'index2_' + index">
            <v-card class="pt-6">
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <template>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="姓名" v-model="gr.name"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="联系电话" v-model="gr.lxdh"></bit-input>
                    </v-col>
                    <v-col class="flex" style="padding-left:10px;margin-top:20px;">
                      <span style="font-size:16px;">{{gr.fileName}}：</span>
                      <img :src="gr.fileUrl" width="300" height="200" class="content" @click="priviewImg(gr.fileUrl)" />
                    </v-col>
                  </template>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </v-tab-item>
      </template>
      <template>
        <v-tab :href="`#srf`" :key="'index_srf'">
          <div class="bit-title">
            <bit-title title="受让方"></bit-title>
          </div>
        </v-tab>
        <v-tab-item :value="`srf`" :key="'index_srf'">
          <div class="modules-content" v-for="(gr, index) in detailData.srfList" :key="'index2_' + index">
            <v-card class="pt-6">
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <template>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="姓名" v-model="gr.name"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="联系电话" v-model="gr.lxdh"></bit-input>
                    </v-col>
                    <v-col class="flex" style="padding-left:10px;margin-top:20px;">
                      <span style="font-size:16px;">{{gr.fileName}}：</span>
                      <img :src="gr.fileUrl" width="300" height="200" class="content" @click="priviewImg(gr.fileUrl)" />
                    </v-col>
                  </template>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </v-tab-item>
      </template>
      <template>
        <v-tab :href="`#wj`" :key="'index_wj'">
          <div class="bit-title">
            <bit-title title="相关材料"></bit-title>
          </div>
        </v-tab>
        <v-tab-item :value="`wj`" :key="'index_wj'">
          <v-row style="padding-left:10px;margin-top:20px;">
            <span style="font-size:16px;">买卖合同：</span>
          </v-row>
          <v-row style="padding-left:30px;margin-top:30px;">
            <v-col class="flex">
              <template v-for="(wj,index) in detailData.mmhtList">
                <img v-if="!wj.wjxh" :key="'ht_' + index" :src="wj.fileUrl" width="100" height="100" class="content" @click="priviewImg(wj.fileUrl)" />
                <img v-if="wj.wjxh" :key="'ht_' + index" src="@/assets/Pdf.png" width="100" height="100" class="content" @click="showHt(wj.wjxh)" />
              </template>
            </v-col>
          </v-row>
          <v-row style="padding-left:10px;margin-top:20px;">
            <span style="font-size:16px;">不动产权证：</span>
          </v-row>
          <v-row style="padding-left:30px;margin-top:30px;">
            <v-col class="flex">
              <template v-for="(wj,index) in detailData.bdcqzList">
                <img v-if="!wj.wjxh" :key="'bdc_' + index" :src="wj.fileUrl" width="100" height="100" class="content" @click="priviewImg(wj.fileUrl)" />
                <img v-if="wj.wjxh" :key="'bdc_' + index" src="@/assets/Pdf.png" width="100" height="100" class="content" @click="showHt(wj.wjxh)" />
              </template>
            </v-col>
          </v-row>
          <v-row style="padding-left:10px;margin-top:30px;" v-if="detailData.otherFileList&&detailData.otherFileList.length>0">
            <span style="font-size:16px;">其他文件：</span>
          </v-row>
          <v-row style="padding-left:30px;margin-top:30px;" v-if="detailData.otherFileList&&detailData.otherFileList.length>0">
            <v-col class="flex">
              <template v-for="(wj,index) in detailData.otherFileList">
                <img v-if="!wj.wjxh" :key="'qtwj_' + index" :src="wj.fileUrl" width="100" height="100" class="content" @click="priviewImg(wj.fileUrl)" />
                <img v-if="wj.wjxh" :key="'qtwj_' + index" src="@/assets/Pdf.png" width="100" height="100" class="content" @click="showHt(wj.wjxh)" />
              </template>
            </v-col>
          </v-row>
        </v-tab-item>
      </template>
    </v-tabs>
    <div class="flex-center">
      <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="dialog=true" v-if="paramData.isFinished!='true'">
        保存过户
      </v-btn>
    </div>
    <v-dialog v-model="dialog" max-width="50%">
      <v-card style="padding-top:30px;">
        <v-card-text>
          <v-form ref="form">
            <bit-select style="flex:1" label="审批结果" :items="results" item-text="label" item-value="value" v-model="result"></bit-select>
            <bit-input auto-grow label="审批意见" v-model="yjnr"></bit-input>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="dialog = false">
            取消
          </v-btn>
          <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="save" style="margin-right:20px;">
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  name: 'app',
  components: {

  },
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      tab: '',
      paramData: '',
      uuid: this.$bit.uuid(),
      pdfh5: null,
      isLoad: true,
      detailData: {},
      results: [{
        label: '成功',
        value: 'success'
      },
      {
        label: '失败',
        value: 'fail'
      }],
      result: '',
      yjnr: '',
      dialog: false
    }
  },
  async mounted() {
    if (this.$route.query) {
      await this.$loading.show();
      this.paramData = this.$route.query;
      await this.getDetail()
      await this.$loading.hide();
    }
  },
  methods: {
    async getDetail() {
      await this.$http.post('/adiAllPost/yth-ldgh-ywxq', {
        type: this.paramData.type,
        ywbh: this.paramData.ywbh
      }).then(res => {
        console.log(res)
        this.detailData = res
        this.isLoad = false
      })
    },
    async save() {
      if (this.result == 'fail') {
        if (!this.yjnr) {
          this.$message.error('审批失败请填写意见内容！')
          return
        }
      }
      await this.$loading.show();
      this.$http.post('/houseInput/saveGhJg', {
        type: this.paramData.type,
        ywbh: this.paramData.ywbh,
        status: this.result,
        msg: this.yjnr,
        opName: this.grInfo.grqch,
        opZjhm: this.grInfo.zjhm
      }).then(async res => {
        await this.$loading.hide();
        this.$message.success('保存成功！')
        this.$router.back()
      })
    },
    //放大展示图片
    priviewImg(item) {
      this.$hevueImgPreview(item)
    },
    showHt(wjxh) {
      this.$bit.router.push('/pdf-view', {
        pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + `/file/downloadpdf?id=${wjxh}`)
      });
    }
  }
}
</script>
<style lang="scss" scoped>
* {
  padding: 0;
  margin: 0;
}
html,
body {
  height: 100%;
}
#app {
  height: 100%;
}
.flex {
  display: flex;
  justify-content: flex-start;
  /* align-items: center; */
  img {
    margin-right: 20px;
  }
}
.flex-center {
  width: 100%;
  display: flex;
  justify-content: center;
  position: fixed;
  bottom: 20px;
}
</style>