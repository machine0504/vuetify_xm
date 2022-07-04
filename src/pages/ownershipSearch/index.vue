<template>
  <v-row class="pa-0 ma-0">
    <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" style="margin-top:20px;">
      <v-btn title="添加查询人" class="add-btn px-0 " depressed text color="primary" @click="addFn" style="float:right;margin-right:5px;">
        <v-icon size="36">mdi-plus-circle</v-icon>
      </v-btn>
    </v-col>
    <v-form ref="form_family_members" lazy-validation style="width:100%;">
      <template v-for="(gr,index) in jd_gr">
        <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" :key="'index_gr'+index">
          <bit-title :title="`查询人`+(+index+1)">
            <template slot="btn">
              <div class="tool-btn-div">
                <template>
                  <v-btn title="移除" class="del-btn px-0" depressed text color="error" @click="delFn(gr)">
                    <v-icon size="36">mdi-minus-circle</v-icon>
                  </v-btn>
                </template>
              </div>
            </template>
          </bit-title>
          <v-row class="pa-0 ma-0 mb-2">
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input required auto-grow label="姓名" v-model="gr.grqch" :rules="formRules.NOEmpty"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-select required auto-grow label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input required auto-grow label="证件号码" v-model="gr.zjhm" :rules="formRules.NOEmpty"></bit-input>
            </v-col>
          </v-row>
        </v-col>
      </template>
    </v-form>
    <v-col class="d-flex justify-space-around" cols="12">
      <v-btn color="primary" @click="submit">
        提交
      </v-btn>
    </v-col>
  </v-row>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
  name: '',
  data() {
    return {
      formRules,
      tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      jd_gr: [],
    }
  },
  mounted() {
    if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
      this.jd_gr.push({
        grqch: this.grInfo.grqch,
        grxh: this.grInfo.grxh,
        zjlb: '居民身份证',
        zjhm: this.grInfo.zjhm,
        sfyx: '1'
      })
    } else {
      this.jd_gr.push({
        grqch: '',
        grxh: '',
        zjlb: '居民身份证',
        zjhm: '',
        sfyx: '1'
      })
    }
  },
  methods: {
    //添加
    addFn() {
      this.jd_gr.unshift({
        grqch: '',
        grxh: '',
        zjlb: '居民身份证',
        zjhm: '',
        sfyx: '1'
      });
    },
    //删除
    async delFn(gr) {
      await this.$loading.show();
      if (this.jd_gr.length == 1) {
        this.$message.warning('至少要有一位查询人!')
        await this.$loading.hide();
        return
      }
      gr.sfyx = '0';
      this.jd_gr.splice(this.jd_gr.findIndex(val => val.sfyx == '0'), 1);
      await this.$loading.hide();
    },
	//根据ywbh获取合同
	async getHtFn(ywbh) {
		await this.$api.queryhtpage({ywbh:ywbh}).then(async res => {
				console.log("调用输出");
			}).catch(async err => {
				await this.$loading.hide();
			});
	},
    submit() {
      if (this.$refs.form_family_members.validate()) {
        this.$http.post('fwqsCxzm/apply', {
          jd_gr: this.jd_gr,
          businessinfo: {},
          glywbh: null,
          hd: {},
          jd_f: null,
          jd_jbr: null,
          jd_ql: {},
          kdxx: [],
          ldgh: [],
          optUserID: null,
          sfcjdyyw: "",
          ssywbh: null,
          tdcrj: [],
          xgr: {},
          yd_f: {},
          yd_gr: [],
          yd_jbr: null,
          yd_ql: {},
          ywbh: null,
          ywxh: null,
          zjjg: {},
          zjr: []
        }).then(res => {
          this.$message.success('提交成功')
		  if(res && res.ywbh){
			  this.getHtFn(res.ywbh);
		  }
          this.$router.push('/list_history')
        })
      } else {
        this.$message.warning('请完善查询人信息!')
      }
    },
  },

}
</script>
<style scoped>
</style>
