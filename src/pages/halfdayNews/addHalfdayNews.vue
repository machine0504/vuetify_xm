<template>
  <div>
    <v-form ref="form" >
      <div class="modules-div">
        <div class="bit-title"><bit-title :title="'活动'"></bit-title></div>
        <div class="modules-content">
          <v-card outlined>
            <v-card-text class="pa-2 pb-3 pt-1">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="业务编号" v-model="backywbh">{{backywbh}}</bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <!-- <bit-input disabled auto-grow label="智果类型" ></bit-input> -->
                  <v-select
                    :disabled="getisfont == '详情'"
                    :items="items"
                    label="智果类型"
                    :rules="validateRules.NOEmpty"
                    v-model="zg"
                    cols="6"
                  ></v-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="业务创建人" v-model="backcjrdwmc">{{backcjrdwmc}}</bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="创建时间" v-model="backcjsj">{{backcjsj}}</bit-input>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </div>
      </div>
      <v-container class="pa-0 mb-12 pb-4">
        <v-card class="lighten-0 pa-3">
          <v-row>
            <div class="bit-title">
              <bit-title :title="'半天报'"></bit-title>
            </div>
            <v-col cols="12" sm="6">
              <v-autocomplete
                :disabled="getisfont == '详情'"
                label="省名称"
                v-model="obj.sh1mc"
                :items="$ctt_computed_s(this.ssq)"
                :readonly="is_success"
                :rules="validateRules.NOEmpty"
                @change="s()"
                item-text="dickey"
                item-value="dickey"
                hint="必填"
                persistent-hint
                outlined
                dense
                :clearable="!is_success"
              ></v-autocomplete>
            </v-col>
            <v-col cols="12" sm="6">
              <v-autocomplete
                :disabled="getisfont == '详情'"
                label="市名称"
                v-model="obj.sh2mc"
                :items="$ctt_computed_sh(this.ssq)"
                :readonly="is_success"
                :clearable="!is_success"
                @change="s()"
                :rules="validateRules.NOEmpty"
                item-text="dickey"
                item-value="dickey"
                hint="必填"
                persistent-hint
                outlined
                dense
              ></v-autocomplete>
            </v-col>
            <v-col cols="12" sm="6">
              <v-autocomplete
                :disabled="getisfont == '详情'"
                label="区县名称"
                v-model="obj.qxmc"
                :items="$ctt_computed_qx(this.ssq)"
                :readonly="is_success"
                :clearable="!is_success"
                @change="s()"
                :rules="validateRules.NOEmpty"
                item-text="dickey"
                item-value="dickey"
                hint="必填"
                persistent-hint
                outlined
                dense
              ></v-autocomplete>
            </v-col>
            <v-col class="py-0" cols="12" sm="6">
              <v-textarea
                :disabled="getisfont == '详情'"
                label="工作内容"
                clearable
                v-model="obj.gznr"
                :rules="validateRules.NOEmpty"
                auto-grow
                outlined
                dense
              ></v-textarea>
            </v-col>
            <v-col class="py-0" cols="12" sm="6">
              <v-textarea
                :disabled="getisfont == '详情'"
                label="说明"
                clearable
                v-model="obj.shm"
                :rules="validateRules.NOEmpty"
                auto-grow
                outlined
                dense
              ></v-textarea>
            </v-col>
          </v-row>
        </v-card>
      </v-container>
    </v-form>
    <v-container class="pa-0 mb-12 pb-4">
      <!-- <v-card class="lighten-0 pa-3"> -->
      <v-row>
        <v-col class="py-0 d-flex justify-space-around" cols="12">
          <v-btn
            v-if="getisfont == '修改'"
            width="25%"
            color="blue darken-1"
            dark
            @click="updatatoFather()"
            >确认修改</v-btn
          >

          <v-btn
            v-if="$route.name == 'btb'"
            width="25%"
            color="blue darken-1"
            dark
            @click="upMergeAdd()"
            >提交</v-btn
          >
          <v-btn
            width="25%"
            color="blue darken-1"
            dark
            @click="getisfont != '修改' ? mergeAdd() : cancelBtn()"
            >{{ getisfont != "修改" ? "保存" : "取消" }}</v-btn
          >
        </v-col>
      </v-row>
      <!-- </v-card> -->
    </v-container>
  </div>
