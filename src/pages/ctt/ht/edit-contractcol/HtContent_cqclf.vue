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
