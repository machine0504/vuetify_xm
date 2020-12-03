<template>
  <div>
    <v-data-table
      :headers="headers"
      :items="desserts"
      hide-default-footer
      :server-items-length="closePage"
      sort-by="calories"
      class="elevation-1"
    >
      <template v-slot:top>
        <v-toolbar flat>
          <v-toolbar-title>半日报</v-toolbar-title>
          <v-divider class="mx-4" inset vertical></v-divider>
          <v-spacer></v-spacer>
          <v-dialog v-model="dialog" max-width="500px">
            <v-card>
              <v-card-title>
                <span class="headline">{{ formTitle }}</span>
              </v-card-title>
              <AddHalfDayNews
                @close="close"
                @save="save"
                @getHalfDayNewsList="getHalfDayNewsList"
                @updataBtn="updataBtn"
                :editedItem="editedItem"
                :isfont="isfont"
              />
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn v-if="isfont!='修改'" :color="'primary'"  @click="cancelBtn()"> 取消 </v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>
        </v-toolbar>
      </template>
      <template
        v-if="hdxh == 18309 || hdxh == 18312"
        v-slot:item.yijian="{ item}"
      >
        <v-text-field
          single-line
          hide-details
          clearable
          :v-model="item"
          :rules="rules"
          @blur="addsuggest($event)"
        ></v-text-field>
      </template>
      <template v-slot:item.actions="{ item }">
        <div class="v-btn">
           <v-btn
            :color="'primary'"
            dark
            small
            class="mr-2"
            @click="goProcessFn(item)"
          >
            进度
          </v-btn>
          <v-btn
            v-if="hdxh != 18309 && hdxh != 18312"
            :color="
              item.hdxh == 18309 || item.hdxh == 18312 ? 'gray' : 'primary'
            "
            dark
            small
            class="mr-2"
            @click="
              item.hdxh == 18309 || item.hdxh == 18312 ? '' : updataBtn(item)
            "
          >
            修改
          </v-btn>
          <!-- 提交 -->
          <v-btn
            v-if="hdxh != 18309 && hdxh != 18312"
            small
            :color="
              item.hdxh == 18309 || item.hdxh == 18312 ? 'gray' : 'primary'
            "
            dark
            class="mr-2"
            @click="
              item.hdxh == 18309 || item.hdxh == 18312 ? '' : upDateNews(item)
            "
          >
            {{ item.hdxh == 18309 || item.hdxh == 18312 ? "已提交" : "提交" }}
          </v-btn>
          <v-btn
            v-if="hdxh != 18309 && hdxh != 18312"
            :color="
              item.hdxh == 18309 || item.hdxh == 18312 ? 'gray' : 'primary'
            "
            dark
            small
            class="mr-2"
            @click="
              item.hdxh == 18309 || item.hdxh == 18312 ? '' : deleteData(item)
            "
          >
            删除
          </v-btn>
          <v-btn
            v-if="hdxh != 18309 && hdxh != 18312"
            :color="'primary'"
            dark
            small
            class="mr-2"
            @click="detailBtn(item)"
          >
            详情
          </v-btn>
          <!-- 部门经理同意 -->
          <v-btn
            v-if="hdxh == 18309"
            :color="hdxh == 18309 ? 'primary' : 'gray'"
            dark
            small
            class="mr-2"
            @click="hdxh == 18309 ? auditDateNews(item) : ''"
          >
            同意
          </v-btn>
          <v-btn
            v-if="hdxh == 18309"
            :color="hdxh == 18309 ? 'primary' : 'gray'"
            dark
            small
            class="mr-2"
            @click="hdxh == 18309 ? disauditDateNews(item) : ''"
          >
            不同意
          </v-btn>
          <!-- 总经理同意 -->
          <v-btn
            v-if="hdxh == 18312"
            :color="item.zt == 1 ? 'gray' : 'primary'"
            dark
            small
            class="mr-2"
            @click="item.zt != 1 ? agreeDateNews(item) : ''"
          >
            {{ item.zt == 1 ? "已同意" : "同意" }}
          </v-btn>
          <v-btn
            v-if="hdxh == 18312"
            :color="item.zt == 1 ? 'gray' : 'primary'"
            dark
            small
            class="mr-2"
            @click="item.zt != 1 ? disagreeDateNews(item) : ''"
          >
            不同意
          </v-btn>
        </div>
      </template>
    </v-data-table>
  </div>
</template>