</template>

<script>
import {
  NOEmpty,
  IDRules,
  nameRules,
  mobileRules,
  pasRules,
  validateCodeRules,
  mjRules,
  int3Rules,
  intRules,
  floorRules,
} from "../../common/validate-rules";
import Axios from "axios";
import {
  toaddDatePageApi,
  addDateApi,
  updataBTBApi,
} from "../../apis/halfDayNews.js";
import { parse, stringify } from "querystring";
import { constants } from "crypto";
export default {
  props: ["isfont", "editedItem"],
  data() {
    return {
      //是否合并成功
      is_success: false,
      getisfont: this.isfont,
      validateRules: {
        NOEmpty,
        IDRules,
        nameRules,
        mobileRules,
        pasRules,
        validateCodeRules,
        mjRules,
        int3Rules,
        intRules,
        floorRules,
      },
      items: [], //智果下拉数据
      zg: null, //智果下拉选择的值
      obj: {},
      ssq: {},
      oldItems: [],
      ywmcxh: null,
      valid: true, //form表单校验结果
      backywbh: null,//业务编号
      backxh: null,
      backcjrdwmc:null,//业务创建人
      backcjsj:null,//业务创建时间
      backzglx:null
    };
  },
  created() {
    console.log(this.$route.name);

    //点击修改数据回显
    if (this.getisfont == "修改" || this.getisfont == "详情") {
      this.backywbh = this.editedItem.ywbh;
      this.backcjrdwmc = this.editedItem.cjrdwmc;
      this.backcjsj = this.editedItem.cjsj;
      this.obj.gznr = this.editedItem.zg;
      this.obj.sh1mc = this.editedItem.szsheng;
      this.obj.sh2mc = this.editedItem.szshi;
      this.obj.qxmc = this.editedItem.szqx;
      this.obj.shm = this.editedItem.shm;
      switch (this.editedItem.ywmcxh) {
        case 18321:
          this.zg = "学习";
          break;
        case 18324:
          this.zg = "开发";
          break;
        case 18327:
          this.zg = "建模";
          break;
        case 18330:
          this.zg = "设计";
          break;
        case 18333:
          this.zg = "销售";
          break;
        case 18336:
          this.zg = "营销";
          break;
        case 18339:
          this.zg = "运营";
          break;
      }
    }

    this.zgSelectData();
    this.s();
  },
  computed: {
    itemdata() {
      return this.oldItems.filter((item) => item.hdmc);
    },
  },
  watch: {
    getisfont(val, oldVal) {
      console.log(val);
    },
    ssq(val,oldval){
      this.ssq=val
      console.log(val)
    }
  },
  methods: {
    //获取省、市、县
    getDicvalue(dickey) {
      if (this.obj.sh1mc != this.obj.sh2mc) {
        for (let item of this.$selectList.sshqx) {
          if (dickey == item.dickey) {
            return item.dicvalue;
          }
        }
      } else {
        let count = 0;
        for (let item of this.$selectList.sshqx) {
          if (dickey == item.dickey) {
            count++;
            if (count == 1) {
              continue;
            }
            return item.dicvalue;
          }
        }
      }
    },
    //获取后端智果下拉数据
    async zgSelectData() {
      const _that = this;
      await toaddDatePageApi().then((res) => {
        console.log(res);
        const { ywxl } = res;
        ywxl.forEach((item) => {
          const obj = {
            hdmc: item.hdmc,
            ywdyxh: item.ywdyxh,
            sjywmc: item.sjywmc,
            llywmc: item.llywmc,
          };
          _that.oldItems.push(obj);
        });
      });
      this.oldItems.forEach((item) => {
        this.items.push(item.hdmc);
      });
    },

    s() {
      this.ssq.s = this.getDicvalue(this.obj.sh1mc);
      this.ssq.sh = this.getDicvalue(this.obj.sh2mc);
      this.ssq.qx = this.getDicvalue(this.obj.qxmc);
    },
    cancelBtn() {
      this.$router.replace('empty');
    },
    upMergeAdd(){
      this.mergeAdd().then(()=>{
        this.$router.replace('btblist');
      });
      
    },
    /**
     * 添加数据
     */
    async mergeAdd() {
      // console.log(this.oldItems[0].sjywmc);
      //校验
      this.$refs.form.validate();
      // if (this.valid) {
        // const that=this;
        this.obj.zg = this.obj.gznr;
        this.$emit("save", {
          cjrdwmc:this.backcjrdwmc,//业务创建人
          cjsj:this.backcjsj,//业务创建时间
          zglx:this.backzglx,
          zg: this.obj.gznr,
          shm: this.obj.shm,
          szsheng: this.obj.sh1mc,
          szshi: this.obj.sh2mc,
          szqx: this.obj.qxmc,
        });
        switch (this.zg) {
          case "学习":
            this.ywmcxh = 18321;
            break;
          case "开发":
            this.ywmcxh = 18324;
            break;
          case "建模":
            this.ywmcxh = 18327;
            break;
          case "设计":
            this.ywmcxh = 18330;
            break;
          case "销售":
            this.ywmcxh = 18333;
            break;
          case "营销":
            this.ywmcxh = 18336;
            break;
          case "运营":
            this.ywmcxh = 18339;
            break;
        }
        console.log(this.backywbh, this.backxh);
        await addDateApi({
          cjrdwmc:this.backcjrdwmc,//业务创建人
          cjsj:this.backcjsj,//业务创建时间
          zglx:this.backzglx,
          xh: this.backxh,
          ywbh: this.backywbh,
          ywmcxh: this.ywmcxh,
          sjywmc: this.oldItems[0].sjywmc,
          llywmc: this.oldItems[0].llywmc,
          zg: this.obj.gznr,
          shm: this.obj.shm,
          szsheng: this.obj.sh1mc,
          szshi: this.obj.sh2mc,
          szqx: this.obj.qxmc,
        }).then((res) => {
          console.log(res);
          this.backywbh = res.ywbh;
          this.backxh = res.xh;
          this.backcjrdwmc=res.cjrdwmc;
          this.backzglx=res.zglx;
          this.backcjsj=res.cjsj
        });
        this.$message.error("保存成功");
    },
    //传修改数据到父级
    async updatatoFather() {
      //校验
      this.$refs.form.validate();
      // if (this.valid) {
        const item = { ...this.editedItem };
        this.obj.zg = this.obj.gznr;
        switch (this.zg) {
          case "学习":
            this.ywmcxh = 18321;
            break;
          case "开发":
            this.ywmcxh = 18324;
            break;
          case "建模":
            this.ywmcxh = 18327;
            break;
          case "设计":
            this.ywmcxh = 18330;
            break;
          case "销售":
            this.ywmcxh = 18333;
            break;
          case "营销":
            this.ywmcxh = 18336;
            break;
          case "运营":
            this.ywmcxh = 18339;
            break;
        }

        await updataBTBApi({
          xh: item.xh,
          ywbh: item.ywbh,
          ywmcxh: this.ywmcxh,
          llywmc: item.llywmc,
          sjywmc: item.sjywmc,
          shm: this.obj.shm,
          szsheng: this.obj.sh1mc,
          szshi: this.obj.sh2mc,
          szqx: this.obj.qxmc,
          zg: this.obj.gznr,
          grxh: item.grxh,
        }).then(() => {
          this.$router.replace('empty');
        });
        this.$emit("save", {
          zg: this.obj.gznr,
          shm: this.obj.shm,
          szsheng: this.obj.sh1mc,
          szshi: this.obj.sh2mc,
          szqx: this.obj.qxmc,
        });
        //隐藏弹窗
        this.$emit("close");
        this.obj = {};
    },
  },
};
</script>

<style>
</style>