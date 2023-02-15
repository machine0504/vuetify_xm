<template>
  <div>
    <v-row>
      <!-- <v-col v-if="hideCols.indexOf('hxh') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="户序号" v-model="h.hxh" disabled></bit-input>
			</v-col> -->
      <v-col v-if="hideCols.indexOf('zhzl') == -1" :class="class_in" cols="12" sm="6" lg="4">
        <!-- 户从无到有，首次保存前的状态，前端可以编辑幢坐落，一旦保存，幢坐落不能编辑 -->
        <bit-select required v-show="isFristSave" label="幢坐落" v-model="h.zxh" :items="zxhItems" item-text="zl" item-value="zxh" :rules="validateRules.NOEmpty" @change="getQxf(h.zxh)"></bit-select>
        <bit-input required auto-grow v-show="!isFristSave" label="幢坐落" v-model="h.zhzl" disabled></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('hdjdydm') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input label="户登记单元代码" hint="保存后自动回显" v-model="h.hdjdydm" auto-grow disabled></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('fbm') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input label="房编码" hint="保存后自动回显" v-model="h.fbm" auto-grow disabled></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf(',zl') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input label="坐落" hint="保存后根据维护信息自动更新回显" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('zl',h.zl)" v-model="h.zl" auto-grow :disabled="!ifEdit || isFristSave"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('hh') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input required auto-grow label="户号" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('hh',h.hh)" v-model="h.hh" :rules="validateRules.intMaxLength(4)" maxlength="4" :counter="4" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('qsc') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input required auto-grow label="起始层" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('qsc',h.qsc)" v-model="h.qsc" :rules="validateRules.floorRules" maxlength="3" :counter="3" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('zhzhc') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input required auto-grow label="终止层" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('zhzhc',h.zhzhc)" v-model="h.zhzhc" :rules="validateRules.floorRules" maxlength="3" :counter="3" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('mylc') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input required auto-grow label="名义层" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('mylc',h.mylc)" v-model="h.mylc" :rules="validateRules.NOEmpty" maxlength="10" :counter="10" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('dy') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input required auto-grow label="单元" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('dy',h.dy)" v-model="h.dy" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('fh') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input required auto-grow label="室号/部位" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('fh',h.fh)" v-model="h.fh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('ghyt') == -1" class="py-0" cols="12" sm="6" lg="4">
        <!-- <bit-select required label="规划用途" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('ghyt',h.ghyt)" v-model="h.ghyt"  :items="$selectList.ghyt" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 :disabled="!ifEdit"></bit-select> -->
        <bit-input required auto-grow label="规划用途" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('ghyt',h.ghyt)" v-model="h.ghyt" :rules="validateRules.NOEmpty" maxlength="30" :counter="30" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('cg') == -1" cols="12" sm="6" lg="4">
        <bit-input auto-grow label="层高" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('cg',h.cg)" v-model="h.cg" :disabled="!ifEdit" suffix="m" clearable></bit-input>
      </v-col>
      <!-- <v-col v-if="hideCols.indexOf('qxfmc') == -1" class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input label="建筑物状态" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('qxfmc',h.qxfmc)" v-model="h.qxfmc" disabled></bit-input>
			</v-col> -->
      <v-col v-if="hideCols.indexOf('jzjg') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-select required label="建筑结构" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('jzjg',h.jzjg)" v-model="h.jzjg" :items="$selectList.jzjg" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
      </v-col>
      <v-col v-if="hideCols.indexOf('fwlx') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-select required label="房屋类型" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('fwlx',h.fwlx)" v-model="h.fwlx" :items="$selectList.fwlx" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
      </v-col>
      <v-col v-if="hideCols.indexOf('fwxz') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-select required label="房屋性质" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('fwxz',h.fwxz)" v-model="h.fwxz" :items="$selectList.fwxz" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
      </v-col>
      <v-col v-if="hideCols.indexOf('hx') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-select required label="户型" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('hx',h.hx)" v-model="h.hx" :items="$selectList.hx" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
      </v-col>
      <v-col v-if="hideCols.indexOf('hxjg') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-select required label="户型结构" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('hxjg',h.hxjg)" v-model="h.hxjg" :items="$selectList.hxjg" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
      </v-col>
      <v-col v-if="hideCols.indexOf('chx') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-select required label="朝向" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('chx',h.chx)" v-model="h.chx" :items="$selectList.cx" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-select>
      </v-col>
      <v-col v-if="hideCols.indexOf('mjdw') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-select required label="面积单位" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('mjdw',h.mjdw)" v-model="h.mjdw" :items="$selectList.mjdw" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty" disabled></bit-select>
      </v-col>
      <v-col v-if="hideCols.indexOf('jzmj') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input required auto-grow label="建筑面积" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('jzmj',h.jzmj)" v-model="h.jzmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('tnjzmj') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input required auto-grow label="套内建筑面积" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('tnjzmj',h.tnjzmj)" v-model="h.tnjzmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('ftjzmj') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input required auto-grow label="分摊建筑面积" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('ftjzmj',h.ftjzmj)" v-model="h.ftjzmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('ftxs') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input auto-grow label="分摊系数" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('ftxs',h.ftxs)" v-model="h.ftxs" maxlength="10" :counter="10" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('jsh') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input required auto-grow label="间数" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('jsh',h.jsh)" v-model="h.jsh" :rules="validateRules.intRules" maxlength="6" :counter="6" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('dxbfjzmj') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input label="地下部分建筑面积" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('dxbfjzmj',h.dxbfjzmj)" v-model="h.dxbfjzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" :counter="10" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('qtjzmj') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input label="其他建筑面积" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('qtjzmj',h.qtjzmj)" v-model="h.qtjzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" :counter="10" clearable :disabled="!ifEdit"></bit-input>
      </v-col>

      <v-col v-if="hideCols.indexOf('gytdmj') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input label="共有土地面积" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('gytdmj',h.gytdmj)" v-model="h.gytdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" :counter="10" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('fttdmj') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input label="分摊土地面积" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('fttdmj',h.fttdmj)" v-model="h.fttdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" :counter="10" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <v-col v-if="hideCols.indexOf('dytdmj') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input label="独用土地面积" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('dytdmj',h.dytdmj)" v-model="h.dytdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" :counter="10" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
      <!-- 张老师说不要种类字段了 -->
      <!-- <v-col v-if="hideCols.indexOf('zhl') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="种类" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('zhl',h.zhl)" v-model="h.zhl" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col> -->
      <v-col v-if="hideCols.indexOf('shm') == -1" class="py-0" cols="12" sm="6" lg="4">
        <bit-input label="说明" :append-icon="isPlxg?'mdi-file-replace-outline':undefined" @click:append="change('shm',h.shm)" v-model="h.shm" auto-grow maxlength="50" :counter="50" clearable :disabled="!ifEdit"></bit-input>
      </v-col>
    </v-row>
    <div v-if="h.hxh" class="page-apply pa-4">
      <div class="modules-div">
        <div class="modules-content">
          <div class="zj-title"><span>房产分户图:</span></div>
          <bit-res-upload v-model="h.fcfht" :display="false" :ywbh="ywbh" :wjxh="1630" :wjmc="fcfht" :zyid="h.hxh" :zylx="zylx" :uploadUnable="ifEdit"></bit-res-upload>
        </div>
      </div>
    </div>
  </div>