<script>
import AddHalfDayNews from "./addHalfdayNews";
import {
  getHalfDaysListApi,
  getywxhListApi,
  submitDateApi,
  gobackApi,
  deleteBTBApi,
} from "../../apis/halfDayNews.js";
import Axios from "axios";
export default {
  components: { AddHalfDayNews },
  data: () => ({
    dialog: false,
    dialogs: false,
    closePage: 1, //关闭前端组件自带分页
    isfont: "",
    xh: null,
    hdxh: null,
    yijian: null,
    rules: [
      (value) => !!value || "Required.",
      (value) => (value && value.length >= 2) || "Min 2 characters",
    ],
    headers: [
      { text: "智果类型", align: "start", sortable: false, value: "zg" },
      {
        text: "所在省份",
        align: "center",
        class: "bit-table-header",
        value: "szsheng",
      },
      {
        text: "所在市",
        align: "center",
        class: "bit-table-header",
        value: "szshi",
      },
      {
        text: "所在县/区",
        align: "center",
        class: "bit-table-header",
        value: "szqx",
      },
      {
        text: "说明",
        align: "center",
        class: "bit-table-header",
        value: "shm",
      },
      {
        text: "意见填写",
        align: "center",
        class: "bit-table-header",
        value: "yijian",
      },
      {
        text: "操作",
        align: "center",
        class: "bit-table-header",
        value: "actions",
        sortable: true,
      },
    ],
    desserts: [], //保存后端数据
    updatamsg: {},
    editedIndex: -1,
    editedItem: {
      xh: 0,
      ywbh: null,
      ywmcxh: null,
      llywmc: null,
      sjywmc: null,
      shm: null,
      szsheng: null,
      szshi: null,
      szqx: null,
      zg: null,
      grxh: null,
    },
  }),

  computed: {
    formTitle() {
      return this.editedIndex === -1 ? "新增半日报项目" : "半日报项目修改";
    },
  },

  watch: {
    dialog(val) {
      val || this.close();
    },
    dialogs(val) {
      val || this.close();
    },
  },
  created() {
    this.hdxh = this.$route.query.hdxh;
    if (this.$route.query.hdxh == null) {
      this.getHalfDayNewsList();
    } else {
      this.getywxhList();
    }
  },
  methods: {
    //流程进度
    goProcessFn(item) {
      console.log(item.ywbh,item.ywmcxh)
      this.$bit.router.push('ctt/yw/pubyw/process', { ywbh: item.ywbh,ywxh: item.ywmcxh });
    },
    //获取部门经理/总经理审核数据
    async getywxhList() {
      getywxhListApi(this.hdxh).then((res) => {
        res.map((item) => {
          item.btb.hdxh = item.ywmcxh;
          item.btb.zt = item.zt;
          const obj = { ...item.btb };
          this.desserts.unshift(obj);
        });
      });
    },
    //获取半日报数据列表
    async getHalfDayNewsList() {
      getHalfDaysListApi().then((res) => {
        res.map((item) => {
          item.btb.hdxh = item.ywmcxh;
          const obj = { ...item.btb };
          this.desserts.unshift(obj);
        });
      });
      // console.log(this.desserts);
    },
    //跳至详情
    detailBtn(item) {
      // this.editedIndex = this.desserts.indexOf(item);
      this.editedItem = Object.assign({}, item);
      this.dialog = true;
      this.isfont = "详情";
    },
    //跳至修改数据
    updataBtn(item) {
      console.log(item);
      // this.editedIndex = this.desserts.indexOf(item);
      this.editedItem = Object.assign({}, item);
      this.dialog = true;
      this.isfont = "修改";
    },
    //删除数据
    async deleteData(item) {
      console.log(item);
      await deleteBTBApi(item.ywbh);
      await this.$loading.show();
      location.reload();
    },
    //提交数据
    async upDateNews(item) {
      await submitDateApi({
        hdxh: item.hdxh, // * 业务序号（对应流程步骤的序号）
        ywbh: item.ywbh, // * 业务编号
        yijian: "同意", // * 意见内容。
      }).then(() => {
        item.hdxh = 18309;
      });
    },
    //部门同意经理审核数据
    async auditDateNews(item) {
      console.log(this.desserts);
      if (this.yijian != null) {
        await submitDateApi({
          hdxh: item.hdxh, // * 业务序号（对应流程步骤的序号）
          ywbh: item.ywbh, // * 业务编号
          yijian: this.yijian, // * 意见内容。
        }).then(() => {
          this.hdxh = 18312;
           this.$loading.show();
          location.reload();
        });
        this.yijian = null;
      } else {
        this.$message.error("必填信息不能为空");
      }
    },
    //部门经理不同意审核数据
    async disauditDateNews(item) {
      if (this.yijian != null) {
        await gobackApi({
          hdxh: item.hdxh, // * 业务序号（对应流程步骤的序号）
          ywbh: item.ywbh, // * 业务编号
          yijian: this.yijian, // * 意见内容。
        }).then(() => {
          item.hdxh = 18312;
           this.$loading.show();
          location.reload();
        });
        this.yijian = null;
      } else {
        this.$message.error("必填信息不能为空");
      }
    },
    addsuggest(e) {
      this.yijian=e.path[0].value;
    },
    //总经理同意审核数据
    async agreeDateNews(item) {
      console.log(item);
      if (this.yijian != null) {
        await submitDateApi({
          hdxh: item.hdxh, // * 业务序号（对应流程步骤的序号）
          ywbh: item.ywbh, // * 业务编号
          yijian: this.yijian, // * 意见内容。
        }).then(() => {
          item.hdxh = 18312;
           this.$loading.show();
          location.reload();
        });
        this.yijian = null;
      } else {
        this.$message.error("必填信息不能为空");
      }
      console.log("总经理审核数据");
    },
    //总经理不同意审核数据
    async disagreeDateNews(item) {
      if (this.yijian != null) {
        await gobackApi({
          hdxh: item.hdxh, // * 业务序号（对应流程步骤的序号）
          ywbh: item.ywbh, // * 业务编号
          yijian: this.yijian, // * 意见内容。
        }).then(() => {
          item.hdxh = 18309;
         this.$loading.show();
          location.reload();
        });
        this.yijian = null;
      } else {
        this.$message.error("必填信息不能为空");
      }
      console.log("总经理审核数据");
    },
    cancelBtn(){
      this.close();
      this.$loading.show();
      location.reload();
    },
    close() {
      console.log(this.desserts);
      this.dialog = false;
      this.$nextTick(() => {
        this.editedIndex = -1;
      });
    },
    //保存数据但未提交
    save(arr) {
      console.log(arr);
      this.$nextTick(() => {
        if (this.editedIndex > -1) {
          Object.assign(this.desserts[this.editedIndex], arr);
        } else {
          this.desserts.push(arr);
        }
      });
      this.close();
      // this.getHalfDayNewsList();
    },
  },
};
</script>
<style scoped>
  .cancel{
    margin-bottom: 100px;
  }
</style>