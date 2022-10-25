<template>
    <div class="table">
            <div class="mask" v-show="flag">
                <div class="content">
                    <p>页面路由：<input type="text" v-model="editDetail.ymly"></p>
                    <p>说明：<input type="text" v-model="editDetail.sm"></p>
                    <p>页面标题：<input type="text" v-model="editDetail.ymbt"></p>
                    <p>页面描述：<input type="text" v-model="editDetail.ymms"></p>
                    <input type="button" @click="editYm()" value="编辑"/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <input type="button" @click="flag=false" value="取消"/>
                </div>
            </div>
        <div class="add">
            <label>页面路由：<input type="text" v-model="ymly"></label>
            <label>说明：<input type="text" v-model="sm"></label>
            <label>页面标题：<input type="text" v-model="ymbt"></label>
            <label>页面描述：<input type="text" v-model="ymms"></label>
            <input type="button" @click="add()" value="新增"/>
        </div>
        <div class="ymtable">
            <table >
                <thead>
                <tr>
                    <th >页面序号</th>
                    <th>页面路由</th>
                    <th>说明</th>
                    <th>页面标题</th>
                    <th>页面描述</th>
                    <th>注销记录</th>
                    <th>被注销记录</th>
                    <th>操作</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="(ym,index) in this.lists" :key="index">
                    <td v-text="ym.ymxh" @click="jinru(ym.ymxh)"></td>
                    <td v-text="ym.ymly"></td>
                    <td v-text="ym.sm"></td>
                    <td v-text="ym.ymbt"></td>
                    <td v-text="ym.ymms"></td>
                    <td v-text="ym.zxjl"></td>
                    <td v-text="ym.bzxjl"></td>
                    <td>
                        <input type="button" @click="updateYm(ym)" value="编辑"/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        <input type="button" @click="deleteYm(ym.ymxh)" value="删除"/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        <input type="button" @click="copyYm(ym)" value="复制"/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        <input type="button" @click="goYm(ym)" value="查看"/>
                    </td>
                </tr>
                </tbody>

            </table>
            <div class="page">
                <input type="button" value="上页" @click="prePage()">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <input type="button" value="下页" @click="nextPage()">
            </div>

        </div>

    </div>
</template>

<script>

    export default {
        data() {
            return {
                lists: [],
                ymly: '',
                sm: '',
                ymbt: '',
                ymms: '',
                flag: false,
                currentPage: 1,
                pageSize:10,
                pageTotal:1,
                editDetail: {}
            }
        },
        mounted() {
            this.getAll()
        },
        create() {

        },
        methods: {
            jinru(yq){
                this.$router.push({
                    path:"/dtyq/yq",
                    query:{
                        query:yq
                    }
                })
            },
            getAll() {
                // 查询数据库
                let  data={
                    currentPage:this.currentPage,
                    pageSize:this.pageSize
                }
                let jsonParam=JSON.stringify(data);
                console.log(jsonParam)
                this.$http.post("/dtyq/ym/all",data).then((res) => {
                    console.log(res)
                    // 拿到数据
                    if (res !== null) {
                        // 拿到集合
                        this.lists = res.rows;
                        this.pageTotal=res.pageTotal;
                        console.log(this.lists)
                    }
                })
            },
            add() {
                let param = {
                    ymly: this.ymly,
                    sm: this.sm,
                    ymbt: this.ymbt,
                    ymms: this.ymms
                };
                // 将数据置为空
                this.ymly = "";
                this.sm = "";
                this.ymbt = "";
                this.ymms = "";
                this.$http.post("/dtyq/ym/save", param).then((res) => {
                    console.log(res)
                    if (res !== null){
                        console.log(res+"==========")
                        alert("保存成功");
                        // 将数据放入集合
                        this.getAll();
                    }
                })

            },
            copyYm(ym) {
                this.$http.post("/dtyq/ym/copy",ym).then((res) => {
                    if (res != null) {
                        // 重新请求
                        this.getAll();
                        alert(res.msg)
                    }
                });
            },
            deleteYm(ymxh) {
                this.$http.delete("/dtyq/ym/delete/" + ymxh).then((res) => {
                    if (res !== null) {
                        console.log(res)
                        alert(res.msg)
                        // 重新请求
                        this.getAll();
                    }
                })
            },
            updateYm(ym) {
                console.log(ym)
                this.editDetail = {
                    ymxh: ym.ymxh,
                    ymly: ym.ymly,
                    sm: ym.sm,
                    ymbt: ym.ymbt,
                    ymms: ym.ymms,
                };
                // 显示弹框
                this.flag = true;

            },
            editYm() {
                // 关闭
                this.flag = false;
                this.$http.post("/dtyq/ym/update", this.editDetail)
                    .then((res) => {
                        if (res != null) {
                            alert("编辑成功")
                            // 再次请求
                            this.getAll();
                        }
                    })
                // 重置编辑
                this.editDetail = {};

            },
            nextPage(){
                let data={
                    currentPage:this.currentPage+=1,
                    pageSize:this.pageSize
                }
                if(this.currentPage>this.pageTotal){
                    this.currentPage=this.pageTotal;
                }
                if (data.currentPage>this.pageTotal){
                    data.currentPage=this.pageTotal;
                }
                this.$http.post("/dtyq/ym/all",data).then((res) => {
                    console.log(res)
                    // 拿到数据
                    if (res !== null) {
                        // 拿到集合
                        this.lists = res.rows;
                        console.log(this.lists)
                    }
                })
            },
            prePage(){
                let data={
                    currentPage:this.currentPage-=1,
                    pageSize:this.pageSize
                }
                if(this.currentPage===0){
                    this.currentPage=1;
                }
                if (data.currentPage===0){
                    data.currentPage=1;
                }
                this.$http.post("/dtyq/ym/all",data).then((res) => {
                    console.log(res)
                    // 拿到数据
                    if (res !== null) {
                        // 拿到集合
                        this.lists = res.rows;
                        console.log(this.lists)
                    }
                })
            },
            goYm(ym){
                this.$router.push({path:"/dtyq_pz",query:{ym:ym.ymly}})
            },
        }
    }
