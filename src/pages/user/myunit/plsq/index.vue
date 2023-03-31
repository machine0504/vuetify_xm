<template>
    <div>
        <template v-if="!openQxListPage">
            <div>
                <v-treeview
                    selectable
                    selected-color="red"
                    :items="memberRows"
                    hoverable
                    rounded
                    v-model="itemKey"
                    @input="selectData"
                ></v-treeview>
            </div>
            <v-btn color="#6595f4" dark style="position:fixed;top:66px;right:66px" @click="setQx">权限管理</v-btn>
        </template>
        <template v-else>
            <qX :grxhList="grxhList" @openPerson="openFn"></qX>
        </template>
    </div>
</template>
<script>
import ChineseHelper from '@/common/ChineseHelper.js'
import qX from './qx.vue'
export default {
    name:'plsq',
    components: { qX},
    data(){
        return{
            memberRows:[],
            items: [],
            grxhList: [],
            itemKey: [],
            //打开权限列表界面
            openQxListPage:false
        }
    },
    async created(){
        //需要在界面上加个搜索按钮 方便搜索具体某个人(集合)
        await this.init()
    },
    methods:{
        //初始化函数
        async init(){
            //这个需要调个接口 返回全部数据
            await this.$http.post('/organization/management/getAllPerson', {
                currPageNo: 1,
                pageSize:10000,
            }).then(res=>{
                //剔除 单位管理员和法定代表人(单位负责人)
                console.log(res)
                res.rows.forEach(v=>{
                    if(v.grdwj=='普通成员'){
                        this.memberRows.push(v)
                    }
                })
                if(this.memberRows.length<1){
                    this.$confirm('该单位下暂无普通成员可授权!',[{
                        text:'知道了',
                        onPress:()=>{
                            this.$router.go(-1)
                        }
                    }])
                }
                let testdata=this.memberRows
                testdata.forEach((v,m)=>{
                    this.memberRows[m].szm=ChineseHelper.ConvertPinyin(v.grqch).substring(0,1)
                })
                this.memberRows=this.memberRows.sort((a,b)=>a.szm.localeCompare(b.szm))
                this.memberRows=this.formatList(this.memberRows,'szm')
                this.memberRows.forEach((value,m) => {
                    value.id = m
                    value.name = "姓名首字母:"+value.title
                    value.children.forEach((val,k)=>{
                        val.id=val.grxh
                        val.name="姓名:"+val.grqch+'/'+'电话:'+val.lxdh
                        delete val.grxh
                    })
                })
                console.log(this.memberRows)
            })
        },
        selectData(e) {
            let grxhList = []
            this.memberRows.forEach((item) => {
                if (e.includes(item.id)) {
                    grxhList.push(item.id)
                }
            })
            this.grxhList = grxhList.concat(e)
            this.grxhList = [...new Set(this.grxhList)]
            console.log(this.grxhList)
        },
        //数组按首字母排序
        formatList(arr,keyword) {
            let newArr1 = [];
            let tempArr = [];
            let reg = /\b(\w)|\s(\w)/g;
            let k = 0;
            let firstWord = arr[0][keyword].charAt(0).toUpperCase();//获取第一个分类字母
            arr.map((v) => {
                v[keyword] = v[keyword].replace(reg,m=>m.toUpperCase());//首字母大写
                if(firstWord == v[keyword].charAt(0)){
                tempArr.push(v);
                newArr1[k] = {
                    title:firstWord,
                    children:tempArr
                }
                }else{
                //这里循环到这表示已经第二个字母了
                firstWord = v[keyword].charAt(0);//设置第二字母
                tempArr = [];//把之前的清除掉
                tempArr.push(v);//添加第一个
                newArr1[++k] = {//自增
                    title: firstWord,
                    children : tempArr
                }
                }
            });
            return newArr1;
        },
        //设置权限
        setQx(){
            if(this.grxhList.length>0){
                this.openQxListPage=true
            }else{
                this.$confirm('请至少选择一个人!',[{
                    text:'知道了'
                }])
            }
        },
        openFn(data){
            this.openQxListPage=data
        }
    }
}
</script>