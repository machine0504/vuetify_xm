<template>
  <div class="page-detail ">
    <v-form ref="form_lygclf" lazy-validation>
          <template>
            <div class="modules-div">
              <div class="bit-title"><bit-title title="付款情况"></bit-title></div>
              <div class="modules-content">
                <v-card outlined>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            required
                            uppercase
                            auto-grow
                            label="定金"
                            v-model="htnr.dj.ycsjz"
                            suffix="元"
                            :rules="formRules.moneyRules"
                        ></bit-input>
                      </v-col>
                      <v-col v-if="false" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            uppercase
                            auto-grow
                            label="人才劵金额"
                            v-model="htnr.rcqje.ycsjz"
                            suffix="元"
                            :rules="formRules.moneyRules"
                        ></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select
                            required
                            label="付款方式"
                            v-model="htnr.fklx.ycsjz"
                            :items="fkfs"
                            @change="fklxChange"
                        ></bit-select>
                      </v-col>
                        <v-col v-show="htnr.fklx.ycsjz=='一次性付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-date
                              required
                              auto-grow
                              date
                              :today="false"
                              label="付款时间"
                              v-model="htnr.ycxfkrq.ycsjz"
                              :disabled="htnr.fklx.ycsjz !== '一次性付款'"
                          ></bit-date>
                        </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date
                            required
                            auto-grow
                            date
                            :today="false"
                            label="付款时间"
                            v-model="htnr.fqkzfsj1.ycsjz"
                            hint="第一次付款时间"
                            :disabled="htnr.fklx.ycsjz !== '分期付款'"
                        ></bit-date>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            required
                            uppercase
                            auto-grow
                            label="付款金额"
                            v-model="htnr.fqkzfje1.ycsjz"
                            suffix="元"
                            hint="第一次付款金额"
                            :disabled="htnr.fklx.ycsjz !== '分期付款'"
							:rules="htnr.fklx.ycsjz == '分期付款' ? formRules.moneyRules : formRules.ok"
                        ></bit-input>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date
                            auto-grow
                            date
                            :today="false"
                            label="付款时间"
                            v-model="htnr.fqkzfsj2.ycsjz"
                            hint="第二次付款时间"
                            :disabled="htnr.fklx.ycsjz !== '分期付款'"
                        ></bit-date>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            uppercase
                            auto-grow
                            label="付款金额"
                            v-model="htnr.fqkzfje2.ycsjz"
                            suffix="元"
                            hint="第二次付款金额"
                            :disabled="htnr.fklx.ycsjz !== '分期付款'"
							:rules="htnr.fklx.ycsjz == '分期付款' ? formRules.moneyRules : formRules.ok"
                        ></bit-input>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date
                            auto-grow
                            date
                            :today="false"
                            label="付款时间"
                            v-model="htnr.fqkzfsj3.ycsjz"
                            hint="第三次付款时间"
                            :disabled="htnr.fklx.ycsjz !== '分期付款'"
                        ></bit-date>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            uppercase
                            auto-grow
                            label="付款金额"
                            v-model="htnr.fqkzfje3.ycsjz"
                            suffix="元"
                            hint="第三次付款金额"
                            :disabled="htnr.fklx.ycsjz !== '分期付款'"
							:rules="htnr.fklx.ycsjz == '分期付款' ? formRules.moneyRules : formRules.ok"
                        ></bit-input>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            auto-grow
                            label="其他约定"
                            v-model="htnr.fqkzfqtyd.ycsjz"
                            hint="分期付款的其他约定"
                            :disabled="htnr.fklx.ycsjz !== '分期付款'"
                        ></bit-input>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            required
                            uppercase
                            auto-grow
                            label="首付款(不含定金)"
                            v-model="htnr.dksfje.ycsjz"
                            suffix="元"
                            :disabled="htnr.fklx.ycsjz !== '贷款方式付款'"
							:rules="htnr.fklx.ycsjz == '贷款方式付款' ? formRules.moneyRules : formRules.ok"
                        ></bit-input>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            required
                            uppercase
                            auto-grow
                            label="贷款总额"
                            v-model="htnr.dkzje.ycsjz"
                            suffix="元"
                            :disabled="htnr.fklx.ycsjz !== '贷款方式付款'"
							:rules="htnr.fklx.ycsjz == '贷款方式付款' ? formRules.moneyRules : formRules.ok"
                        ></bit-input>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            required
                            uppercase
                            auto-grow
                            label="商业贷款"
                            v-model="htnr.yhdkje.ycsjz"
                            suffix="元"
                            :disabled="htnr.fklx.ycsjz !== '贷款方式付款'"
							:rules="htnr.fklx.ycsjz == '贷款方式付款' ? formRules.moneyRules : formRules.ok"
                        ></bit-input>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='贷款方式付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            required
                            uppercase
                            auto-grow
                            label="公积金贷款"
                            v-model="htnr.gjjdkje.ycsjz"
                            suffix="元"
                            :disabled="htnr.fklx.ycsjz !== '贷款方式付款'"
							:rules="htnr.fklx.ycsjz == '贷款方式付款' ? formRules.moneyRules : formRules.ok"
                        ></bit-input>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='免资金托管一次性付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date
                            required
                            auto-grow
                            date
                            :today="false"
                            label="付款时间"
                            v-model="htnr.mjgzfrq.ycsjz"
                            :disabled="htnr.fklx.ycsjz !== '免资金托管一次性付款'"
                        ></bit-date>
                      </v-col>
                      <v-col v-show="htnr.fklx.ycsjz=='其他方式'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            auto-grow
                            label="其他付款方式"
                            v-model="htnr.ydfkqtfs.ycsjz"
                            :disabled="htnr.fklx.ycsjz!== '其他方式'"
                        ></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </div>
          </template>
          <template>
            <div class="modules-div">
              <div class="bit-title"><bit-title title="房屋交付、转移登记与违约责任"></bit-title></div>
              <div class="modules-content">
                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date
                            required
                            auto-grow
                            date
                            :today="false"
                            label="交付日期"
                            v-model="htnr.jfjfrq.ycsjz"
                        ></bit-date>
                      </v-col>
                      <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            auto-grow
                            label="转移登记天数"
                            suffix="日"
                            v-model="htnr.zydjts.ycsjz"
                            :rules="formRules.intNullRules"
                            hint="几日内开始办理转移登记"
                        ></bit-input>
                      </v-col>
                      <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            auto-grow
                            label="转移登记逾期天数"
                            suffix="日"
                            v-model="htnr.yqblzydjts.ycsjz"
                            :rules="formRules.intNullRules"
                            placeholder=""
                            hint="逾期几日未办理转移登记，可申请注销本合同"
                        ></bit-input>
                      </v-col>
                      <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
							required
                            uppercase
                            auto-grow
                            label="违约金额"
                            v-model="htnr.wyjje.ycsjz"
                            suffix="元/日"
                            :rules="formRules.moneyRules"
                            hint="未按约定期限履行义务的，每逾期一日，违约方支付的金额"
                        ></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            auto-grow
                            label="其他违约约定"
                            v-model="htnr.wyqtyd.ycsjz"
                        ></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </div>
          </template>
      <template>
        <div class="modules-div">
          <div class="bit-title"><bit-title title="其他情况"></bit-title></div>
          <div class="modules-content">
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select
                        required
                        label="税费承担方式"
                        v-model="htnr.sfcdfs.ycsjz"
                        :items="sffs"
                        @change="sffsChange"
                    ></bit-select>
                  </v-col>
                  <v-col v-show="htnr.sfcdfs.ycsjz=='其他方式缴纳'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input
                        auto-grow
                        label="其他缴纳方式"
                        v-model="htnr.sfcdfsqtyd.ycsjz"
                        :disabled="htnr.sfcdfs.ycsjz !== '其他方式缴纳'"
                    ></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select
                        required
                        label="争议解决方式"
                        v-model="htnr.zyjjfs.ycsjz"
                        :items="zyfs"
                    ></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input
                        auto-grow
                        label="其他约定事项"
                        v-model="htnr.ydqtsx.ycsjz"
                    ></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </div>
      </template>
    </v-form>
  </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
  props: {
    value: Object,
  },
  data() {
    return {
      formRules,
      fkfs:['一次性付款','分期付款','贷款方式付款','免资金托管一次性付款','其他方式'],
      sffs:['双方分别缴纳','其他方式缴纳'],
      zyfs:['连云港仲裁委员会仲裁','依法向人民法院起诉'],
    };
  },
  computed: {
    htnr: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
  },
  mounted() {
    this.htnr = {...this.htnr}
  },
  methods: {
	  reset() {
	  	this.$refs.form_lygclf.reset();
	  },
	  validate() {
	  	return this.$refs.form_lygclf.validate();
	  },
    fklxChange() {
      if(this.htnr.fklx.ycsjz!=""){
		  if ( this.htnr.fklx.ycsjz != "一次性付款" ) {
		  	this.htnr.ycxfkrq.ycsjz=""
		  }else if( this.htnr.fklx.ycsjz != "分期付款" ){
		  	this.htnr.fqkzfsj1.ycsjz=""
		  	this.htnr.fqkzfje1.ycsjz=""
		  	this.htnr.fqkzfsj2.ycsjz=""
		  	this.htnr.fqkzfje2.ycsjz=""
		  	this.htnr.fqkzfsj3.ycsjz=""
		  	this.htnr.fqkzfje3.ycsjz=""
		  	this.htnr.fqkzfqtyd.ycsjz=""
		  }else if( this.htnr.fklx.ycsjz != "贷款方式付款" ){
		  	this.htnr.dksfje.ycsjz=""
		  	this.htnr.dkzje.ycsjz=""
		  	this.htnr.yhdkje.ycsjz=""
			this.htnr.gjjdkje.ycsjz=""
		  }else if( this.htnr.fklx.ycsjz != "免资金托管一次性付款" ){
		  	this.htnr.mjgzfrq.ycsjz=""
		  }else if( this.htnr.fklx.ycsjz != "其他方式" ){
		  	this.htnr.ydfkqtfs.ycsjz=""
		  }
      }
    },
    sffsChange() {
      if(this.htnr.sfcdfs.ycsjz!=""&&this.htnr.sfcdfs.ycsjz!="其他方式缴纳") {
        this.htnr.sfcdfsqtyd.ycsjz = ""
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
  position: relative;
}
</style>
