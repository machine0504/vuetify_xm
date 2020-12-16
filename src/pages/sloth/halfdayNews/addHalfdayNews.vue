<template>
  <div>
    <v-form ref="form">
      <div class="modules-div">
        <div class="bit-title" style="padding-left: 12px;"><bit-title :title="'活动'"></bit-title></div>
        <div class="modules-content">
          <v-card outlined>
            <v-card-text class="pa-2 pb-3 pt-1">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    disabled
                    auto-grow
                    label="业务编号"
                    v-model="backywbh"
                    >{{ backywbh }}</bit-input
                  >
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <!-- <bit-input disabled auto-grow label="智果类型" ></bit-input> -->
                  <v-select
                    :disabled="getisfont == '详情'"
                    :items="items"
                    label="智果类型"
                    :rules="validateRules.NOEmpty"
                    v-model="selectzg"
                    cols="6"
                  ></v-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    disabled
                    auto-grow
                    label="业务创建人"
                    v-model="backcjrmc"
                    >{{ backcjrmc }}</bit-input
                  >
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    disabled
                    auto-grow
                    label="创建时间"
                    v-model="backcjsj"
                    >{{ backcjsj }}</bit-input
                  >
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </div>
      </div>
      <!-- <v-container > -->
        
      <v-card class="lighten-0 pa-3">
        <v-row>
          <v-col cols="12" sm="12" md="6" lg="4" style="padding:0 12px;">
            <div class="bit-title">
              <bit-title :title="'半天报'"></bit-title>
            </div>
          </v-col>
        </v-row>
        <!-- <v-row>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select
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
									></bit-select>
								</v-col>
				</v-row>
        <v-row>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select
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
									></bit-select>
								</v-col>
				</v-row>
        <v-row>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select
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
									></bit-select>
								</v-col>
				</v-row> -->
        <!-- <v-row>
          <v-col cols="12" sm="12" md="6" lg="4">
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
          <v-col cols="12" sm="12" md="6" lg="4">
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
          <v-col cols="12" sm="12" md="6" lg="4">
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
        </v-row> -->
          <v-row>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-select
									:required="true"
									:disabled="getisfont == '详情'"
                  label="省名称"
                  v-model="obj.sh1mc"
                  :items="$ctt_computed_s(this.ssq)"
                  :readonly="is_success"
                  :rules="validateRules.NOEmpty"
                  @change="s()"
                  item-text="dickey"
                  item-value="dickey"
                  :clearable="!is_success"
								></bit-select>
							</v-col>
          </v-row>
					<v-row>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-select
									:required="true"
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
								></bit-select>
							</v-col>
          </v-row>
					<v-row>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-select
									:disabled="getisfont == '详情'"
                  :required="true"
                  label="区县名称"
                  v-model="obj.qxmc"
                  :items="$ctt_computed_qx(this.ssq)"
                  :readonly="is_success"
                  :clearable="!is_success"
                  @change="s()"
                  :rules="validateRules.NOEmpty"
                  item-text="dickey"
                  item-value="dickey"
								></bit-select>
							</v-col>
          </v-row>		
        <v-row style="padding-top:12px;">
          <v-col class="py-0" cols="12" sm="12" md="6" lg="4">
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
        </v-row>
        <v-row>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-input
              :disabled="getisfont == '详情'"
              label="说明"
              v-model="obj.shm"
              auto-grow
            ></bit-input>
          </v-col>
        </v-row>
      </v-card>
      <!-- </v-container> -->
    </v-form>
    <v-container class="pa-0 mb-12 pb-4">
      <!-- <v-card class="lighten-0 pa-3"> -->
      <v-row>
        <v-col class="py-0 d-flex justify-space-around" cols="12" style="margin-top: 20px;">
          <v-btn
            v-if="getisfont == '修改'"
            width="25%"
            color="blue darken-1"
            dark
            @click="upDateNews()"
            >提交</v-btn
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
            @click="getisfont != '修改' ? mergeAdd() : updatatoFather()"
            >保存</v-btn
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
} from "@/common/validate-rules";
import Axios from "axios";
import {
  toaddDatePageApi,
  addDateApi,
  updataBTBApi,
  submitDateApi,
  getYwdy,
} from "../../../apis/halfDayNews.js";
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
      selectobj: {}, //智果下拉对象
      items: [], //智果下拉数据
      selectzg: null, //智果下拉选择的值
      obj: {},
      ssq: {},
      oldItems: [],
      ywmcxh: null,
      valid: true, //form表单校验结果
      backywbh: null, //业务编号
      backxh: null,
      backcjrmc: null, //业务创建人
      backcjsj: null, //业务创建时间
      backzglx: null,
      itemData: {},
    };
  },
  async created() {
    this.itemData = { ...this.$route.params };
    console.log(this.itemData);
    this.getisfont = this.$route.params.isfont;

    //点击修改数据回显
    if (this.getisfont == "修改") {
      this.backywbh = this.itemData.ywbh;
      this.backcjrmc = this.itemData.cjrmc;
      this.backcjsj = this.itemData.cjsj;
      this.obj.gznr = this.itemData.zg;
      this.obj.sh1mc = this.itemData.szsheng;
      this.obj.sh2mc = this.itemData.szshi;
      this.obj.qxmc = this.itemData.szqx;
      this.obj.shm = this.itemData.shm;
      this.selectzg = this.itemData.zglx;
    }
  console.log(this.$ctt_computed_s(this.ssq))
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
    ssq(val, oldval) {
      this.ssq = val;
      console.log(val);
    },
    itemData(val, oldval) {
      this.itemData = val;
      console.log(val);
    },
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
        this.selectobj = { hdmc: item.hdmc, ywdyxh: item.ywdyxh };
        this.items.push(this.selectobj.hdmc);
      });
    },

    s() {
      this.ssq.s = this.getDicvalue(this.obj.sh1mc);
      this.ssq.sh = this.getDicvalue(this.obj.sh2mc);
      this.ssq.qx = this.getDicvalue(this.obj.qxmc);
    },
    cancelBtn() {
      this.$router.replace("empty");
    },
    async upMergeAdd() {
      await this.mergeAdd().then(() => {
        setTimeout(() => {
          submitDateApi({
            hdxh: 18303, // * 业务序号（对应流程步骤的序号）
            ywbh: this.backywbh, // * 业务编号
            yijian: "同意", // * 意见内容。
          }).then(() => {
            this.$message.success("提交成功");
            this.$router.replace("empty");
          });
        }, 200);
      });
    },
    /**
     * 添加数据
     */
    async mergeAdd() {
      // console.log(this.oldItems[0].sjywmc);
      //校验
      this.$refs.form.validate();
      this.obj.zg = this.obj.gznr;
      this.$emit("save", {
        cjrmc: this.backcjrmc, //业务创建人
        cjsj: this.backcjsj, //业务创建时间
        zglx: this.backzglx,
        zg: this.obj.gznr,
        shm: this.obj.shm,
        szsheng: this.obj.sh1mc,
        szshi: this.obj.sh2mc,
        szqx: this.obj.qxmc,
      });
      console.log(this.oldItems);
      this.oldItems.forEach((item) => {
        if (this.selectzg == item.hdmc) {
          this.ywmcxh = item.ywdyxh;
          addDateApi({
            cjrmc: this.backcjrmc, //业务创建人;
            cjsj: this.backcjsj, //业务创建时间
            zglx: this.backzglx,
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
            this.backywbh = res.ywbh;
            this.backxh = res.xh;
            this.backcjrmc = res.cjrmc;
            this.backzglx = res.zglx;
            this.backcjsj = res.cjsj;
          });
          this.$message.success("保存成功");
        }
      });
    },
    //修改数据
    async updatatoFather() {
      this.$emit("save", {
        cjrmc: this.backcjrmc, //业务创建人
        cjsj: this.backcjsj, //业务创建时间
        zglx: this.backzglx,
        zg: this.obj.gznr,
        shm: this.obj.shm,
        szsheng: this.obj.sh1mc,
        szshi: this.obj.sh2mc,
        szqx: this.obj.qxmc,
      });
      console.log(this.obj);
      this.oldItems.forEach((item) => {
        if (this.selectzg == item.hdmc) {
          this.ywmcxh = item.ywdyxh;
       updataBTBApi({
        xh: this.itemData.xh,
        ywbh: this.itemData.ywbh,
        ywmcxh: this.ywmcxh,
        llywmc: this.itemData.llywmc,
        sjywmc: this.itemData.sjywmc,
        shm: this.obj.shm,
        szsheng: this.obj.sh1mc,
        szshi: this.obj.sh2mc,
        szqx: this.obj.qxmc,
        zg: this.obj.gznr,
        grxh: this.itemData.grxh,
      }).then(() => {
        this.$message.success("保存成功");
        // this.$router.replace("empty");
      });
        }
      });
    },
    //提交数据
    async upDateNews() {
     await this.updatatoFather();
      await submitDateApi({
        hdxh: this.itemData.hdxh, // * 业务序号（对应流程步骤的序号）
        ywbh: this.itemData.ywbh, // * 业务编号
        yijian: "同意", // * 意见内容。
      }).then(() => {
        this.$router.replace('empty');
      });
    },
  },
};
</script>

<style>
</style>