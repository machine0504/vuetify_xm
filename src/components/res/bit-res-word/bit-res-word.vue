<template>
  <v-row>
    <!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
      <bit-input label="序号" v-model="obj.xh" disabled></bit-input>
    </v-col> -->
    <v-col :class="class_in" cols="12" sm="6" lg="6">
      <!-- <bit-input label="文档类别" v-model="obj.wdlb" required auto-grow :rules="[...validateRules.NOEmpty]" :disabled="!ifEdit"
       clearable></bit-input> -->
      <bit-select required label="文档类别" v-model="obj.wdlb" :items="$selectList.wdlb" item-text="dickey" item-value="dickey"
                  :rules="validateRules.NOEmpty" :disabled="isAdd"></bit-select>
    </v-col>
    <v-col :class="class_in" cols="12" sm="6" lg="6">
      <bit-input label="文档名称" :hint="wdhz" v-model="wdmc" required auto-grow :rules="[...validateRules.NOEmpty]" :disabled="!ifEdit"
          @change="wdmcChange()"   clearable></bit-input>
    </v-col>
    <v-col :class="class_in" cols="12" sm="6" lg="6" v-if="iskfqy">
      <bit-input label="关联楼栋" hint="项目名称+楼号,多个楼栋请用/隔开" v-model="obj.shm"  auto-grow   :disabled="!ifEdit" ></bit-input>
    </v-col>
    <!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
      <bit-input label="文档编码" v-model="obj.wdbm" auto-grow disabled clearable></bit-input>
    </v-col> -->
    <!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
      <bit-input label="key类别" v-model="obj.keylb" auto-grow :disabled="!ifEdit" clearable></bit-input>
    </v-col>
    <v-col :class="class_in" cols="12" sm="6" lg="4">
      <bit-input label="key名称" v-model="obj.keymc" auto-grow :disabled="!ifEdit" clearable></bit-input>
    </v-col>
    <v-col :class="class_in" cols="12" sm="6" lg="4">
      <bit-input label="key编码" v-model="obj.keybm" auto-grow :disabled="!ifEdit" clearable></bit-input>
    </v-col>
    <v-col :class="class_in" cols="12" sm="6" lg="4">
      <bit-input label="value值类别" v-model="obj.valuelb" auto-grow :disabled="!ifEdit" clearable></bit-input>
    </v-col>
    <v-col :class="class_in" cols="12" sm="6" lg="4">
      <bit-input label="value值来源" v-model="obj.valuely" auto-grow :disabled="!ifEdit" clearable></bit-input>
    </v-col>
    <v-col :class="class_in" cols="12" sm="6" lg="4">
      <bit-input label="value值" v-model="obj.value" auto-grow :disabled="!ifEdit" clearable></bit-input>
    </v-col> -->
    <!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
      <bit-input label="说明" v-model="obj.sm" auto-grow :disabled="!ifEdit" clearable></bit-input>
    </v-col> -->
    <v-col v-if="obj.xh" class="d-flex justify-space-around" cols="12" sm="6" lg="6">
      <v-btn color="primary" @click="detail(obj)">{{ifEdit?'编辑文档':'查看文档'}}</v-btn>
    </v-col>
  </v-row>
</template>

<script>
import validateRules from '@/common/validate-rules'
export default {
  props: {
    obj: {
      type: Object,
      default: () => ({})
    },
    fthis: {
      type: Object,
      default: () => ({})
    },
    isAdd: {
      type: Boolean,
      default: false
    },
    ifEdit: {
      type: Boolean,
      default: false
    },
    class_in: {
      type: String,
      default: "py-0"
    },
    iskfqy: {
      type: Boolean,
      default: false
    },
    // keyvalue: {
    // 	type: Array,
    // 	default:() => ([{}])
    // }
  },
  data() {
    return {
      wdmc: '',
      wdhz: '',
      //校验规则
      validateRules: {
        ...validateRules
      },
    }
  },
  created() {
    console.log("公共文档组件", this.obj)
    if(this.obj&&this.obj.wdmc&&this.obj.wdmc.lastIndexOf("【")!==-1){
      this.wdmc=this.obj.wdmc.substr(0,this.obj.wdmc.lastIndexOf("【"))
      this.wdhz=this.obj.wdmc.substr(this.obj.wdmc.lastIndexOf("【"))
    }else{
      this.wdmc=this.obj.wdmc
    }
  },
  methods: {
    wdmcChange(){
      this.obj.wdmc=this.wdmc+this.wdhz
      console.info(this.obj.wdmc);
    },
    detail(item) {
      var sfBg=false;
      if(this.obj.llywmc=="文档注销"){
        this.$router.push('/ctt/ht/editTemplate?wdbm='+this.obj.wdbm +('&type=zx'))
      }else{
        if(this.obj.llywmc=="文档变更"&&this.ifEdit){
          sfBg=true;
        }
        this.$router.push('/ctt/ht/editTemplate?wdbm='+this.obj.wdbm +(sfBg ? '&type=bg' : ''))
      }
      //this.$router.push('/ctt/ht/editTemplate?wdbm=' + this.obj.wdbm)
    },
  }

}
</script>
<style lang="scss" scoped>
</style>
