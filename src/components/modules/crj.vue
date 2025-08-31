<template>
  <!-- 土地出让金 -->
  <div class="modules-div">
    <v-form ref="form_crj" lazy-validation>
      <div class="bit-title">
        <bit-title :title="title">
          <template slot="btn" v-if="canEdit()">
            <v-btn
              title="添加"
              class="add-btn px-0"
              depressed
              text
              color="primary"
              @click="addCrjFn"
              ><v-icon size="36">mdi-plus-circle</v-icon></v-btn
            >
          </template>
        </bit-title>
      </div>
      <template>
        <div
          class="modules-content"
          v-for="(crj, index) in data.tdcrj"
          :key="'index_tdcrj' + index"
        >
          <v-card outlined>
            <div class="del-btn-div" v-if="canEdit()">
              <v-btn
                title="移除"
                class="del-btn"
                depressed
                text
                color="error"
                @click="delCrjFn(crj)"
                ><v-icon size="36">mdi-minus-circle</v-icon></v-btn
              >
            </div>
            <v-card-text class="pa-1 pb-3 pt-1">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-select
                    :required="canEdit()"
                    label="土地出让金征收品目"
                    :disabled="!canEdit()"
                    returnItem
                    @change="crjPmChange(arguments, crj)"
                    v-model="crj.zjlb"
                    :items="crjPMOpts"
                    itemValue="dicvalue"
                    itemText="dickey"
                    :rules="canEdit() ? formRules.NOEmpty : []"
                  ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    :required="canEdit()"
                    uppercase
                    auto-grow
                    label="土地出让金征收金额"
                    :disabled="!canEdit()"
                    v-model="crj.xzhbqfs"
                    suffix="元"
                    :rules="canEdit() ? formRules.moneyRules : []"
                  ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-select
                    :disabled="!canEdit()"
                    noDefault
                    required
                    auto-grow
                    label="土地出让金缴费人"
                    v-model="crj.grzjhm"
                    @change="jfrChange(arguments, crj)"
                    :items="jfrOpts"
                    itemValue="zjhm"
                    itemText="grqch"
                    returnItem
                    :rules="canEdit() ? formRules.NOEmpty : []"
                  ></bit-select>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </div>
      </template>
    </v-form>
  </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
  name: 'crj',
  props: {
    config: {
      type: Object,
      default: () => {
        return {};
      }
    },
    data: {
      type: Object,
      default: () => {
        return {};
      }
    },
    confirm: {
      type: Object,
      default: () => {
        return {};
      }
    },
    title: {
      type: String,
      default: ''
    },
    ywbh: {
      type: [String, Number],
      default: ''
    },
    ywdy: {
      type: Object,
      default: () => {
        return {};
      }
    },
    notitle: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  components: {},
  data() {
    return {
      formRules,
	  crjXMOpts:[],
	  crjPMOpts:JSON.parse(this.$bit.storage.getItem('tempSelectList')).tdcrj,
      jfrOpts: [],
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      isMiddleman: this.$bit.isMiddlemanFn(this.data, this.ywdy.hddy),
      isStaff: this.$bit.isStaffFn(this.data, this.ywdy.hddy),
      isAgent: this.$bit.isAgentFn(this.data, this.ywdy.hddy)
    };
  },
  async created() {
		// if(this.data.tdcrj.length==0&&this.isStaff == '是'){
		// 	this.addCrjFn();
		// }
  },
  watch: {
		'data.yd_gr':{
			deep: true,
			handler(nVal, oVal){
				this.jfrOptsFn();
				this.data.tdcrj.forEach(crj=>{
					let yx = false;
					this.data.yd_gr.forEach(gr=>{
						if(gr.qllb=='所有权'&&gr.grlb=='出让方'&&gr.zjhm==crj.grzjhm&&gr.grqch==crj.grqc){
							yx = true;
						}
					});
					if(!yx){
						crj.sfyx = '0';
						if(this.data.tdcrj.length==1&&this.isStaff == '是'){
							this.addCrjFn();
						}
						this.data.tdcrj.splice(this.data.tdcrj.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.tdcrj.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
					}
				});
			}
		},
	},
  mounted() { 
		this.jfrOptsFn();
	},
  methods: {
    reset() {
      this.$refs.form_crj.reset();
    },
    validate() {
      return this.$refs.form_crj.validate();
    },
    canEdit() {
		if(this.isStaff == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动'){
			return true;
		}else{
			if(window.baseConfig.versionType.indexOf('铜陵')!=-1&&this.$route.query.ywxh=='81055'){
				return true
			}else{
				return false;
			}
		}
    },
		//添加
		addCrjFn(){
			this.data.tdcrj.push({
				sfzjlb:'',
				zjlb:'',
				grqc:'',
				grzjlb:'',
				grzjhm:'',
				xzhbqfs:''
			})
		},
		//删除
		async delCrjFn(crj){
			await this.$loading.show();
			crj.sfyx = '0';
			this.data.tdcrj.splice(this.data.tdcrj.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.tdcrj.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
			await this.$loading.hide();
		},
		//缴费人选项
		jfrOptsFn(){
			this.jfrOpts = [];
      if(this.ywdy.hddy.sjywmc=='国有建设用地使用权首次登记'){
        this.jfrOpts = this.data.jd_gr.filter(item => {
          if (item.qllb == '所有权' && item.grlb == '受让方' && item.zjhm) {
            item.grqch=item.dwqch
            delete item.dwqch
            return item;
          }
        });
      }else{
        this.jfrOpts = this.data.yd_gr.filter(item => {
          if (item.qllb == '所有权' && item.grlb == '出让方' && item.zjhm) {
            return item;
          }
        });
      }
		},
		//出让金品目change
		crjPmChange(arg,crj){
			crj.sfzjlb =  arg[1].dickey;
		},
		//缴费人change
		jfrChange(arg,crj){
			crj.grqc = arg[1].grqch;
			crj.grzjlb = arg[1].zjlb;
			crj.grzjhm = arg[1].zjhm;
		}
  }
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
}
.add-btn {
  min-width: initial !important;
  padding: 0 !important;
  margin-right: 4px;
}
.del-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -16px;
}
.del-btn {
  position: relative;
  right: 9px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}
</style>