</template>
<script>
import validateRules from '@/common/validate-rules.js'
export default {
  props: {
    h: {
      type: Object,
      default: () => ({})
    },
    //户从无到有，首次保存前的状态可以，一旦保存，幢坐落不能改变
    isFristSave: {
      type: Boolean,
      default: false
    },
    ifEdit: {
      type: Boolean,
      default: false
    },
    isPlxg: {
      type: Boolean,
      default: false
    },
    class_in: {
      type: String,
      default: "py-0"
    },
    hideCols: {
      type: String,
      default: ""
    },
    zxhItems: {
      type: Array,
      default: function () {
        return []
      }
    },
    ywbh: {
      type: String,
      default: ""
    },
    allData: {
      type: Array,
      default: function () {
        return []
      }
    },
  },
  data() {
    return {
      //校验规则
      validateRules: {
        ...validateRules
      },
      fcfht: '房产分户图',
      zylx: 'h',
    }
  },
  created() {
    // console.log("公共户组件", this.h)
  },
  methods: {
    getQxf(zxh) {
      for (let i = 0; i < this.zxhItems.length; i++) {
        if (zxh == this.zxhItems[i].zxh) {
          this.h.qxfmc = this.zxhItems[i].qxfmc
          break;
        }
      }
    },
    change(ziduan, val) {
      if (this.isPlxg) {
        this.$confirm(`是否将修改应用的所有户？`, [
          {
            text: '取消',
            onPress: () => {

            }
          },
          {
            text: '确定',
            onPress: () => {
              this.allData.forEach(item => {
                item.h[0][ziduan] = val
              })
            }
          }
        ])
      }
    },
  }
}
</script>
<style lang="scss" scoped>
</style>
