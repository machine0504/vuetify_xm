<template>
  <v-container fluid>
    <template v-if="menuArr.length > 0">
      <div class="menu_title">序号|实际业务名称|业务定义序号|理论业务名称|(系统名称)</div>
      <div v-for="(item, i) in menuArr" :key="i" class="menu_name">
        <div>
          <span class="xh">{{ i+1 }}|</span><span>{{ item.sjywmc }}|</span
          ><span>{{ item.ywdyxh }}|</span
          ><span>{{ item.llywmc }}</span
          ><span>({{ item.xtmc }})</span>
          <div style="display: flex">
            <v-text-field
              placeholder="修改菜单展示名称"
              v-model="item.hdzsmc"
              style="width: 30%"
              label="菜单展示名称"
            ></v-text-field>
            <div style="width:10%"></div>
             <v-text-field
              placeholder="修改菜单展示顺序号"
              v-model="item.hdzssxh"
              style="width: 10%"
              label="菜单展示顺序号"
            ></v-text-field>
            <div
              style="
                display: flex;
                align-items: center;
                width: 50%;
                justify-content: space-around;
              "
            >
              <span style="display: block">菜单展示图标,点击图标进行替换:</span>
              <img
                style="display: block"
                :src="item.hdtb?
                  item.hdtb.indexOf('.png') != -1
                    ? require('@/assets/cq/' + item.hdtb)
                    : require('@/assets/cq/通用.png'): require('@/assets/cq/通用.png')
                "
                alt=""
                width="60px"
                height="60px"
                @click="openDialog(i)"
              />
              <v-chip
                small
                text-color="white"
                color="error"
                style="display: block"
                @click="deleteMenu(item.ywdyxh)"
              >
                删除菜单
              </v-chip>
            </div>
          </div>
        </div>
      </div>
      <v-dialog v-model="dialog" max-width="800px" persistent>
        <v-card>
          <v-card-title>请选择要替换的菜单图标</v-card-title>
          <v-card-text style="padding: 0px 12px">
            <v-row>
              <v-col
                cols="2"
                align="center"
                justify="center"
                v-for="(item, k) in imagesNameArr"
                :key="k"
                @click="selectHdtb(k,item)"
                :class="selectImgIndex==k?'change_color':''"
              >
                <v-img
                  width="40"
                  height="40"
                  :src="require('@/assets/cq/' + item)"
                ></v-img>
                <span>{{ item.split('.')[0] }}</span>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="success" text @click="updateHdtb"> 确认 </v-btn>
            <v-btn color="error" text @click="dialog = false">
              取消
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </template>
    <v-btn color="primary" fab class="fab_btn" @click="saveData">
      保存
    </v-btn>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      menuArr: [],
      imagesNameArr: [],
      dialog: false,
      selectMenuIndex:-1,
      selectImgIndex:-1,
      selectImgName:''
    }
  },
  created() {
    this.getFjMenu()
    this.getImgList()
  },
  methods: {
    getFjMenu() {
      this.$http
        .post('/qx/getFjMenusByGroupid', {
          hdfzxh: this.$route.query.hdfzxh,
          xtmc: '',
        })
        .then((res) => {
          console.log(res)
            if(res.length<1){
              this.$confirm('暂没有添加任何菜单,请前往添加!',[{
                text:'取消',
                onPress:()=>{
                  this.$router.push('/user/menu')
                }
              },{
                text:'添加',
                onPress:()=>{
                  this.$router.push(`/user/selectmenu?hdfzxh=${this.$route.query.hdfzxh}`)
                }
              }])
            }else{
              this.menuArr = this.arraySort(res,'hdzssxh')  
            }
        })
    },
    getImgList() {
      let requireModule = require.context('@/assets/cq', false, /\.png$/)
      for (var i = 0; i < requireModule.keys().length; i++) {
        this.imagesNameArr.push(
          requireModule.keys()[i].substr(2, requireModule.keys()[i].length)
        )
      }
    },
    /*自定义排序方法*/
    arraySort(array,key) {
      return array.sort((a,b)=>{
        var x=a[key]
        var y=b[key]
        return ((x<y)?-1:((x>y)?1:0))
      })
    },
    deleteMenu(ywdyxh) {
      let ywdy = []
      ywdy.push(ywdyxh)
      this.$http
        .post('/qx/makeMenusNotGroupedByFjywdyxh', {
          hdfzxh: this.$route.query.hdfzxh,
          fjywdyxhs: ywdy,
        })
        .then((res) => {
          this.$message.success('删除成功')
          this.getFjMenu()
          this.$forceUpdate()
        })
    },
    openDialog(menuIndex){
        this.dialog=true
        this.selectMenuIndex=menuIndex
    },
    selectHdtb(imgIndex,imgName){
        this.selectImgIndex=imgIndex
        this.selectImgName=imgName
        this.$forceUpdate()
    },
    updateHdtb(){
        this.menuArr[this.selectMenuIndex].hdtb=this.selectImgName
        this.dialog=false
    },
    saveData(){
        let objArr=[]
        let obj={}
        this.menuArr.forEach(v=>{
            obj={
                fjywdyxh:v.ywdyxh,
                hdzsmc:v.hdzsmc,
                hdtb:v.hdtb,
                hdzssxh:v.hdzssxh
            }
            objArr.push(obj)
        })
        this.$http.post('/qx/updataMenusByFjywdyxh',{
            ywdys:objArr
        }).then(res=>{
            this.$message.success('保存成功')
            this.$router.push('/user/menu')
        })
    }
  },
}
</script>
<style scoped>
.menu_title {
  font-size: 20px;
  letter-spacing: 5px;
  font-weight: 500;
}
.menu_name .xh {
  font-size: 18px;
  color: orange;
}
.change_color{
    background: #1976D2;
    border-radius: 50%;
    color: white;
}
.fab_btn {
  position: fixed;
  top: 90px;
  right: 100px;
}
</style>