</script>

<style scoped>
    .page{
        position: relative;
    }
    .content{
        background-color: beige;
        left: 40%;
        position: fixed;
        top: 30%;
        width: 500px;
        height: 450px;
        z-index: 25;
    }
    .content input[type=button]{

        width: 70px;

        background-color: rgb(50,120,180);

        padding: 5px 20px;

        letter-spacing: 5px;

        color: #eee;

    }

    .content p{

        margin-right: 20px;

    }

    .content input{

        width: 150px;

        padding: 5px 10px;

        font-size: 14px;

        border-radius: 4px;

        outline: none;

        border: 1px solid #aaa;

    }
    .add {
           text-align: center;
       }

    .ymtable {
        text-align: center;
    }
    .table.ymtable table tr td a{

        color: #369;

        text-decoration: none;

    }
    .table .ymtable{

        padding: 20px;

    }

    .table .ymtable table{

        width: 100%;

        border: 1px solid #ccc;

        border-collapse: collapse;

    }

    .table .ymtable table tr td,.table .ymtable table tr th{

        padding: 10px;

        border: 1px solid #ccc;

        text-align: center;

        font-size: 14px;

        line-height: 14px;

    }

    .table .ymtable table tr td a{

        color: #369;

        text-decoration: none;

    }

    .table .ymtable table .firstCol{

        width: 50px;

    }
    .table{

        width: 100%;

        margin: 50px auto;

        border: 1px solid #ccc;

        border-radius: 5px;

    }

    .table .add{

        border-bottom: 1px solid #ccc;

        padding: 20px;

    }

    .table .add label{

        margin-right: 20px;

    }

    .table .add input{

        width: 150px;

        padding: 5px 10px;

        font-size: 14px;

        border-radius: 4px;

        outline: none;

        border: 1px solid #aaa;

    }

    .table .add input[type=button]{

        width: 70px;

        background-color: rgb(50,120,180);

        padding: 5px 20px;

        letter-spacing: 5px;

        color: #eee;

    }

    .table .add .xz{

        margin-left: 50px;

    }
    .table .ymtable input[type=button]{

        width: 70px;

        background-color: rgb(50,120,180);

        padding: 5px 20px;

        letter-spacing: 5px;

        color: #eee;

    }
    .ymtable.page input[type=button]{

        width: 80px;

        background-color: rgb(50,120,180);

        padding: 5px 20px;

        letter-spacing: 5px;

        color: #eee;

    }

</style>