<template>
  <div>
    <v-form ref="form" v-model="valid">
      <v-container class="pa-0 mb-12 pb-4">
        <v-card class="lighten-0 pa-3">
          <v-row>
            <v-col cols="12" sm="6">
              <v-select
                :items="items"
                label="请选择智果类型"
                :rules="validateRules.NOEmpty"
                outlined
                v-model="zg"
              ></v-select>
            </v-col>
            <v-col cols="12" sm="6">
              <v-autocomplete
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
                label="说明"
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
              width="40%"
              color="blue darken-1"
              dark
              @click="$emit('close')"
              >取消</v-btn
            >
            <v-btn
              width="40%"
              color="blue darken-1"
              dark
              v-show="!is_success"
              @click="getisfont != '修改' ? mergeAdd() : updatatoFather()"
              >{{ getisfont != "修改" ? "确认添加" : "确认修改" }}</v-btn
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
import { constants } from 'crypto';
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
      ywmcxh:null,
      valid: true, //form表单校验结果
    };
  },
  created() {
    this.zgSelectData();
    this.s();
  },
  computed: {
    itemdata() {
      return this.oldItems.filter((item) => item.hdmc);
    },
  },
  watch: {},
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
    /**
     * 添加数据
     */
    async mergeAdd() {
      //校验
      this.$refs.form.validate();
      if (this.valid) {
        this.obj.zg = this.zg;
        this.$emit("save", {zg: this.zg,shm: this.obj.shm,szsheng: this.obj.sh1mc,szshi: this.obj.sh2mc,szqx: this.obj.qxmc,});
        switch (this.zg) {
          case "学习":this.ywmcxh=18321;break
          case "开发":this.ywmcxh=18324;break
          case "建模":this.ywmcxh=18327;break
          case "设计":this.ywmcxh=18330;break
          case "销售":this.ywmcxh=18333;break
          case "营销":this.ywmcxh=18336;break
          case "运营":this.ywmcxh=18339;break
        }
        await addDateApi({
          ywmcxh: this.ywmcxh,
          sjywmc: "半天报",
          llywmc: "半天报",
          zg: this.zg,
          shm: this.obj.shm,
          szsheng: this.obj.sh1mc,
          szshi: this.obj.sh2mc,
          szqx: this.obj.qxmc,
        });
        this.$message.error("添加成功");
        // this.obj = {};
      } else {
        this.$message.error("必填信息不能为空");
      }
    },
    //传修改数据到父级
    async updatatoFather() {
      //校验
      this.$refs.form.validate();
      if (this.valid) {
        const item = { ...this.editedItem };
        this.obj.zg = this.zg;
        switch (this.zg) {
          case "学习":this.ywmcxh=18321;break
          case "开发":this.ywmcxh=18324;break
          case "建模":this.ywmcxh=18327;break
          case "设计":this.ywmcxh=18330;break
          case "销售":this.ywmcxh=18333;break
          case "营销":this.ywmcxh=18336;break
          case "运营":this.ywmcxh=18339;break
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
          zg: this.obj.zg,
          grxh: item.grxh,
        });
        this.$emit("save", {zg: this.zg,shm: this.obj.shm,szsheng: this.obj.sh1mc,szshi: this.obj.sh2mc,szqx: this.obj.qxmc,});
        //隐藏弹窗
        this.$emit("close");
        this.obj = {};
      } else {
        this.$message.error("必填信息不能为空");
      }
    },
  },
};
</script>

<style>
</style>